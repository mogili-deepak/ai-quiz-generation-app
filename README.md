# AI Quiz Generation App

## Overview
A personalized AI-powered quiz generation application built with FastAPI backend and React frontend. The app generates custom quizzes based on user parameters including name, subject, specific topics, number of questions, and difficulty level (1-5).

## Features

### Core Functionality
- **Personalized Quiz Generation**: AI-powered quiz creation using OpenAI GPT models
- **User Parameter Input**: Name, subject, specific topic, question count, and difficulty level (1-5)
- **Multiple Difficulty Levels**: 5-point rating system from Very Easy to Very Hard
- **Real-time Quiz Taking**: Interactive quiz interface with timer and progress tracking
- **Detailed Results**: Comprehensive performance analysis with explanations

### Technical Features
- **FastAPI Backend**: High-performance REST API with automatic documentation
- **React Frontend**: Modern, responsive user interface
- **Parameter Validation**: Robust input validation using Pydantic models
- **AI Integration**: OpenAI API integration for intelligent question generation
- **Real-time Timer**: Countdown timer with auto-submit functionality
- **Progress Tracking**: Visual progress indicators and question navigation

## Tech Stack

### Backend
- **FastAPI**: Modern Python web framework
- **Pydantic**: Data validation and settings management
- **OpenAI API**: AI-powered content generation
- **Python 3.8+**: Core programming language

### Frontend
- **React 18**: JavaScript library for building user interfaces
- **Axios**: HTTP client for API requests
- **CSS3**: Modern styling with responsive design
- **React Hooks**: State management and lifecycle handling

## Installation and Setup

### Prerequisites
- Python 3.8 or higher
- Node.js 16 or higher
- OpenAI API key

### Backend Setup

1. Clone the repository:
```bash
git clone https://github.com/mogili-deepak/ai-quiz-generation-app.git
cd ai-quiz-generation-app
```

2. Create a virtual environment:
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Set up environment variables:
```bash
cp .env.example .env
# Edit .env and add your OpenAI API key
```

5. Run the FastAPI server:
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`
API documentation: `http://localhost:8000/docs`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The React app will be available at `http://localhost:3000`

## API Endpoints

### POST /api/generate-quiz
Generate a personalized AI quiz

**Request Body:**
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

### GET /api/quiz/{quiz_id}
Retrieve a specific quiz

### POST /api/quiz/{quiz_id}/submit
Submit quiz answers and get results

**Request Body:**
```json
{
  "quiz_id": "uuid",
  "user_answers": {
    "question_id_1": "selected_answer",
    "question_id_2": "selected_answer"
  },
  "time_taken_minutes": 15
}
```

## Difficulty Levels

- **Level 1 (Very Easy)**: Basic recall and recognition questions
- **Level 2 (Easy)**: Simple application and comprehension questions
- **Level 3 (Moderate)**: Analysis and synthesis questions
- **Level 4 (Hard)**: Complex problem-solving and evaluation questions
- **Level 5 (Very Hard)**: Advanced critical thinking and expert-level questions

## Project Structure

```
ai-quiz-generation-app/
├── backend/
│   ├── main.py              # FastAPI application entry point
│   ├── models/
│   │   ├── quiz_models.py   # Pydantic data models
│   │   └── __init__.py
│   ├── services/
│   │   ├── ai_service.py    # AI quiz generation service
│   │   └── __init__.py
│   ├── requirements.txt     # Python dependencies
│   ├── .env.example        # Environment variables template
│   └── README.md           # Backend documentation
├── frontend/
│   ├── public/
│   │   ├── index.html
│   │   └── manifest.json
│   ├── src/
│   │   ├── components/
│   │   │   ├── QuizForm.js
│   │   │   ├── QuizDisplay.js
│   │   │   ├── QuizResults.js
│   │   │   └── Navbar.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── styles/
│   │   │   ├── QuizForm.css
│   │   │   ├── QuizDisplay.css
│   │   │   └── QuizResults.css
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── README.md
└── README.md
```

## Usage

1. **Start the Application**: Run both backend and frontend servers
2. **Create Quiz**: Fill in your details (name, subject, topic, questions, difficulty)
3. **Take Quiz**: Answer questions with the interactive interface
4. **View Results**: Get detailed feedback and performance analysis
5. **Retake/Create New**: Option to retake the same quiz or create a new one

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Author

**Mogili Deepak** - *Security Analyst*
- GitHub: [@mogili-deepak](https://github.com/mogili-deepak)

## Acknowledgments

- OpenAI for providing the GPT API for intelligent quiz generation
- FastAPI community for the excellent web framework
- React team for the powerful frontend library
