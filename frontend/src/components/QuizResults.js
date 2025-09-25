import React from 'react';
import '../styles/QuizResults.css';

const QuizResults = ({ results, onRetakeQuiz, onNewQuiz }) => {
    const getScoreColor = (percentage) => {
        if (percentage >= 90) return '#4CAF50';
        if (percentage >= 80) return '#8BC34A';
        if (percentage >= 70) return '#FFC107';
        if (percentage >= 60) return '#FF9800';
        return '#F44336';
    };

    const getGrade = (percentage) => {
        if (percentage >= 90) return 'A+';
        if (percentage >= 80) return 'A';
        if (percentage >= 70) return 'B';
        if (percentage >= 60) return 'C';
        return 'F';
    };

    const getPerformanceEmoji = (percentage) => {
        if (percentage >= 90) return '🎆';
        if (percentage >= 80) return '🎉';
        if (percentage >= 70) return '😊';
        if (percentage >= 60) return '😐';
        return '😔';
    };

    return (
        <div className="quiz-results-container">
            {/* Results Header */}
            <div className="results-header">
                <h2>📊 Quiz Results for {results.user_name}</h2>
                <div className="subject-info">
                    <span className="subject">📚 {results.subject}</span>
                    <span className="difficulty">🎖️ Level {results.difficulty_level}/5</span>
                    <span className="time-taken">⏱️ {results.time_taken_minutes} min</span>
                </div>
            </div>

            {/* Score Overview */}
            <div className="score-overview">
                <div className="score-circle" style={{ borderColor: getScoreColor(results.percentage) }}>
                    <div className="performance-emoji">{getPerformanceEmoji(results.percentage)}</div>
                    <div className="score-value" style={{ color: getScoreColor(results.percentage) }}>
                        {results.percentage.toFixed(1)}%
                    </div>
                    <div className="grade" style={{ color: getScoreColor(results.percentage) }}>
                        {getGrade(results.percentage)}
                    </div>
                </div>
                
                <div className="score-details">
                    <div className="stat-card">
                        <div className="stat-icon">✅</div>
                        <div className="stat-content">
                            <span className="stat-label">Correct Answers</span>
                            <span className="stat-value">{results.score}/{results.total_questions}</span>
                        </div>
                    </div>
                    
                    <div className="stat-card">
                        <div className="stat-icon">⏱️</div>
                        <div className="stat-content">
                            <span className="stat-label">Time Taken</span>
                            <span className="stat-value">{results.time_taken_minutes} minutes</span>
                        </div>
                    </div>
                    
                    <div className="stat-card">
                        <div className="stat-icon">🎖️</div>
                        <div className="stat-content">
                            <span className="stat-label">Difficulty Level</span>
                            <span className="stat-value">Level {results.difficulty_level}/5</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Performance Feedback */}
            <div className="performance-feedback">
                <h3>💬 Performance Feedback</h3>
                <div className="feedback-content">
                    <p>{results.performance_feedback}</p>
                </div>
            </div>

            {/* Detailed Results */}
            <div className="detailed-results">
                <h3>📝 Question Review</h3>
                <div className="results-summary">
                    <span className="correct-count">✅ {results.score} Correct</span>
                    <span className="incorrect-count">❌ {results.total_questions - results.score} Incorrect</span>
                </div>
                
                {results.detailed_results.map((result, index) => (
                    <div 
                        key={result.question_id} 
                        className={`question-result ${
                            result.is_correct ? 'correct' : 'incorrect'
                        }`}
                    >
                        <div className="question-header">
                            <span className="question-number">
                                Question {index + 1}
                            </span>
                            <span className={`result-indicator ${
                                result.is_correct ? 'correct' : 'incorrect'
                            }`}>
                                {result.is_correct ? '✓ Correct' : '✗ Incorrect'}
                            </span>
                        </div>
                        
                        <div className="question-content">
                            <p className="question-text">{result.question}</p>
                            
                            <div className="answer-comparison">
                                <div className="answer-row">
                                    <span className="answer-label">Your Answer:</span>
                                    <span className={`answer-value ${
                                        result.is_correct ? 'correct' : 'incorrect'
                                    }`}>
                                        {result.user_answer || '❌ No answer selected'}
                                        {result.is_correct && ' ✓'}
                                    </span>
                                </div>
                                
                                {!result.is_correct && (
                                    <div className="answer-row">
                                        <span className="answer-label">Correct Answer:</span>
                                        <span className="answer-value correct">
                                            {result.correct_answer} ✓
                                        </span>
                                    </div>
                                )}
                            </div>
                            
                            <div className="explanation">
                                <div className="explanation-header">
                                    <span className="explanation-icon">💡</span>
                                    <strong>Explanation:</strong>
                                </div>
                                <p>{result.explanation}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Action Buttons */}
            <div className="results-actions">
                <button onClick={onRetakeQuiz} className="retake-button">
                    🔄 Retake This Quiz
                </button>
                <button onClick={onNewQuiz} className="new-quiz-button">
                    ✨ Create New Quiz
                </button>
            </div>

            {/* Study Recommendations */}
            <div className="study-recommendations">
                <h3>📚 Study Recommendations</h3>
                <div className="recommendations-content">
                    {results.percentage < 70 && (
                        <div className="recommendation">
                            <strong>📜 Review the explanations</strong> above for questions you got wrong.
                        </div>
                    )}
                    {results.percentage >= 70 && results.percentage < 90 && (
                        <div className="recommendation">
                            <strong>🚀 Great progress!</strong> Try a higher difficulty level to challenge yourself further.
                        </div>
                    )}
                    {results.percentage >= 90 && (
                        <div className="recommendation">
                            <strong>🎆 Excellent work!</strong> You've mastered this topic. Consider exploring advanced concepts.
                        </div>
                    )}
                    <div className="recommendation">
                        <strong>🔁 Practice regularly</strong> to reinforce your learning and improve retention.
                    </div>
                </div>
            </div>
        </div>
    );
};

export default QuizResults;
