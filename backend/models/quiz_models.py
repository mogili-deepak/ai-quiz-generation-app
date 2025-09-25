from pydantic import BaseModel, Field, validator
from typing import Optional, List
from enum import Enum
from datetime import datetime
import uuid

class DifficultyLevel(int, Enum):
    """Difficulty levels from 1 (Very Easy) to 5 (Very Hard)"""
    VERY_EASY = 1
    EASY = 2
    MODERATE = 3
    HARD = 4
    VERY_HARD = 5

class QuizRequest(BaseModel):
    """Enhanced quiz request model with all required parameters"""
    name: str = Field(..., min_length=2, max_length=50, description="User's name")
    subject: str = Field(..., min_length=2, max_length=100, description="Main subject area")
    specific_topic: Optional[str] = Field(None, max_length=200, description="Specific topic within the subject")
    num_questions: int = Field(..., ge=1, le=50, description="Number of questions (1-50)")
    difficulty_level: DifficultyLevel = Field(..., description="Difficulty level from 1 (Very Easy) to 5 (Very Hard)")
    question_type: str = Field(default="multiple_choice", description="Type of questions")
    
    @validator('name')
    def validate_name(cls, v):
        if not v.strip():
            raise ValueError('Name cannot be empty')
        return v.strip().title()
    
    @validator('subject')
    def validate_subject(cls, v):
        if not v.strip():
            raise ValueError('Subject cannot be empty')
        return v.strip().title()
    
    @validator('specific_topic')
    def validate_specific_topic(cls, v):
        if v:
            return v.strip()
        return v

class Question(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    question: str
    options: List[str]
    correct_answer: str
    explanation: str
    difficulty_level: int

class QuizResponse(BaseModel):
    quiz_id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_name: str
    subject: str
    specific_topic: Optional[str]
    difficulty_level: int
    questions: List[Question]
    created_at: datetime = Field(default_factory=datetime.now)
    estimated_time_minutes: int

class QuizSubmission(BaseModel):
    quiz_id: str
    user_answers: dict  # question_id -> selected_answer
    time_taken_minutes: int

class QuizResult(BaseModel):
    quiz_id: str
    user_name: str
    subject: str
    score: int
    total_questions: int
    percentage: float
    time_taken_minutes: int
    difficulty_level: int
    detailed_results: List[dict]
    performance_feedback: str
