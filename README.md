# AI Engagement Facilitator

A comprehensive Agentic AI system for analyzing student interactions in online forums and developing interactive learning modules to foster high levels of student engagement and active participation.

## Features

### 🤖 AI-Powered Analysis
- **LangChain Integration**: Advanced natural language processing for forum interaction analysis
- **Engagement Scoring**: Real-time assessment of student participation levels
- **Sentiment Analysis**: Emotional tone detection in student communications
- **Pattern Recognition**: Identification of disengagement indicators

### 📊 Educator Dashboard
- **Real-time Analytics**: Live engagement metrics and student activity monitoring
- **Risk Assessment**: Early identification of students needing intervention
- **Personalized Recommendations**: AI-generated intervention strategies
- **Progress Tracking**: Comprehensive student journey visualization

### 💬 Interactive Forum
- **Real-time Discussions**: Live student interaction platform
- **Engagement Metrics**: Automatic scoring of participation quality
- **Peer Collaboration**: Facilitated group discussions and study sessions

### 📚 Adaptive Learning Modules
- **Personalized Content**: AI-driven content adaptation based on engagement patterns
- **Interactive Elements**: Gamified learning experiences
- **Progress Monitoring**: Detailed completion and performance tracking
- **Difficulty Scaling**: Automatic adjustment based on student performance

## Technology Stack

### Backend
- **FastAPI**: High-performance Python web framework
- **LangChain**: Advanced language model integration
- **SQLite**: Lightweight database for development
- **WebSockets**: Real-time communication
- **Pandas/NumPy**: Data analysis and processing

### Frontend
- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling
- **Shadcn/ui**: Modern component library
- **Lucide Icons**: Beautiful icon set

### AI Integration
- **OpenAI GPT Models**: Natural language processing
- **Embedding Models**: Semantic similarity analysis
- **Vector Stores**: Efficient similarity search

## Installation & Setup

### Prerequisites
- Node.js 18+ and npm
- Python 3.8+
- OpenAI API key (for AI features)

### Backend Setup
1. Install Python dependencies:
\`\`\`bash
pip install -r requirements.txt
\`\`\`

2. Set environment variables:
\`\`\`bash
export OPENAI_API_KEY="your-openai-api-key"
\`\`\`

3. Initialize database:
\`\`\`bash
python scripts/seed_database.py
\`\`\`

4. Start FastAPI server:
\`\`\`bash
cd backend && python main.py
\`\`\`

### Frontend Setup
1. Install dependencies:
\`\`\`bash
npm install
\`\`\`

2. Start development server:
\`\`\`bash
npm run dev
\`\`\`

3. Access the application at `http://localhost:3000`

## Usage Guide

### For Educators
1. **Dashboard Overview**: Monitor overall class engagement and identify at-risk students
2. **Student Analysis**: Use AI-powered insights to understand individual student patterns
3. **Intervention Planning**: Implement personalized strategies based on AI recommendations
4. **Module Management**: Create and customize interactive learning content

### For Students
1. **Forum Participation**: Engage in discussions with automatic engagement tracking
2. **Learning Modules**: Access personalized content adapted to your learning style
3. **Progress Monitoring**: Track your engagement and learning journey
4. **Peer Collaboration**: Connect with classmates through facilitated interactions

## API Endpoints

### Student Management
- `POST /api/students/` - Create new student
- `GET /api/students/` - List all students
- `GET /api/students/{id}/analysis` - Get AI analysis for student

### Forum Interactions
- `POST /api/forum/post/` - Create forum post
- `GET /api/forum/posts/` - Get forum posts
- `WebSocket /ws` - Real-time updates

### Learning Modules
- `POST /api/modules/` - Create learning module
- `GET /api/modules/` - List all modules
- `GET /api/modules/{id}` - Get specific module

### Analytics
- `GET /api/dashboard/overview` - Dashboard metrics
- `GET /api/analytics/engagement` - Engagement trends

## AI Analysis Features

### Engagement Patterns
- Participation frequency analysis
- Content quality assessment
- Interaction depth measurement
- Temporal engagement trends

### Intervention Recommendations
- Personalized study strategies
- Peer collaboration suggestions
- Content difficulty adjustments
- Motivational interventions

### Predictive Analytics
- Early warning systems for disengagement
- Success probability modeling
- Optimal intervention timing
- Learning path optimization

## Customization

### Adding New Analysis Models
1. Extend the `EngagementAnalyzer` class in `backend/main.py`
2. Implement custom LangChain chains for specific analysis types
3. Update the database schema for new metrics

### Custom Learning Modules
1. Create module templates in the database
2. Implement adaptive content logic
3. Add new interaction types and scoring mechanisms

## Deployment

### Production Setup
1. Configure production database (PostgreSQL recommended)
2. Set up environment variables for production
3. Deploy backend to cloud service (AWS, GCP, Azure)
4. Deploy frontend to Vercel or similar platform
5. Configure CORS and security settings

### Environment Variables
\`\`\`bash
# Required
OPENAI_API_KEY=your-openai-api-key
DATABASE_URL=your-database-url

# Optional
CORS_ORIGINS=http://localhost:3000,https://yourdomain.com
LOG_LEVEL=INFO
\`\`\`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Implement your changes
4. Add tests for new functionality
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For questions and support:
- Create an issue on GitHub
- Check the documentation
- Review the API reference

## Roadmap

- [ ] Advanced ML models for engagement prediction
- [ ] Integration with popular LMS platforms
- [ ] Mobile application development
- [ ] Multi-language support
- [ ] Advanced analytics dashboard
- [ ] Automated report generation
