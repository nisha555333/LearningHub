import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const InteractiveQuiz = ({ 
  quizData, 
  onQuizComplete, 
  onClose, 
  isVisible 
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [timeLeft, setTimeLeft] = useState(null);
  const [quizStarted, setQuizStarted] = useState(false);

  // Mock quiz data
  const mockQuizData = {
    id: 1,
    title: "Compound Components Quiz",
    description: "Test your understanding of compound components in React",
    timeLimit: 300, // 5 minutes
    passingScore: 70,
    questions: [
      {
        id: 1,
        type: "multiple-choice",
        question: "What is the main benefit of using compound components in React?",
        options: [
          "Better performance optimization",
          "Flexible API design with implicit state sharing",
          "Smaller bundle size",
          "Easier testing"
        ],
        correctAnswer: 1,
        explanation: "Compound components allow for flexible API design by sharing state implicitly between related components, making the interface more intuitive and composable."
      },
      {
        id: 2,
        type: "multiple-choice",
        question: "Which React feature is commonly used to implement compound components?",
        options: [
          "useState hook",
          "useEffect hook",
          "React Context",
          "useReducer hook"
        ],
        correctAnswer: 2,
        explanation: "React Context is commonly used to share state between compound components without prop drilling."
      },
      {
        id: 3,
        type: "true-false",
        question: "Compound components require all child components to be direct children of the parent component.",
        options: ["True", "False"],
        correctAnswer: 1,
        explanation: "False. Compound components can work with nested children through React Context, allowing for flexible composition."
      },
      {
        id: 4,
        type: "multiple-select",
        question: "Which of the following are examples of compound component patterns? (Select all that apply)",
        options: [
          "React Router\'s Route and Link components",
          "HTML\'s select and option elements",
          "A single component with many props",
          "Accordion with Header and Content components"
        ],
        correctAnswers: [0, 1, 3],
        explanation: "React Router, HTML form elements, and Accordion patterns all demonstrate compound component design where multiple components work together."
      }
    ]
  };

  const quiz = quizData || mockQuizData;
  const currentQuestion = quiz.questions[currentQuestionIndex];

  // Timer effect
  useEffect(() => {
    if (quizStarted && timeLeft > 0 && !showResults) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !showResults) {
      handleQuizSubmit();
    }
  }, [timeLeft, quizStarted, showResults]);

  const startQuiz = () => {
    setQuizStarted(true);
    setTimeLeft(quiz.timeLimit);
  };

  const handleAnswerSelect = (questionId, answerIndex) => {
    const question = quiz.questions.find(q => q.id === questionId);
    
    if (question.type === 'multiple-select') {
      const currentAnswers = selectedAnswers[questionId] || [];
      const newAnswers = currentAnswers.includes(answerIndex)
        ? currentAnswers.filter(a => a !== answerIndex)
        : [...currentAnswers, answerIndex];
      
      setSelectedAnswers(prev => ({
        ...prev,
        [questionId]: newAnswers
      }));
    } else {
      setSelectedAnswers(prev => ({
        ...prev,
        [questionId]: answerIndex
      }));
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      handleQuizSubmit();
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleQuizSubmit = () => {
    setShowResults(true);
    const results = calculateResults();
    onQuizComplete?.(results);
  };

  const calculateResults = () => {
    let correctAnswers = 0;
    
    quiz.questions.forEach(question => {
      const userAnswer = selectedAnswers[question.id];
      
      if (question.type === 'multiple-select') {
        const correct = question.correctAnswers;
        const user = userAnswer || [];
        if (correct.length === user.length && correct.every(a => user.includes(a))) {
          correctAnswers++;
        }
      } else {
        if (userAnswer === question.correctAnswer) {
          correctAnswers++;
        }
      }
    });

    const score = Math.round((correctAnswers / quiz.questions.length) * 100);
    const passed = score >= quiz.passingScore;

    return {
      score,
      correctAnswers,
      totalQuestions: quiz.questions.length,
      passed,
      timeSpent: quiz.timeLimit - (timeLeft || 0)
    };
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getAnswerStatus = (questionId, answerIndex) => {
    if (!showResults) return '';
    
    const question = quiz.questions.find(q => q.id === questionId);
    const userAnswer = selectedAnswers[questionId];
    
    if (question.type === 'multiple-select') {
      const isCorrect = question.correctAnswers.includes(answerIndex);
      const isSelected = (userAnswer || []).includes(answerIndex);
      
      if (isCorrect && isSelected) return 'correct-selected';
      if (isCorrect && !isSelected) return 'correct-missed';
      if (!isCorrect && isSelected) return 'incorrect-selected';
      return '';
    } else {
      const isCorrect = answerIndex === question.correctAnswer;
      const isSelected = userAnswer === answerIndex;
      
      if (isCorrect && isSelected) return 'correct-selected';
      if (isCorrect && !isSelected) return 'correct-missed';
      if (!isCorrect && isSelected) return 'incorrect-selected';
      return '';
    }
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-secondary/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-background rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {!quizStarted ? (
          // Quiz Introduction
          <div className="p-8 text-center">
            <div className="w-20 h-20 bg-primary-100 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
              <Icon name="HelpCircle" size={40} />
            </div>
            
            <h2 className="text-2xl font-bold text-text-primary mb-4">{quiz.title}</h2>
            <p className="text-text-secondary mb-6 max-w-md mx-auto">{quiz.description}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 max-w-md mx-auto">
              <div className="text-center p-4 bg-surface rounded-lg">
                <Icon name="Clock" size={24} className="text-primary mx-auto mb-2" />
                <p className="text-sm font-medium text-text-primary">{formatTime(quiz.timeLimit)}</p>
                <p className="text-xs text-text-muted">Time Limit</p>
              </div>
              
              <div className="text-center p-4 bg-surface rounded-lg">
                <Icon name="FileText" size={24} className="text-primary mx-auto mb-2" />
                <p className="text-sm font-medium text-text-primary">{quiz.questions.length}</p>
                <p className="text-xs text-text-muted">Questions</p>
              </div>
              
              <div className="text-center p-4 bg-surface rounded-lg">
                <Icon name="Target" size={24} className="text-primary mx-auto mb-2" />
                <p className="text-sm font-medium text-text-primary">{quiz.passingScore}%</p>
                <p className="text-xs text-text-muted">Pass Score</p>
              </div>
            </div>
            
            <div className="flex items-center justify-center space-x-4">
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button variant="primary" onClick={startQuiz} className="btn-flow">
                Start Quiz
              </Button>
            </div>
          </div>
        ) : showResults ? (
          // Quiz Results
          <div className="p-8 text-center">
            <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 ${
              calculateResults().passed 
                ? 'bg-success-100 text-success' :'bg-error-100 text-error'
            }`}>
              <Icon name={calculateResults().passed ? "CheckCircle" : "XCircle"} size={40} />
            </div>
            
            <h2 className="text-2xl font-bold text-text-primary mb-2">
              {calculateResults().passed ? "Congratulations!" : "Keep Learning!"}
            </h2>
            <p className="text-text-secondary mb-6">
              {calculateResults().passed 
                ? "You've successfully completed the quiz!" 
                : "Don't worry, you can retake the quiz after reviewing the material."}
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 max-w-2xl mx-auto">
              <div className="text-center p-4 bg-surface rounded-lg">
                <p className="text-2xl font-bold text-primary">{calculateResults().score}%</p>
                <p className="text-xs text-text-muted">Final Score</p>
              </div>
              
              <div className="text-center p-4 bg-surface rounded-lg">
                <p className="text-2xl font-bold text-text-primary">
                  {calculateResults().correctAnswers}/{calculateResults().totalQuestions}
                </p>
                <p className="text-xs text-text-muted">Correct</p>
              </div>
              
              <div className="text-center p-4 bg-surface rounded-lg">
                <p className="text-2xl font-bold text-text-primary">
                  {formatTime(calculateResults().timeSpent)}
                </p>
                <p className="text-xs text-text-muted">Time Spent</p>
              </div>
              
              <div className="text-center p-4 bg-surface rounded-lg">
                <p className={`text-2xl font-bold ${
                  calculateResults().passed ? 'text-success' : 'text-error'
                }`}>
                  {calculateResults().passed ? 'PASS' : 'FAIL'}
                </p>
                <p className="text-xs text-text-muted">Result</p>
              </div>
            </div>
            
            <div className="flex items-center justify-center space-x-4">
              <Button variant="outline" onClick={onClose}>
                Continue Learning
              </Button>
              {!calculateResults().passed && (
                <Button variant="primary" onClick={() => {
                  setQuizStarted(false);
                  setShowResults(false);
                  setCurrentQuestionIndex(0);
                  setSelectedAnswers({});
                  setTimeLeft(null);
                }}>
                  Retake Quiz
                </Button>
              )}
            </div>
          </div>
        ) : (
          // Quiz Questions
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border">
              <div className="flex items-center space-x-4">
                <h3 className="font-semibold text-text-primary">{quiz.title}</h3>
                <div className="flex items-center space-x-2 text-sm text-text-secondary">
                  <span>Question {currentQuestionIndex + 1} of {quiz.questions.length}</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className={`flex items-center space-x-2 px-3 py-1 rounded-full ${
                  timeLeft <= 60 ? 'bg-error-100 text-error' : 'bg-surface text-text-secondary'
                }`}>
                  <Icon name="Clock" size={16} />
                  <span className="font-mono font-medium">{formatTime(timeLeft)}</span>
                </div>
                
                <Button variant="ghost" size="sm" onClick={onClose}>
                  <Icon name="X" size={16} />
                </Button>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="px-6 py-3 border-b border-border">
              <div className="w-full bg-surface rounded-full h-2">
                <div 
                  className="bg-primary h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((currentQuestionIndex + 1) / quiz.questions.length) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Question Content */}
            <div className="flex-1 p-6 overflow-y-auto">
              <div className="max-w-3xl mx-auto">
                <h4 className="text-lg font-semibold text-text-primary mb-6">
                  {currentQuestion.question}
                </h4>
                
                <div className="space-y-3">
                  {currentQuestion.options.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => handleAnswerSelect(currentQuestion.id, index)}
                      disabled={showResults}
                      className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ${
                        currentQuestion.type === 'multiple-select'
                          ? (selectedAnswers[currentQuestion.id] || []).includes(index)
                            ? 'border-primary bg-primary-50' :'border-border bg-background hover:border-primary-300'
                          : selectedAnswers[currentQuestion.id] === index
                            ? 'border-primary bg-primary-50' :'border-border bg-background hover:border-primary-300'
                      } ${
                        showResults ? {
                          'correct-selected': 'border-success bg-success-50',
                          'correct-missed': 'border-success bg-success-50',
                          'incorrect-selected': 'border-error bg-error-50',
                        }[getAnswerStatus(currentQuestion.id, index)] || '' : ''
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          currentQuestion.type === 'multiple-select' ? 'rounded-md' : ''
                        } ${
                          currentQuestion.type === 'multiple-select'
                            ? (selectedAnswers[currentQuestion.id] || []).includes(index)
                              ? 'border-primary bg-primary' :'border-border'
                            : selectedAnswers[currentQuestion.id] === index
                              ? 'border-primary bg-primary' :'border-border'
                        }`}>
                          {((currentQuestion.type === 'multiple-select' && (selectedAnswers[currentQuestion.id] || []).includes(index)) ||
                            (currentQuestion.type !== 'multiple-select' && selectedAnswers[currentQuestion.id] === index)) && (
                            <Icon name="Check" size={12} className="text-white" />
                          )}
                        </div>
                        
                        <span className="text-text-primary">{option}</span>
                        
                        {showResults && getAnswerStatus(currentQuestion.id, index) && (
                          <Icon 
                            name={getAnswerStatus(currentQuestion.id, index).includes('correct') ? 'CheckCircle' : 'XCircle'} 
                            size={20} 
                            className={getAnswerStatus(currentQuestion.id, index).includes('correct') ? 'text-success' : 'text-error'}
                          />
                        )}
                      </div>
                    </button>
                  ))}
                </div>

                {showResults && currentQuestion.explanation && (
                  <div className="mt-6 p-4 bg-primary-50 rounded-lg border border-primary-200">
                    <div className="flex items-start space-x-3">
                      <Icon name="Lightbulb" size={20} className="text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <h5 className="font-medium text-primary mb-1">Explanation</h5>
                        <p className="text-sm text-text-secondary">{currentQuestion.explanation}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between p-6 border-t border-border">
              <Button
                variant="outline"
                onClick={handlePreviousQuestion}
                disabled={currentQuestionIndex === 0}
              >
                <Icon name="ChevronLeft" size={16} />
                Previous
              </Button>
              
              <div className="text-sm text-text-muted">
                {currentQuestion.type === 'multiple-select' && 'Select all that apply'}
              </div>
              
              <Button
                variant="primary"
                onClick={handleNextQuestion}
                disabled={!selectedAnswers[currentQuestion.id]}
                className="btn-flow"
              >
                {currentQuestionIndex === quiz.questions.length - 1 ? 'Submit Quiz' : 'Next'}
                <Icon name="ChevronRight" size={16} />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default InteractiveQuiz;