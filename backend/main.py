from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from models.quiz_models import QuizRequest, QuizResponse, QuizSubmission, QuizResult
from services.ai_service import AIQuizGenerator
import os
from dotenv import load_dotenv
import uuid
from datetime import datetime

# Load environment variables
load_dotenv()

app = FastAPI(
    title="AI Quiz Generation App",
    description="Personalized AI-powered quiz generation with FastAPI and OpenAI",
    version="1.0.0"
)

# CORS configuration
allowed_origins = os.getenv("ALLOWED_ORIGINS", "http://localhost:3000").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory storage (replace with database in production)
quizzes_db = {}
quiz_results_db = {}

@app.get("/")
async def root():
    """Root endpoint with API information"""
    return {
        "message": "AI Quiz Generation App API",
        "version": "1.0.0",
        "docs": "/docs",
        "endpoints": {
            "generate_quiz": "/api/generate-quiz",
            "get_quiz": "/api/quiz/{quiz_id}",
            "submit_quiz": "/api/quiz/{quiz_id}/submit",
            "get_results": "/api/quiz/{quiz_id}/results"
        }
    }

@app.post("/api/generate-quiz", response_model=QuizResponse)
async def create_personalized_quiz(request: QuizRequest):
    """Generate a personalized AI quiz based on user parameters"""
    try:
        quiz = await AIQuizGenerator.generate_personalized_quiz(request)
        quizzes_db[quiz.quiz_id] = quiz
        return quiz
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Quiz generation failed: {str(e)}")

@app.get("/api/quiz/{quiz_id}", response_model=QuizResponse)
async def get_quiz(quiz_id: str):
    """Retrieve a specific quiz by ID"""
    if quiz_id not in quizzes_db:
        raise HTTPException(status_code=404, detail="Quiz not found")
    return quizzes_db[quiz_id]

@app.post("/api/quiz/{quiz_id}/submit", response_model=QuizResult)
async def submit_quiz(quiz_id: str, submission: QuizSubmission):
    """Submit quiz answers and calculate results"""
    if quiz_id not in quizzes_db:
        raise HTTPException(status_code=404, detail="Quiz not found")
    
    quiz = quizzes_db[quiz_id]
    
    # Calculate score and detailed results
    correct_count = 0
    detailed_results = []
    
    for question in quiz.questions:
        user_answer = submission.user_answers.get(question.id)
        is_correct = user_answer == question.correct_answer
        
        if is_correct:
            correct_count += 1
        
        detailed_results.append({
            "question_id": question.id,
            "question": question.question,
            "user_answer": user_answer,
            "correct_answer": question.correct_answer,
            "is_correct": is_correct,
            "explanation": question.explanation
        })
    
    percentage = (correct_count / len(quiz.questions)) * 100
    performance_feedback = generate_performance_feedback(percentage, quiz.difficulty_level)
    
    result = QuizResult(
        quiz_id=quiz_id,
        user_name=quiz.user_name,
        subject=quiz.subject,
        score=correct_count,
        total_questions=len(quiz.questions),
        percentage=percentage,
        time_taken_minutes=submission.time_taken_minutes,
        difficulty_level=quiz.difficulty_level,
        detailed_results=detailed_results,
        performance_feedback=performance_feedback
    )
    
    quiz_results_db[quiz_id] = result
    return result

@app.get("/api/quiz/{quiz_id}/results", response_model=QuizResult)
async def get_quiz_results(quiz_id: str):
    """Get detailed quiz results"""
    if quiz_id not in quiz_results_db:
        raise HTTPException(status_code=404, detail="Quiz results not found")
    return quiz_results_db[quiz_id]

def generate_performance_feedback(percentage: float, difficulty_level: int) -> str:
    """Generate personalized performance feedback"""
    if percentage >= 90:
        return f"Excellent work! You've mastered this Level {difficulty_level} material with {percentage:.1f}% accuracy."
    elif percentage >= 80:
        return f"Great job! You have a strong understanding of this Level {difficulty_level} content."
    elif percentage >= 70:
        return f"Good effort! You're on the right track with this Level {difficulty_level} material."
    elif percentage >= 60:
        return f"Fair performance. Consider reviewing the topics before attempting Level {difficulty_level} questions again."
    else:
        return f"This Level {difficulty_level} material needs more study. Review the explanations and try again."

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "timestamp": datetime.now().isoformat()}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host=os.getenv("HOST", "0.0.0.0"),
        port=int(os.getenv("PORT", 8000)),
        reload=os.getenv("DEBUG", "False").lower() == "true"
    )
