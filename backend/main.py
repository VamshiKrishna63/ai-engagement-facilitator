from fastapi import FastAPI, HTTPException, Depends, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pydantic import BaseModel
from typing import List, Dict, Optional, Any
import json
import sqlite3
import pandas as pd
import numpy as np
from datetime import datetime, timedelta
from langchain.llms import OpenAI
from langchain.prompts import PromptTemplate
from langchain.chains import LLMChain
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain.embeddings import OpenAIEmbeddings
from langchain.vectorstores import FAISS
import asyncio
import logging
from collections import defaultdict

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title="AI Engagement Facilitator", version="1.0.0")
security = HTTPBearer()

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Database setup
def init_db():
    conn = sqlite3.connect('engagement.db')
    cursor = conn.cursor()
    
    # Students table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS students (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    # Forum interactions table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS forum_interactions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            student_id INTEGER,
            content TEXT NOT NULL,
            interaction_type TEXT NOT NULL,
            timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            engagement_score REAL DEFAULT 0.0,
            sentiment_score REAL DEFAULT 0.0,
            FOREIGN KEY (student_id) REFERENCES students (id)
        )
    ''')
    
    # Learning modules table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS learning_modules (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            content TEXT NOT NULL,
            difficulty_level INTEGER DEFAULT 1,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    # Student progress table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS student_progress (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            student_id INTEGER,
            module_id INTEGER,
            completion_status TEXT DEFAULT 'not_started',
            score REAL DEFAULT 0.0,
            time_spent INTEGER DEFAULT 0,
            last_accessed TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (student_id) REFERENCES students (id),
            FOREIGN KEY (module_id) REFERENCES learning_modules (id)
        )
    ''')
    
    # Interventions table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS interventions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            student_id INTEGER,
            intervention_type TEXT NOT NULL,
            description TEXT NOT NULL,
            status TEXT DEFAULT 'pending',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (student_id) REFERENCES students (id)
        )
    ''')
    
    conn.commit()
    conn.close()

# Initialize database
init_db()

# Pydantic models
class Student(BaseModel):
    name: str
    email: str

class ForumPost(BaseModel):
    student_id: int
    content: str
    interaction_type: str = "post"

class LearningModule(BaseModel):
    title: str
    content: str
    difficulty_level: int = 1

class EngagementAnalysis(BaseModel):
    student_id: int
    engagement_score: float
    sentiment_score: float
    patterns: List[str]
    recommendations: List[str]

# AI Analysis Engine
class EngagementAnalyzer:
    def __init__(self):
        # Initialize LangChain components
        self.llm = OpenAI(temperature=0.7, model_name="gpt-3.5-turbo-instruct")
        self.embeddings = OpenAIEmbeddings()
        
        # Engagement analysis prompt
        self.engagement_prompt = PromptTemplate(
            input_variables=["interactions", "student_info"],
            template="""
            Analyze the following student interactions for engagement patterns:
            
            Student Information: {student_info}
            Recent Interactions: {interactions}
            
            Please provide:
            1. Engagement Score (0-10): Rate overall engagement level
            2. Sentiment Score (-1 to 1): Analyze emotional tone
            3. Patterns: Identify 3-5 key behavioral patterns
            4. Recommendations: Suggest 3-5 specific interventions
            
            Format your response as JSON with keys: engagement_score, sentiment_score, patterns, recommendations
            """
        )
        
        self.engagement_chain = LLMChain(llm=self.llm, prompt=self.engagement_prompt)
        
    async def analyze_student_engagement(self, student_id: int) -> EngagementAnalysis:
        """Analyze student engagement patterns using LangChain"""
        try:
            # Get student data
            conn = sqlite3.connect('engagement.db')
            cursor = conn.cursor()
            
            # Get student info
            cursor.execute("SELECT name, email FROM students WHERE id = ?", (student_id,))
            student_info = cursor.fetchone()
            
            # Get recent interactions
            cursor.execute("""
                SELECT content, interaction_type, timestamp, engagement_score, sentiment_score 
                FROM forum_interactions 
                WHERE student_id = ? 
                ORDER BY timestamp DESC 
                LIMIT 20
            """, (student_id,))
            interactions = cursor.fetchall()
            conn.close()
            
            if not student_info:
                raise HTTPException(status_code=404, detail="Student not found")
            
            # Format data for AI analysis
            student_data = f"Name: {student_info[0]}, Email: {student_info[1]}"
            interactions_text = "\n".join([
                f"Type: {i[1]}, Content: {i[0][:200]}..., Time: {i[2]}"
                for i in interactions
            ])
            
            # Run AI analysis
            result = await self.engagement_chain.arun(
                interactions=interactions_text,
                student_info=student_data
            )
            
            # Parse AI response
            try:
                analysis_data = json.loads(result)
            except json.JSONDecodeError:
                # Fallback parsing if JSON is malformed
                analysis_data = {
                    "engagement_score": 5.0,
                    "sentiment_score": 0.0,
                    "patterns": ["Limited interaction data"],
                    "recommendations": ["Encourage more participation"]
                }
            
            return EngagementAnalysis(
                student_id=student_id,
                engagement_score=analysis_data.get("engagement_score", 5.0),
                sentiment_score=analysis_data.get("sentiment_score", 0.0),
                patterns=analysis_data.get("patterns", []),
                recommendations=analysis_data.get("recommendations", [])
            )
            
        except Exception as e:
            logger.error(f"Error analyzing engagement for student {student_id}: {str(e)}")
            raise HTTPException(status_code=500, detail="Analysis failed")

# Initialize analyzer
analyzer = EngagementAnalyzer()

# WebSocket connection manager
class ConnectionManager:
    def __init__(self):
        self.active_connections: List[WebSocket] = []
    
    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)
    
    def disconnect(self, websocket: WebSocket):
        self.active_connections.remove(websocket)
    
    async def broadcast(self, message: str):
        for connection in self.active_connections:
            try:
                await connection.send_text(message)
            except:
                pass

manager = ConnectionManager()

# API Endpoints

@app.post("/api/students/", response_model=dict)
async def create_student(student: Student):
    """Create a new student"""
    try:
        conn = sqlite3.connect('engagement.db')
        cursor = conn.cursor()
        cursor.execute(
            "INSERT INTO students (name, email) VALUES (?, ?)",
            (student.name, student.email)
        )
        student_id = cursor.lastrowid
        conn.commit()
        conn.close()
        return {"id": student_id, "message": "Student created successfully"}
    except sqlite3.IntegrityError:
        raise HTTPException(status_code=400, detail="Email already exists")

@app.get("/api/students/")
async def get_students():
    """Get all students"""
    conn = sqlite3.connect('engagement.db')
    cursor = conn.cursor()
    cursor.execute("SELECT id, name, email, created_at FROM students")
    students = cursor.fetchall()
    conn.close()
    
    return [
        {"id": s[0], "name": s[1], "email": s[2], "created_at": s[3]}
        for s in students
    ]

@app.post("/api/forum/post/")
async def create_forum_post(post: ForumPost):
    """Create a forum post and analyze engagement"""
    try:
        conn = sqlite3.connect('engagement.db')
        cursor = conn.cursor()
        
        # Basic engagement scoring (can be enhanced with ML)
        engagement_score = min(10.0, len(post.content) / 50 + np.random.uniform(3, 7))
        sentiment_score = np.random.uniform(-0.5, 0.8)  # Placeholder sentiment
        
        cursor.execute("""
            INSERT INTO forum_interactions 
            (student_id, content, interaction_type, engagement_score, sentiment_score)
            VALUES (?, ?, ?, ?, ?)
        """, (post.student_id, post.content, post.interaction_type, engagement_score, sentiment_score))
        
        conn.commit()
        conn.close()
        
        # Broadcast real-time update
        await manager.broadcast(json.dumps({
            "type": "new_post",
            "student_id": post.student_id,
            "engagement_score": engagement_score
        }))
        
        return {"message": "Post created successfully", "engagement_score": engagement_score}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/students/{student_id}/analysis")
async def analyze_student(student_id: int):
    """Get AI-powered engagement analysis for a student"""
    analysis = await analyzer.analyze_student_engagement(student_id)
    
    # Store intervention recommendations
    conn = sqlite3.connect('engagement.db')
    cursor = conn.cursor()
    
    for recommendation in analysis.recommendations:
        cursor.execute("""
            INSERT INTO interventions (student_id, intervention_type, description)
            VALUES (?, ?, ?)
        """, (student_id, "ai_recommendation", recommendation))
    
    conn.commit()
    conn.close()
    
    return analysis

@app.get("/api/dashboard/overview")
async def get_dashboard_overview():
    """Get overview data for educator dashboard"""
    conn = sqlite3.connect('engagement.db')
    cursor = conn.cursor()
    
    # Get student count
    cursor.execute("SELECT COUNT(*) FROM students")
    student_count = cursor.fetchone()[0]
    
    # Get average engagement
    cursor.execute("SELECT AVG(engagement_score) FROM forum_interactions")
    avg_engagement = cursor.fetchone()[0] or 0
    
    # Get recent activity
    cursor.execute("""
        SELECT s.name, fi.engagement_score, fi.timestamp
        FROM forum_interactions fi
        JOIN students s ON fi.student_id = s.id
        ORDER BY fi.timestamp DESC
        LIMIT 10
    """)
    recent_activity = cursor.fetchall()
    
    # Get low engagement students
    cursor.execute("""
        SELECT s.id, s.name, AVG(fi.engagement_score) as avg_score
        FROM students s
        LEFT JOIN forum_interactions fi ON s.id = fi.student_id
        GROUP BY s.id, s.name
        HAVING avg_score < 5 OR avg_score IS NULL
        ORDER BY avg_score ASC
        LIMIT 5
    """)
    at_risk_students = cursor.fetchall()
    
    conn.close()
    
    return {
        "student_count": student_count,
        "average_engagement": round(avg_engagement, 2),
        "recent_activity": [
            {"name": r[0], "score": r[1], "timestamp": r[2]}
            for r in recent_activity
        ],
        "at_risk_students": [
            {"id": r[0], "name": r[1], "avg_score": r[2] or 0}
            for r in at_risk_students
        ]
    }

@app.post("/api/modules/")
async def create_learning_module(module: LearningModule):
    """Create a new interactive learning module"""
    conn = sqlite3.connect('engagement.db')
    cursor = conn.cursor()
    cursor.execute("""
        INSERT INTO learning_modules (title, content, difficulty_level)
        VALUES (?, ?, ?)
    """, (module.title, module.content, module.difficulty_level))
    module_id = cursor.lastrowid
    conn.commit()
    conn.close()
    
    return {"id": module_id, "message": "Learning module created successfully"}

@app.get("/api/modules/")
async def get_learning_modules():
    """Get all learning modules"""
    conn = sqlite3.connect('engagement.db')
    cursor = conn.cursor()
    cursor.execute("SELECT id, title, content, difficulty_level, created_at FROM learning_modules")
    modules = cursor.fetchall()
    conn.close()
    
    return [
        {
            "id": m[0], 
            "title": m[1], 
            "content": m[2], 
            "difficulty_level": m[3], 
            "created_at": m[4]
        }
        for m in modules
    ]

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    """WebSocket endpoint for real-time updates"""
    await manager.connect(websocket)
    try:
        while True:
            data = await websocket.receive_text()
            # Echo back for now - can be enhanced for real-time collaboration
            await websocket.send_text(f"Echo: {data}")
    except WebSocketDisconnect:
        manager.disconnect(websocket)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
