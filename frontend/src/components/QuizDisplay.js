import React, { useState, useEffect } from 'react';
import { quizService } from '../services/api';
import '../styles/QuizDisplay.css';

const QuizDisplay = ({ quiz, onComplete }) => {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState({});
    const [timeRemaining, setTimeRemaining] = useState(quiz.estimated_time_minutes * 60);
    const [startTime] = useState(Date.now());
    const [showConfirmSubmit, setShowConfirmSubmit] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    useEffect(() => {
        const timer = setInterval(() => {
            setTimeRemaining(prev => {
                if (prev <= 1) {
                    handleSubmit(true); // Auto-submit when time runs out
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        
        return () => clearInterval(timer);
    }, []);

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const handleAnswerSelect = (questionId, selectedAnswer) => {
        setAnswers(prev => ({
            ...prev,
            [questionId]: selectedAnswer
        }));
    };

    const handleNext = () => {
        if (currentQuestion < quiz.questions.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
        } else {
            setShowConfirmSubmit(true);
        }
    };

    const handlePrevious = () => {
        if (currentQuestion > 0) {
            setCurrentQuestion(currentQuestion - 1);
        }
    };

    const handleSubmit = async (autoSubmit = false) => {
        if (isSubmitting) return;
        
        setIsSubmitting(true);
        const timeTaken = Math.floor((Date.now() - startTime) / (1000 * 60));
        
        try {
            const submission = {
                quiz_id: quiz.quiz_id,
                user_answers: answers,
                time_taken_minutes: Math.max(timeTaken, 1) // Minimum 1 minute
            };
            
            const results = await quizService.submitQuiz(quiz.quiz_id, submission);
            onComplete(results);
        } catch (error) {
            console.error('Quiz submission failed:', error);
            alert('Failed to submit quiz. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const question = quiz.questions[currentQuestion];
    const progressPercentage = ((currentQuestion + 1) / quiz.questions.length) * 100;
    const answeredCount = Object.keys(answers).length;

    return (
        <div className="quiz-display-container">
            {/* Quiz Header */}
            <div className="quiz-header">
                <div className="quiz-info">
                    <h2>{quiz.user_name}'s {quiz.subject} Quiz</h2>
                    {quiz.specific_topic && <p className="topic">🎯 Topic: {quiz.specific_topic}</p>}
                    <div className="quiz-meta">
                        <span className="difficulty">🎖️ Difficulty Level: {quiz.difficulty_level}/5</span>
                        <span className="question-count">📋 {quiz.questions.length} Questions</span>
                    </div>
                </div>
                
                <div className="quiz-stats">
                    <div className="timer" style={{ color: timeRemaining < 60 ? '#ff4444' : timeRemaining < 300 ? '#ff8800' : '#2196F3' }}>
                        <span>⏱️ {formatTime(timeRemaining)}</span>
                    </div>
                    <div className="progress-info">
                        📊 {answeredCount}/{quiz.questions.length} answered
                    </div>
                </div>
            </div>

            {/* Progress Bar */}
            <div className="progress-bar">
                <div 
                    className="progress-fill"
                    style={{ width: `${progressPercentage}%` }}
                ></div>
                <span className="progress-text">{Math.round(progressPercentage)}% Complete</span>
            </div>

            {/* Question Container */}
            <div className="question-container">
                <div className="question-header">
                    <span className="question-number">
                        Question {currentQuestion + 1} of {quiz.questions.length}
                    </span>
                    <span className="difficulty-indicator">
                        <span className="difficulty-stars">
                            {[...Array(5)].map((_, i) => (
                                <span key={i} className={i < question.difficulty_level ? 'star filled' : 'star'}>
                                    ★
                                </span>
                            ))}
                        </span>
                        Level {question.difficulty_level}/5
                    </span>
                </div>
                
                <div className="question-content">
                    <h3 className="question-text">{question.question}</h3>
                    
                    <div className="options-container">
                        {question.options.map((option, index) => (
                            <button
                                key={index}
                                className={`option-button ${
                                    answers[question.id] === option ? 'selected' : ''
                                }`}
                                onClick={() => handleAnswerSelect(question.id, option)}
                            >
                                <span className="option-label">{String.fromCharCode(65 + index)}</span>
                                <span className="option-text">{option}</span>
                                {answers[question.id] === option && (
                                    <span className="selected-indicator">✓</span>
                                )}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <div className="quiz-navigation">
                <button 
                    className="nav-button prev-button"
                    onClick={handlePrevious}
                    disabled={currentQuestion === 0}
                >
                    ← Previous
                </button>
                
                <div className="question-grid">
                    {quiz.questions.map((_, index) => (
                        <button
                            key={index}
                            className={`question-nav-button ${
                                index === currentQuestion ? 'current' : ''
                            } ${
                                answers[quiz.questions[index].id] ? 'answered' : ''
                            }`}
                            onClick={() => setCurrentQuestion(index)}
                            title={`Question ${index + 1}${answers[quiz.questions[index].id] ? ' (Answered)' : ''}`}
                        >
                            {index + 1}
                        </button>
                    ))}
                </div>
                
                <button 
                    className="nav-button next-button"
                    onClick={handleNext}
                    disabled={!answers[question.id]}
                >
                    {currentQuestion < quiz.questions.length - 1 ? 'Next →' : 'Finish Quiz'}
                </button>
            </div>

            {/* Confirmation Modal */}
            {showConfirmSubmit && (
                <div className="modal-overlay">
                    <div className="confirm-modal">
                        <h3>🏁 Submit Quiz?</h3>
                        <div className="modal-content">
                            <div className="submission-stats">
                                <div className="stat">
                                    <strong>Questions Answered:</strong> {answeredCount}/{quiz.questions.length}
                                </div>
                                <div className="stat">
                                    <strong>Time Remaining:</strong> {formatTime(timeRemaining)}
                                </div>
                                <div className="stat">
                                    <strong>Completion:</strong> {Math.round((answeredCount / quiz.questions.length) * 100)}%
                                </div>
                            </div>
                            
                            {answeredCount < quiz.questions.length && (
                                <div className="warning">
                                    ⚠️ <strong>Note:</strong> You have {quiz.questions.length - answeredCount} unanswered question(s). 
                                    These will be marked as incorrect.
                                </div>
                            )}
                        </div>
                        
                        <div className="modal-buttons">
                            <button onClick={() => setShowConfirmSubmit(false)} className="review-button">
                                🔍 Review Answers
                            </button>
                            <button 
                                onClick={handleSubmit} 
                                className="submit-final"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? (
                                    <>
                                        <div className="spinner"></div>
                                        Submitting...
                                    </>
                                ) : (
                                    '📤 Submit Quiz'
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default QuizDisplay;
