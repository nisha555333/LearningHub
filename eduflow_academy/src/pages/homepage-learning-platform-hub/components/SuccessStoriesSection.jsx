import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const SuccessStoriesSection = () => {
  const [activeStory, setActiveStory] = useState(0);
  const navigate = useNavigate();

  const successStories = [
    {
      id: 1,
      name: 'Maria Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      beforeRole: 'Marketing Assistant',
      afterRole: 'Senior Data Scientist',
      company: 'Netflix',
      salaryIncrease: 85,
      timeframe: '8 months',
      course: 'Data Science & Machine Learning Mastery',
      story: `I was stuck in a marketing role with no growth prospects. EduFlow's data science program changed everything. The hands-on projects and mentorship helped me build a portfolio that landed me interviews at top tech companies. Now I'm working on recommendation algorithms at Netflix!`,
      beforeImage: 'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      afterImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      skills: ['Python', 'Machine Learning', 'SQL', 'TensorFlow'],
      achievements: [
        'Built 5 ML models in portfolio',
        'Completed Kaggle competition',
        'Mentored 12 junior learners',
        'Published research paper'
      ]
    },
    {
      id: 2,
      name: 'James Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      beforeRole: 'Restaurant Manager',
      afterRole: 'Full-Stack Developer',
      company: 'Shopify',
      salaryIncrease: 120,
      timeframe: '6 months',
      course: 'Full-Stack Web Development Bootcamp',
      story: `After 10 years in hospitality, I knew I needed a career change. EduFlow's bootcamp was intense but incredibly rewarding. The project-based learning approach helped me build real applications. I'm now developing e-commerce solutions at Shopify and loving every minute of it!`,
      beforeImage: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      afterImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      skills: ['React', 'Node.js', 'MongoDB', 'AWS'],
      achievements: [
        'Built 3 full-stack applications',
        'Contributed to open source',
        'Led development team of 4',
        'Launched 2 successful products'
      ]
    },
    {
      id: 3,
      name: 'Sarah Kim',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      beforeRole: 'Graphic Designer',
      afterRole: 'Senior UX Designer',
      company: 'Adobe',
      salaryIncrease: 65,
      timeframe: '4 months',
      course: 'UX/UI Design Professional Certificate',
      story: `I had design skills but lacked UX methodology. EduFlow's program taught me user research, prototyping, and design systems. The portfolio projects were crucial - they showed real problem-solving skills that got me noticed by Adobe's design team.`,
      beforeImage: 'https://images.unsplash.com/photo-1558655146-d09347e92766?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      afterImage: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      skills: ['Figma', 'User Research', 'Prototyping', 'Design Systems'],
      achievements: [
        'Redesigned 3 major products',
        'Led user research initiatives',
        'Mentored junior designers',
        'Won internal design award'
      ]
    }
  ];

  const handleStartLearning = () => {
    navigate('/course-catalog-discovery-engine');
  };

  const handleViewAllStories = () => {
    navigate('/community-campus-social-learning-hub');
  };

  const currentStory = successStories[activeStory];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
            Learning That Transforms Lives
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Real stories from learners who transformed their careers and achieved their dreams through EduFlow Academy
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Story Content */}
          <div className="space-y-8">
            {/* Story Navigation */}
            <div className="flex space-x-4 overflow-x-auto pb-2">
              {successStories.map((story, index) => (
                <button
                  key={story.id}
                  onClick={() => setActiveStory(index)}
                  className={`flex items-center space-x-3 p-4 rounded-xl border-2 transition-all duration-200 whitespace-nowrap ${
                    index === activeStory
                      ? 'border-primary bg-primary-50 shadow-sm'
                      : 'border-border hover:border-primary-200'
                  }`}
                >
                  <Image
                    src={story.avatar}
                    alt={story.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="text-left">
                    <p className="font-semibold text-text-primary">{story.name}</p>
                    <p className="text-sm text-text-secondary">{story.afterRole}</p>
                  </div>
                </button>
              ))}
            </div>

            {/* Active Story */}
            <div className="space-y-6">
              {/* Transformation Stats */}
              <div className="bg-gradient-flow rounded-2xl p-6 text-white">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold mb-1">+{currentStory.salaryIncrease}%</div>
                    <div className="text-white/80 text-sm">Salary Increase</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold mb-1">{currentStory.timeframe}</div>
                    <div className="text-white/80 text-sm">Transformation Time</div>
                  </div>
                </div>
              </div>

              {/* Before & After */}
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="bg-surface rounded-lg p-4 mb-3">
                    <Icon name="ArrowLeft" size={24} className="text-text-muted mx-auto mb-2" />
                    <p className="font-medium text-text-primary">Before</p>
                    <p className="text-sm text-text-secondary">{currentStory.beforeRole}</p>
                  </div>
                </div>
                <div className="text-center">
                  <div className="bg-success-50 rounded-lg p-4 mb-3">
                    <Icon name="ArrowRight" size={24} className="text-success-600 mx-auto mb-2" />
                    <p className="font-medium text-success-600">After</p>
                    <p className="text-sm text-success-700">{currentStory.afterRole} at {currentStory.company}</p>
                  </div>
                </div>
              </div>

              {/* Story Quote */}
              <blockquote className="bg-surface rounded-xl p-6 border-l-4 border-primary">
                <p className="text-text-primary italic mb-4">"{currentStory.story}"</p>
                <div className="flex items-center space-x-3">
                  <Image
                    src={currentStory.avatar}
                    alt={currentStory.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-text-primary">{currentStory.name}</p>
                    <p className="text-sm text-text-secondary">{currentStory.afterRole} at {currentStory.company}</p>
                  </div>
                </div>
              </blockquote>

              {/* Skills Gained */}
              <div>
                <h4 className="font-semibold text-text-primary mb-3">Skills Mastered</h4>
                <div className="flex flex-wrap gap-2">
                  {currentStory.skills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-primary-50 text-primary px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Achievements */}
              <div>
                <h4 className="font-semibold text-text-primary mb-3">Key Achievements</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentStory.achievements.map((achievement, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <Icon name="CheckCircle" size={16} className="text-success-600 flex-shrink-0" />
                      <span className="text-sm text-text-secondary">{achievement}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Visual Timeline */}
          <div className="space-y-8">
            <div className="relative">
              {/* Before Image */}
              <div className="relative mb-8">
                <div className="absolute -top-3 -left-3 bg-text-muted text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold z-10">
                  1
                </div>
                <div className="bg-surface rounded-xl p-6">
                  <Image
                    src={currentStory.beforeImage}
                    alt="Before transformation"
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                  <h4 className="font-semibold text-text-primary mb-2">Starting Point</h4>
                  <p className="text-text-secondary text-sm">
                    Working as {currentStory.beforeRole}, looking for career growth and new opportunities
                  </p>
                </div>
              </div>

              {/* Learning Journey */}
              <div className="relative mb-8">
                <div className="absolute -top-3 -left-3 bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold z-10">
                  2
                </div>
                <div className="bg-primary-50 rounded-xl p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <Icon name="BookOpen" size={24} className="text-primary" />
                    <h4 className="font-semibold text-primary">Learning Journey</h4>
                  </div>
                  <p className="text-primary-700 text-sm mb-3">
                    Enrolled in {currentStory.course}
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Icon name="Clock" size={16} className="text-primary" />
                      <span className="text-sm text-primary-700">Duration: {currentStory.timeframe}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Icon name="Target" size={16} className="text-primary" />
                      <span className="text-sm text-primary-700">Hands-on projects & mentorship</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* After Image */}
              <div className="relative">
                <div className="absolute -top-3 -left-3 bg-success-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold z-10">
                  3
                </div>
                <div className="bg-success-50 rounded-xl p-6">
                  <Image
                    src={currentStory.afterImage}
                    alt="After transformation"
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                  <h4 className="font-semibold text-success-700 mb-2">Success Achieved</h4>
                  <p className="text-success-600 text-sm">
                    Now working as {currentStory.afterRole} at {currentStory.company} with {currentStory.salaryIncrease}% salary increase
                  </p>
                </div>
              </div>

              {/* Connecting Line */}
              <div className="absolute left-1 top-8 bottom-8 w-0.5 bg-border -z-10"></div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16 space-y-6">
          <h3 className="text-2xl font-bold text-text-primary">
            Ready to Write Your Success Story?
          </h3>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Join thousands of learners who have transformed their careers with EduFlow Academy. Your journey starts today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="primary"
              size="lg"
              onClick={handleStartLearning}
              className="btn-flow shadow-flow hover:shadow-flow-lg"
              iconName="ArrowRight"
              iconPosition="right"
            >
              Start Your Transformation
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={handleViewAllStories}
              className="btn-flow"
            >
              View All Success Stories
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SuccessStoriesSection;