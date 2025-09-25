import openai
import json
import re
import os
from typing import List, Dict
from fastapi import HTTPException
from models.quiz_models import QuizRequest, QuizResponse, Question
from dotenv import load_dotenv

load_dotenv()

class AIQuizGenerator:
    """Enhanced AI quiz generator with difficulty-based prompting"""
    
    DIFFICULTY_MAPPING = {
        1: {"label": "Very Easy", "description": "Basic recall and recognition questions"},
        2: {"label": "Easy", "description": "Simple application and comprehension questions"},
        3: {"label": "Moderate", "description": "Analysis and synthesis questions"},
        4: {"label": "Hard", "description": "Complex problem-solving and evaluation questions"},
        5: {"label": "Very Hard", "description": "Advanced critical thinking and expert-level questions"}
    }
    
    def __init__(self):
        self.client = openai.OpenAI(api_key=os.getenv("OPENAI_API_KEY"))
    
    @staticmethod
    async def generate_personalized_quiz(request: QuizRequest) -> QuizResponse:
        """Generate AI quiz based on user parameters"""
        
        generator = AIQuizGenerator()
        difficulty_info = generator.DIFFICULTY_MAPPING[request.difficulty_level]
        topic_focus = f" focusing specifically on {request.specific_topic}" if request.specific_topic else ""
        
        prompt = f"""
        Create a personalized quiz for {request.name} with the following specifications:
        
        Subject: {request.subject}{topic_focus}
        Difficulty Level: {difficulty_info['label']} (Level {request.difficulty_level}/5)
        Difficulty Description: {difficulty_info['description']}
        Number of Questions: {request.num_questions}
        Question Type: {request.question_type}
        
        Requirements:
        1. Generate exactly {request.num_questions} questions
        2. All questions must be at difficulty level {request.difficulty_level}/5
        3. Each question should have 4 multiple choice options (A, B, C, D)
        4. Provide clear explanations for correct answers
        5. Questions should be varied and comprehensive within the topic
        6. Use appropriate language level for the difficulty setting
        
        Format each question as JSON:
        {{
            "question": "Question text here",
            "options": ["Option A", "Option B", "Option C", "Option D"],
            "correct_answer": "Option A",
            "explanation": "Detailed explanation of why this answer is correct",
            "difficulty_level": {request.difficulty_level}
        }}
        
        Return only valid JSON array of questions.
        """
        
        try:
            response = generator.client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=[
                    {"role": "system", "content": "You are an expert quiz creator specializing in educational assessments. Always return valid JSON."},
                    {"role": "user", "content": prompt}
                ],
                temperature=0.7,
                max_tokens=3000
            )
            
            # Parse AI response
            questions_data = generator.parse_ai_response(response.choices[0].message.content)
            questions = [Question(**q) for q in questions_data]
            
            # Calculate estimated time (varies by difficulty)
            time_per_question = {1: 1, 2: 1.5, 3: 2, 4: 2.5, 5: 3}
            estimated_time = int(len(questions) * time_per_question[request.difficulty_level])
            
            return QuizResponse(
                user_name=request.name,
                subject=request.subject,
                specific_topic=request.specific_topic,
                difficulty_level=request.difficulty_level,
                questions=questions,
                estimated_time_minutes=estimated_time
            )
            
        except Exception as e:
            raise HTTPException(status_code=500, detail=f"AI quiz generation failed: {str(e)}")
    
    def parse_ai_response(self, ai_content: str) -> List[dict]:
        """Parse and validate AI-generated quiz content"""
        try:
            # Clean the response to extract JSON
            json_match = re.search(r'\[.*\]', ai_content, re.DOTALL)
            if json_match:
                json_content = json_match.group()
                questions = json.loads(json_content)
                return questions
            else:
                # Try to find individual question objects
                question_matches = re.findall(r'\{[^}]*"question"[^}]*\}', ai_content, re.DOTALL)
                if question_matches:
                    questions = []
                    for match in question_matches:
                        try:
                            question = json.loads(match)
                            questions.append(question)
                        except:
                            continue
                    if questions:
                        return questions
                
                raise ValueError("No valid JSON found in AI response")
        except json.JSONDecodeError as e:
            raise ValueError(f"Invalid JSON format: {str(e)}")
        except Exception as e:
            raise ValueError(f"Error parsing AI response: {str(e)}")
