import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LearningPathVisualizer = () => {
  const [selectedPath, setSelectedPath] = useState('web-development');
  const navigate = useNavigate();

  const learningPaths = {
    'web-development': {
      title: 'Full-Stack Web Development',
      description: 'Master modern web development from frontend to backend',
      duration: '12-16 weeks',
      difficulty: 'Beginner to Advanced',
      salary: '$75,000 - $120,000',
      jobTitles: ['Frontend Developer', 'Backend Developer', 'Full-Stack Developer', 'Web Developer'],
      color: 'primary',
      icon: 'Code',
      steps: [
        {
          id: 1,
          title: 'HTML & CSS Fundamentals',
          description: 'Learn the building blocks of web development',
          duration: '2 weeks',
          skills: ['HTML5', 'CSS3', 'Responsive Design', 'Flexbox & Grid'],
          prerequisites: [],
          completed: false
        },
        {
          id: 2,
          title: 'JavaScript Essentials',
          description: 'Master JavaScript programming fundamentals',
          duration: '3 weeks',
          skills: ['ES6+', 'DOM Manipulation', 'Async Programming', 'APIs'],
          prerequisites: [1],
          completed: false
        },
        {
          id: 3,
          title: 'React Development',
          description: 'Build dynamic user interfaces with React',
          duration: '4 weeks',
          skills: ['React Hooks', 'State Management', 'Component Design', 'React Router'],
          prerequisites: [2],
          completed: false
        },
        {
          id: 4,
          title: 'Backend with Node.js',
          description: 'Create server-side applications and APIs',
          duration: '3 weeks',
          skills: ['Node.js', 'Express.js', 'RESTful APIs', 'Authentication'],
          prerequisites: [2],
          completed: false
        },
        {
          id: 5,
          title: 'Database & Deployment',
          description: 'Store data and deploy applications',
          duration: '2 weeks',
          skills: ['MongoDB', 'SQL', 'AWS/Heroku', 'CI/CD'],
          prerequisites: [4],
          completed: false
        },
        {
          id: 6,
          title: 'Capstone Project',
          description: 'Build a complete full-stack application',
          duration: '2 weeks',
          skills: ['Project Planning', 'Full-Stack Integration', 'Testing', 'Documentation'],
          prerequisites: [3, 5],
          completed: false
        }
      ]
    },
    'data-science': {
      title: 'Data Science & Machine Learning',
      description: 'Transform data into insights with ML and AI',
      duration: '16-20 weeks',
      difficulty: 'Intermediate to Advanced',
      salary: '$85,000 - $150,000',
      jobTitles: ['Data Scientist', 'ML Engineer', 'Data Analyst', 'AI Specialist'],
      color: 'success',
      icon: 'BarChart3',
      steps: [
        {
          id: 1,
          title: 'Python Programming',
          description: 'Master Python for data science',
          duration: '3 weeks',
          skills: ['Python Basics', 'NumPy', 'Pandas', 'Data Structures'],
          prerequisites: [],
          completed: false
        },
        {
          id: 2,
          title: 'Statistics & Mathematics',
          description: 'Build mathematical foundation for ML',
          duration: '4 weeks',
          skills: ['Statistics', 'Linear Algebra', 'Calculus', 'Probability'],
          prerequisites: [],
          completed: false
        },
        {
          id: 3,
          title: 'Data Analysis & Visualization',
          description: 'Explore and visualize data effectively',
          duration: '3 weeks',
          skills: ['Matplotlib', 'Seaborn', 'Plotly', 'EDA Techniques'],
          prerequisites: [1],
          completed: false
        },
        {
          id: 4,
          title: 'Machine Learning Fundamentals',
          description: 'Learn core ML algorithms and concepts',
          duration: '4 weeks',
          skills: ['Scikit-learn', 'Supervised Learning', 'Unsupervised Learning', 'Model Evaluation'],
          prerequisites: [1, 2],
          completed: false
        },
        {
          id: 5,
          title: 'Deep Learning & Neural Networks',
          description: 'Build advanced AI models',
          duration: '4 weeks',
          skills: ['TensorFlow', 'Keras', 'Neural Networks', 'CNN/RNN'],
          prerequisites: [4],
          completed: false
        },
        {
          id: 6,
          title: 'ML Engineering & Deployment',
          description: 'Deploy ML models to production',
          duration: '2 weeks',
          skills: ['MLOps', 'Docker', 'Cloud Deployment', 'Model Monitoring'],
          prerequisites: [5],
          completed: false
        }
      ]
    },
    'ux-design': {
      title: 'UX/UI Design',
      description: 'Create beautiful, user-centered digital experiences',
      duration: '10-12 weeks',
      difficulty: 'Beginner to Intermediate',
      salary: '$60,000 - $110,000',
      jobTitles: ['UX Designer', 'UI Designer', 'Product Designer', 'Design Lead'],
      color: 'accent',
      icon: 'Palette',
      steps: [
        {
          id: 1,
          title: 'Design Fundamentals',
          description: 'Learn core design principles and theory',
          duration: '2 weeks',
          skills: ['Design Principles', 'Color Theory', 'Typography', 'Layout'],
          prerequisites: [],
          completed: false
        },
        {
          id: 2,
          title: 'User Research Methods',
          description: 'Understand users through research',
          duration: '2 weeks',
          skills: ['User Interviews', 'Surveys', 'Personas', 'Journey Mapping'],
          prerequisites: [],
          completed: false
        },
        {
          id: 3,
          title: 'Wireframing & Prototyping',
          description: 'Create low and high-fidelity prototypes',
          duration: '2 weeks',
          skills: ['Wireframing', 'Prototyping', 'Information Architecture', 'User Flows'],
          prerequisites: [1],
          completed: false
        },
        {
          id: 4,
          title: 'UI Design & Design Systems',
          description: 'Design beautiful and consistent interfaces',
          duration: '3 weeks',
          skills: ['Figma', 'Adobe XD', 'Design Systems', 'Component Libraries'],
          prerequisites: [3],
          completed: false
        },
        {
          id: 5,
          title: 'Usability Testing',
          description: 'Test and validate your designs',
          duration: '1 week',
          skills: ['Usability Testing', 'A/B Testing', 'Analytics', 'Iteration'],
          prerequisites: [4],
          completed: false
        }
      ]
    }
  };

  const pathOptions = [
    { id: 'web-development', label: 'Web Development', icon: 'Code' },
    { id: 'data-science', label: 'Data Science', icon: 'BarChart3' },
    { id: 'ux-design', label: 'UX/UI Design', icon: 'Palette' }
  ];

  const currentPath = learningPaths[selectedPath];

  const getStepPosition = (stepId, prerequisites) => {
    if (prerequisites.length === 0) {
      return { x: 0, y: stepId * 120 };
    }
    
    const maxPrereqId = Math.max(...prerequisites);
    return { x: 200, y: maxPrereqId * 120 + 60 };
  };

  const handleStartPath = () => {
    navigate('/course-catalog-discovery-engine');
  };

  const handleExploreMore = () => {
    navigate('/course-catalog-discovery-engine');
  };

  return (
    <section className="py-16 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
            Interactive Learning Paths
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Visualize your learning journey with our interactive path explorer. See prerequisites, skills, and career outcomes.
          </p>
        </div>

        {/* Path Selector */}
        <div className="flex justify-center mb-12">
          <div className="bg-white rounded-xl p-2 shadow-sm border border-border">
            {pathOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => setSelectedPath(option.id)}
                className={`flex items-center space-x-3 px-6 py-3 rounded-lg transition-all duration-200 ${
                  selectedPath === option.id
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-text-secondary hover:text-primary hover:bg-surface'
                }`}
              >
                <Icon name={option.icon} size={20} />
                <span className="font-medium">{option.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Path Overview */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-flow">
              <div className="flex items-center space-x-3 mb-4">
                <div className={`w-12 h-12 bg-${currentPath.color}-100 rounded-xl flex items-center justify-center`}>
                  <Icon name={currentPath.icon} size={24} className={`text-${currentPath.color}-600`} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-text-primary">{currentPath.title}</h3>
                  <p className="text-text-secondary text-sm">{currentPath.description}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">Duration</span>
                  <span className="font-medium text-text-primary">{currentPath.duration}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">Difficulty</span>
                  <span className="font-medium text-text-primary">{currentPath.difficulty}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">Avg. Salary</span>
                  <span className="font-medium text-success-600">{currentPath.salary}</span>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="font-semibold text-text-primary mb-3">Career Opportunities</h4>
                <div className="space-y-2">
                  {currentPath.jobTitles.map((title) => (
                    <div key={title} className="flex items-center space-x-2">
                      <Icon name="Briefcase" size={16} className="text-text-muted" />
                      <span className="text-sm text-text-secondary">{title}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Button
                variant="primary"
                size="lg"
                onClick={handleStartPath}
                className="w-full mt-6 btn-flow"
                iconName="ArrowRight"
                iconPosition="right"
              >
                Start This Path
              </Button>
            </div>

            {/* Progress Stats */}
            <div className="bg-white rounded-2xl p-6 shadow-flow">
              <h4 className="font-semibold text-text-primary mb-4">Path Statistics</h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">Total Steps</span>
                  <span className="font-bold text-primary">{currentPath.steps.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">Avg. Completion</span>
                  <span className="font-bold text-success-600">87%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">Success Rate</span>
                  <span className="font-bold text-accent-600">94%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Path Visualization */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-8 shadow-flow">
              <h4 className="font-semibold text-text-primary mb-6">Learning Path Visualization</h4>
              
              <div className="relative overflow-x-auto">
                <div className="min-w-[600px] h-[600px] relative">
                  {/* Steps */}
                  {currentPath.steps.map((step, index) => (
                    <div
                      key={step.id}
                      className="absolute"
                      style={{
                        left: step.prerequisites.length === 0 ? '0px' : '300px',
                        top: `${index * 90}px`
                      }}
                    >
                      <div className={`bg-white border-2 rounded-xl p-4 w-72 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer ${
                        step.completed ? 'border-success-300 bg-success-50' : 'border-border hover:border-primary-200'
                      }`}>
                        <div className="flex items-start space-x-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                            step.completed 
                              ? 'bg-success-600 text-white' :'bg-surface text-text-muted'
                          }`}>
                            {step.completed ? <Icon name="Check" size={16} /> : step.id}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h5 className="font-semibold text-text-primary text-sm mb-1">
                              {step.title}
                            </h5>
                            <p className="text-xs text-text-secondary mb-2 line-clamp-2">
                              {step.description}
                            </p>
                            <div className="flex items-center space-x-3 text-xs text-text-muted">
                              <span className="flex items-center space-x-1">
                                <Icon name="Clock" size={12} />
                                <span>{step.duration}</span>
                              </span>
                              <span className="flex items-center space-x-1">
                                <Icon name="Code" size={12} />
                                <span>{step.skills.length} skills</span>
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Connection Lines */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none">
                    {currentPath.steps.map((step) => 
                      step.prerequisites.map((prereqId) => {
                        const prereqStep = currentPath.steps.find(s => s.id === prereqId);
                        const prereqIndex = currentPath.steps.indexOf(prereqStep);
                        const currentIndex = currentPath.steps.indexOf(step);
                        
                        const startX = prereqStep.prerequisites.length === 0 ? 288 : 588;
                        const startY = prereqIndex * 90 + 40;
                        const endX = step.prerequisites.length === 0 ? 12 : 312;
                        const endY = currentIndex * 90 + 40;

                        return (
                          <line
                            key={`${prereqId}-${step.id}`}
                            x1={startX}
                            y1={startY}
                            x2={endX}
                            y2={endY}
                            stroke="#E2E8F0"
                            strokeWidth="2"
                            strokeDasharray="4,4"
                          />
                        );
                      })
                    )}
                  </svg>
                </div>
              </div>

              {/* Legend */}
              <div className="mt-6 pt-6 border-t border-border">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-surface border border-border rounded"></div>
                      <span className="text-sm text-text-secondary">Not Started</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-success-50 border border-success-300 rounded"></div>
                      <span className="text-sm text-text-secondary">Completed</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-0.5 bg-border"></div>
                      <span className="text-sm text-text-secondary">Prerequisites</span>
                    </div>
                  </div>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleExploreMore}
                    className="btn-flow"
                  >
                    Explore All Paths
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LearningPathVisualizer;