# AI Quiz Generation App - Backend

## Overview
FastAPI backend for the AI Quiz Generation App. Provides RESTful API endpoints for quiz generation, submission, and results processing using OpenAI's GPT models.

## Features
- **FastAPI Framework**: High-performance REST API with automatic documentation
- **Pydantic Validation**: Robust input validation and serialization
- **OpenAI Integration**: AI-powered quiz generation using GPT models
- **Difficulty Scaling**: 5-level difficulty system with adaptive questioning
- **Real-time Processing**: Asynchronous quiz generation and submission handling

## Setup Instructions

### 1. Create Virtual Environment
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

### 2. Install Dependencies
```bash
pip install -r requirements.txt
```

### 3. Environment Configuration
```bash
cp .env.example .env
```

Edit `.env` file and add your OpenAI API key:
```env
OPENAI_API_KEY=your_openai_api_key_here
```

### 4. Run the Application
```bash
# Development mode
uvicorn main:app --reload --host 0.0.0.0 --port 8000

# Production mode
uvicorn main:app --host 0.0.0.0 --port 8000
```

## API Documentation
Once the server is running, visit:
- **Interactive API Docs**: http://localhost:8000/docs
- **ReDoc Documentation**: http://localhost:8000/redoc

## API Endpoints

### Health Check
- **GET** `/health` - Server health status
- **GET** `/` - API information

### Quiz Operations
- **POST** `/api/generate-quiz` - Generate personalized quiz
- **GET** `/api/quiz/{quiz_id}` - Retrieve quiz by ID
- **POST** `/api/quiz/{quiz_id}/submit` - Submit quiz answers
- **GET** `/api/quiz/{quiz_id}/results` - Get detailed results

## Request/Response Examples

### Generate Quiz Request
```json
{
  "name": "John Doe",
  "subject": "Mathematics",
  "specific_topic": "Calculus",
  "num_questions": 10,
  "difficulty_level": 3,
  "question_type": "multiple_choice"
}
```

### Quiz Response
```json
{
  "quiz_id": "uuid",
  "user_name": "John Doe",
  "subject": "Mathematics",
  "specific_topic": "Calculus",
  "difficulty_level": 3,
  "questions": [
    {
      "id": "question_uuid",
      "question": "What is the derivative of x²?",
      "options": ["2x", "x", "x²", "2"],
      "correct_answer": "2x",
      "explanation": "Using the power rule...",
      "difficulty_level": 3
    }
  ],
  "created_at": "2025-09-25T20:16:00",
  "estimated_time_minutes": 20
}
```

## Project Structure
```
backend/
├── main.py                 # FastAPI application
├── models/
│   ├── __init__.py
│   └── quiz_models.py     # Pydantic models
├── services/
│   ├── __init__.py
│   └── ai_service.py      # AI integration
├── requirements.txt       # Dependencies
├── .env.example          # Environment template
└── README.md             # Documentation
```

## Difficulty Levels
1. **Very Easy**: Basic recall questions
2. **Easy**: Simple comprehension
3. **Moderate**: Analysis required
4. **Hard**: Complex problem solving
5. **Very Hard**: Expert-level thinking

## Error Handling
The API includes comprehensive error handling:
- **400**: Bad Request (validation errors)
- **404**: Not Found (quiz/results not found)
- **500**: Internal Server Error (AI generation failures)

## Security Considerations
- API key stored in environment variables
- CORS configured for frontend integration
- Input validation using Pydantic models
- Rate limiting recommended for production

## Production Deployment

### Using Docker
```bash
# Build image
docker build -t ai-quiz-backend .

# Run container
docker run -p 8000:8000 --env-file .env ai-quiz-backend
```

### Environment Variables
```env
OPENAI_API_KEY=your_key
HOST=0.0.0.0
PORT=8000
DEBUG=False
ALLOWED_ORIGINS=https://yourdomain.com
```
