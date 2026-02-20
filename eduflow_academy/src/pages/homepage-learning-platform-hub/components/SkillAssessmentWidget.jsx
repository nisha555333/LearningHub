import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SkillAssessmentWidget = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const navigate = useNavigate();

  const questions = [
    {
      id: 1,
      question: "What\'s your primary learning goal?",
      options: [
        { id: 'career-change', label: 'Career Change', icon: 'ArrowRight' },
        { id: 'skill-upgrade', label: 'Skill Upgrade', icon: 'TrendingUp' },
        { id: 'personal-growth', label: 'Personal Growth', icon: 'Heart' },
        { id: 'certification', label: 'Get Certified', icon: 'Award' }
      ]
    },
    {
      id: 2,
      question: "How much time can you dedicate weekly?",
      options: [
        { id: '1-3-hours', label: '1-3 hours', icon: 'Clock' },
        { id: '4-7-hours', label: '4-7 hours', icon: 'Clock' },
        { id: '8-15-hours', label: '8-15 hours', icon: 'Clock' },
        { id: '15-plus-hours', label: '15+ hours', icon: 'Clock' }
      ]
    },
    {
      id: 3,
      question: "What\'s your preferred learning style?",
      options: [
        { id: 'visual', label: 'Visual (Videos, Diagrams)', icon: 'Eye' },
        { id: 'hands-on', label: 'Hands-on (Projects)', icon: 'Wrench' },
        { id: 'reading', label: 'Reading (Articles, Books)', icon: 'BookOpen' },
        { id: 'interactive', label: 'Interactive (Quizzes, Games)', icon: 'Gamepad2' }
      ]
    }
  ];

  const handleAnswerSelect = (questionId, answerId) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answerId
    }));
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setShowResults(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const getRecommendation = () => {
    const goal = answers[1];
    const time = answers[2];
    const style = answers[3];

    if (goal === 'career-change') {
      return {
        title: "Full-Stack Development Bootcamp",
        description: "Perfect for career changers looking to enter tech",
        duration: "12 weeks",
        level: "Beginner to Advanced",
        path: "/course-catalog-discovery-engine"
      };
    } else if (goal === 'skill-upgrade') {
      return {
        title: "Advanced Data Analytics",
        description: "Enhance your current role with data skills",
        duration: "8 weeks",
        level: "Intermediate",
        path: "/course-catalog-discovery-engine"
      };
    } else {
      return {
        title: "Personal Development Mastery",
        description: "Build confidence and leadership skills",
        duration: "6 weeks",
        level: "All Levels",
        path: "/course-catalog-discovery-engine"
      };
    }
  };

  const resetAssessment = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
  };

  if (showResults) {
    const recommendation = getRecommendation();
    
    return (
      <div className="bg-white rounded-2xl shadow-flow p-8 max-w-2xl mx-auto">
        <div className="text-center space-y-6">
          <div className="w-16 h-16 bg-success-100 rounded-full flex items-center justify-center mx-auto">
            <Icon name="CheckCircle" size={32} className="text-success-600" />
          </div>
          
          <div>
            <h3 className="text-2xl font-bold text-text-primary mb-2">
              Perfect Match Found!
            </h3>
            <p className="text-text-secondary">
              Based on your answers, we recommend:
            </p>
          </div>

          <div className="bg-primary-50 rounded-xl p-6 text-left">
            <h4 className="text-xl font-semibold text-primary mb-2">
              {recommendation.title}
            </h4>
            <p className="text-text-secondary mb-4">
              {recommendation.description}
            </p>
            
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <Icon name="Clock" size={16} className="text-primary" />
                <span>{recommendation.duration}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="BarChart" size={16} className="text-primary" />
                <span>{recommendation.level}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              variant="primary"
              size="lg"
              onClick={() => navigate(recommendation.path)}
              className="btn-flow"
              iconName="ArrowRight"
              iconPosition="right"
            >
              Start This Course
            </Button>
            
            <Button
              variant="ghost"
              size="lg"
              onClick={resetAssessment}
              className="text-text-secondary"
            >
              Retake Assessment
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="bg-white rounded-2xl shadow-flow p-8 max-w-2xl mx-auto">
      <div className="space-y-6">
        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-text-secondary">Question {currentQuestion + 1} of {questions.length}</span>
            <span className="text-primary font-medium">{Math.round(progress)}%</span>
          </div>
          <div className="progress-flow h-2">
            <div 
              className="progress-flow-bar h-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Question */}
        <div className="text-center space-y-6">
          <h3 className="text-2xl font-bold text-text-primary">
            {currentQ.question}
          </h3>

          {/* Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {currentQ.options.map((option) => (
              <button
                key={option.id}
                onClick={() => handleAnswerSelect(currentQ.id, option.id)}
                className={`p-4 rounded-xl border-2 transition-all duration-200 text-left hover:shadow-md ${
                  answers[currentQ.id] === option.id
                    ? 'border-primary bg-primary-50 shadow-md'
                    : 'border-border hover:border-primary-200'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    answers[currentQ.id] === option.id
                      ? 'bg-primary text-white' :'bg-surface text-text-muted'
                  }`}>
                    <Icon name={option.icon} size={20} />
                  </div>
                  <span className="font-medium text-text-primary">
                    {option.label}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between pt-4">
          <Button
            variant="ghost"
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            iconName="ChevronLeft"
            iconPosition="left"
          >
            Previous
          </Button>

          <Button
            variant="primary"
            onClick={handleNext}
            disabled={!answers[currentQ.id]}
            iconName={currentQuestion === questions.length - 1 ? "CheckCircle" : "ChevronRight"}
            iconPosition="right"
            className="btn-flow"
          >
            {currentQuestion === questions.length - 1 ? "Get Results" : "Next"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SkillAssessmentWidget;