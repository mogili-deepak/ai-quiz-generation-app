import React, { useState } from 'react';
import { quizService } from '../services/api';
import '../styles/QuizForm.css';

const QuizForm = ({ onQuizGenerated }) => {
    const [formData, setFormData] = useState({
        name: '',
        subject: '',
        specific_topic: '',
        num_questions: 10,
        difficulty_level: 3,
        question_type: 'multiple_choice'
    });
    
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});

    const difficultyLabels = {
        1: 'Very Easy - Basic recall questions',
        2: 'Easy - Simple comprehension',
        3: 'Moderate - Analysis required',
        4: 'Hard - Complex problem solving',
        5: 'Very Hard - Expert level thinking'
    };

    const subjectOptions = [
        'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science',
        'History', 'Geography', 'Literature', 'Economics', 'Psychology',
        'Philosophy', 'Art', 'Music', 'Engineering', 'Medicine', 'Law',
        'Business', 'Marketing', 'Finance', 'Statistics'
    ];

    const handleChange = (e) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'number' ? parseInt(value) || 1 : value
        }));
        
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        
        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        } else if (formData.name.trim().length < 2) {
            newErrors.name = 'Name must be at least 2 characters';
        }
        
        if (!formData.subject.trim()) {
            newErrors.subject = 'Subject is required';
        }
        
        if (formData.num_questions < 1 || formData.num_questions > 50) {
            newErrors.num_questions = 'Number of questions must be between 1 and 50';
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }
        
        setLoading(true);
        
        try {
            const quiz = await quizService.generateQuiz({
                ...formData,
                name: formData.name.trim(),
                subject: formData.subject.trim(),
                specific_topic: formData.specific_topic.trim() || null
            });
            onQuizGenerated(quiz);
        } catch (error) {
            console.error('Quiz generation failed:', error);
            setErrors({ submit: error.message || 'Failed to generate quiz. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="quiz-form-container">
            <div className="form-header">
                <h2>Create Your Personalized AI Quiz</h2>
                <p>Fill in your details to generate a custom quiz tailored to your learning needs</p>
            </div>
            
            <form onSubmit={handleSubmit} className="quiz-form">
                {/* User Name */}
                <div className="form-group">
                    <label htmlFor="name">Your Name *</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={errors.name ? 'error' : ''}
                        placeholder="Enter your name"
                        required
                    />
                    {errors.name && <span className="error-message">{errors.name}</span>}
                </div>

                {/* Subject Selection */}
                <div className="form-group">
                    <label htmlFor="subject">Subject *</label>
                    <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className={errors.subject ? 'error' : ''}
                        required
                    >
                        <option value="">Select a subject</option>
                        {subjectOptions.map(subject => (
                            <option key={subject} value={subject}>{subject}</option>
                        ))}
                    </select>
                    <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className={`custom-subject ${errors.subject ? 'error' : ''}`}
                        placeholder="Or enter a custom subject"
                    />
                    {errors.subject && <span className="error-message">{errors.subject}</span>}
                </div>

                {/* Specific Topic */}
                <div className="form-group">
                    <label htmlFor="specific_topic">Specific Topic (Optional)</label>
                    <input
                        type="text"
                        id="specific_topic"
                        name="specific_topic"
                        value={formData.specific_topic}
                        onChange={handleChange}
                        placeholder="e.g., Calculus, World War II, Cell Biology"
                    />
                    <small>Leave blank for general questions about the subject</small>
                </div>

                {/* Number of Questions */}
                <div className="form-group">
                    <label htmlFor="num_questions">Number of Questions *</label>
                    <div className="number-input-container">
                        <input
                            type="range"
                            id="num_questions"
                            name="num_questions"
                            min="1"
                            max="50"
                            value={formData.num_questions}
                            onChange={handleChange}
                            className="range-slider"
                        />
                        <input
                            type="number"
                            name="num_questions"
                            min="1"
                            max="50"
                            value={formData.num_questions}
                            onChange={handleChange}
                            className={`number-input ${errors.num_questions ? 'error' : ''}`}
                        />
                    </div>
                    {errors.num_questions && <span className="error-message">{errors.num_questions}</span>}
                </div>

                {/* Difficulty Level */}
                <div className="form-group">
                    <label>Difficulty Level *</label>
                    <div className="difficulty-selector">
                        {[1, 2, 3, 4, 5].map(level => (
                            <label key={level} className="difficulty-option">
                                <input
                                    type="radio"
                                    name="difficulty_level"
                                    value={level}
                                    checked={formData.difficulty_level === level}
                                    onChange={handleChange}
                                />
                                <span className={`difficulty-label level-${level}`}>
                                    <strong>Level {level}</strong>
                                    <small>{difficultyLabels[level]}</small>
                                </span>
                            </label>
                        ))}
                    </div>
                </div>

                {/* Submit Button */}
                <div className="form-group">
                    <button 
                        type="submit" 
                        disabled={loading}
                        className="submit-button"
                    >
                        {loading ? (
                            <>
                                <div className="spinner"></div>
                                Generating Your Quiz...
                            </>
                        ) : (
                            `Generate ${formData.num_questions} Question Quiz`
                        )}
                    </button>
                    
                    {errors.submit && (
                        <div className="error-message submit-error">{errors.submit}</div>
                    )}
                </div>
            </form>
            
            {/* Quiz Preview Info */}
            {formData.name && formData.subject && (
                <div className="quiz-preview">
                    <h3>📋 Quiz Preview</h3>
                    <div className="preview-grid">
                        <div className="preview-item">
                            <strong>Student:</strong> {formData.name}
                        </div>
                        <div className="preview-item">
                            <strong>Subject:</strong> {formData.subject}
                        </div>
                        {formData.specific_topic && (
                            <div className="preview-item">
                                <strong>Topic:</strong> {formData.specific_topic}
                            </div>
                        )}
                        <div className="preview-item">
                            <strong>Questions:</strong> {formData.num_questions}
                        </div>
                        <div className="preview-item">
                            <strong>Difficulty:</strong> Level {formData.difficulty_level}/5
                        </div>
                        <div className="preview-item">
                            <strong>Est. Time:</strong> {Math.ceil(formData.num_questions * (formData.difficulty_level * 0.5 + 0.5))} minutes
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default QuizForm;
