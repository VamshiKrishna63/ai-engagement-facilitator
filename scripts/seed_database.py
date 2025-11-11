import sqlite3
import random
from datetime import datetime, timedelta

def seed_database():
    """Seed the database with sample data for testing"""
    conn = sqlite3.connect('engagement.db')
    cursor = conn.cursor()
    
    # Sample students
    students = [
        ("Alice Johnson", "alice@example.com"),
        ("Bob Smith", "bob@example.com"),
        ("Carol Davis", "carol@example.com"),
        ("David Wilson", "david@example.com"),
        ("Emma Brown", "emma@example.com"),
        ("Frank Miller", "frank@example.com"),
        ("Grace Lee", "grace@example.com"),
        ("Henry Taylor", "henry@example.com"),
    ]
    
    # Insert students
    for name, email in students:
        cursor.execute(
            "INSERT OR IGNORE INTO students (name, email) VALUES (?, ?)",
            (name, email)
        )
    
    # Get student IDs
    cursor.execute("SELECT id FROM students")
    student_ids = [row[0] for row in cursor.fetchall()]
    
    # Sample forum interactions
    sample_posts = [
        "I found today's lecture on machine learning fascinating! The examples really helped clarify the concepts.",
        "Can someone help me understand the difference between supervised and unsupervised learning?",
        "The group project was challenging but rewarding. Great teamwork everyone!",
        "I'm struggling with the mathematical concepts in neural networks. Any study tips?",
        "Just completed the coding assignment. The debugging process taught me a lot!",
        "Looking forward to the next module on deep learning. This course is amazing!",
        "The practical examples in class made everything click for me.",
        "Anyone interested in forming a study group for the upcoming exam?",
        "The research paper assignment is due next week. How is everyone progressing?",
        "I appreciate the interactive elements in our online discussions.",
    ]
    
    # Generate forum interactions
    for _ in range(50):
        student_id = random.choice(student_ids)
        content = random.choice(sample_posts)
        interaction_type = random.choice(["post", "comment", "question", "answer"])
        
        # Generate realistic engagement scores
        base_score = random.uniform(3, 9)
        engagement_score = base_score + random.uniform(-1, 1)
        engagement_score = max(0, min(10, engagement_score))
        
        # Generate sentiment scores
        sentiment_score = random.uniform(-0.5, 0.8)
        
        # Random timestamp within last 30 days
        days_ago = random.randint(0, 30)
        timestamp = datetime.now() - timedelta(days=days_ago)
        
        cursor.execute("""
            INSERT INTO forum_interactions 
            (student_id, content, interaction_type, engagement_score, sentiment_score, timestamp)
            VALUES (?, ?, ?, ?, ?, ?)
        """, (student_id, content, interaction_type, engagement_score, sentiment_score, timestamp))
    
    # Sample learning modules
    modules = [
        ("Introduction to Machine Learning", "Basic concepts and algorithms in ML", 1),
        ("Neural Networks Fundamentals", "Understanding perceptrons and deep networks", 3),
        ("Data Preprocessing Techniques", "Cleaning and preparing data for analysis", 2),
        ("Supervised Learning Algorithms", "Classification and regression methods", 2),
        ("Unsupervised Learning", "Clustering and dimensionality reduction", 3),
        ("Natural Language Processing", "Text analysis and language models", 4),
        ("Computer Vision Basics", "Image processing and recognition", 4),
        ("Reinforcement Learning", "Agent-based learning systems", 5),
    ]
    
    for title, content, difficulty in modules:
        cursor.execute("""
            INSERT OR IGNORE INTO learning_modules (title, content, difficulty_level)
            VALUES (?, ?, ?)
        """, (title, content, difficulty))
    
    # Generate student progress data
    cursor.execute("SELECT id FROM learning_modules")
    module_ids = [row[0] for row in cursor.fetchall()]
    
    for student_id in student_ids:
        for module_id in module_ids:
            if random.random() < 0.7:  # 70% chance of interaction
                completion_status = random.choice(["not_started", "in_progress", "completed"])
                score = random.uniform(60, 95) if completion_status == "completed" else 0
                time_spent = random.randint(30, 300)  # minutes
                
                cursor.execute("""
                    INSERT OR IGNORE INTO student_progress 
                    (student_id, module_id, completion_status, score, time_spent)
                    VALUES (?, ?, ?, ?, ?)
                """, (student_id, module_id, completion_status, score, time_spent))
    
    conn.commit()
    conn.close()
    print("Database seeded successfully!")

if __name__ == "__main__":
    seed_database()
