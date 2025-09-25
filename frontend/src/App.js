import React, { useState } from 'react';
import './styles/App.css';
import Navbar from './components/Navbar';
import QuizForm from './components/QuizForm';
import QuizDisplay from './components/QuizDisplay';
import QuizResults from './components/QuizResults';

function App() {
  const [currentScreen, setCurrentScreen] = useState('form');
  const [currentQuiz, setCurrentQuiz] = useState(null);
  const [quizResults, setQuizResults] = useState(null);

  const handleQuizGenerated = (quiz) => {
    setCurrentQuiz(quiz);
    setCurrentScreen('quiz');
  };

  const handleQuizComplete = (results) => {
    setQuizResults(results);
    setCurrentScreen('results');
  };

  const handleRetakeQuiz = () => {
    setCurrentScreen('quiz');
  };

  const handleNewQuiz = () => {
    setCurrentQuiz(null);
    setQuizResults(null);
    setCurrentScreen('form');
  };

  const renderCurrentScreen = () => {
    switch (currentScreen) {
      case 'form':
        return <QuizForm onQuizGenerated={handleQuizGenerated} />;
      case 'quiz':
        return <QuizDisplay quiz={currentQuiz} onComplete={handleQuizComplete} />;
      case 'results':
        return (
          <QuizResults
            results={quizResults}
            onRetakeQuiz={handleRetakeQuiz}
            onNewQuiz={handleNewQuiz}
          />
        );
      default:
        return <QuizForm onQuizGenerated={handleQuizGenerated} />;
    }
  };

  return (
    <div className="App">
      <Navbar />
      <main className="app-main">
        <div className="container">
          {renderCurrentScreen()}
        </div>
      </main>
      <footer className="app-footer">
        <p>&copy; 2025 AI Quiz Generation App. Built by Mogili Deepak</p>
      </footer>
    </div>
  );
}

export default App;
