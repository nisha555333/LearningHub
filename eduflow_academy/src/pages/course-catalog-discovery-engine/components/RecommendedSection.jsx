import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const RecommendedSection = ({ recommendations, onCourseClick }) => {
  const formatDuration = (hours) => {
    if (hours < 1) return `${Math.round(hours * 60)} mins`;
    return `${hours} hours`;
  };

  return (
    <div className="bg-gradient-to-br from-primary-50 to-accent-50 rounded-2xl p-8 mb-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-text-primary mb-2 flex items-center space-x-3">
            <Icon name="Sparkles" size={28} className="text-primary" />
            <span>Recommended For You</span>
          </h2>
          <p className="text-text-secondary">
            Based on your browsing behavior and learning goals
          </p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          iconName="Settings"
          className="text-text-muted hover:text-primary"
        >
          Customize
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recommendations.map((course, index) => (
          <div
            key={course.id}
            className="bg-background rounded-xl p-6 shadow-sm hover:shadow-flow transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
            onClick={() => onCourseClick(course)}
          >
            {/* Recommendation Reason */}
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center">
                <Icon name={course.recommendationReason.icon} size={14} className="text-primary" />
              </div>
              <span className="text-xs text-primary font-medium">
                {course.recommendationReason.text}
              </span>
            </div>

            {/* Course Image */}
            <div className="relative mb-4 overflow-hidden rounded-lg">
              <Image
                src={course.thumbnail}
                alt={course.title}
                className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-2 right-2">
                <span className="px-2 py-1 bg-background/90 backdrop-blur-sm rounded-full text-xs font-medium">
                  {course.matchPercentage}% match
                </span>
              </div>
            </div>

            {/* Course Info */}
            <div className="space-y-3">
              <h3 className="font-semibold text-text-primary group-hover:text-primary transition-colors duration-200 line-clamp-2">
                {course.title}
              </h3>

              <div className="flex items-center space-x-2">
                <Image
                  src={course.instructor.avatar}
                  alt={course.instructor.name}
                  className="w-5 h-5 rounded-full"
                />
                <span className="text-sm text-text-secondary">{course.instructor.name}</span>
                <div className="flex items-center space-x-1">
                  <Icon name="Star" size={12} className="text-warning-500 fill-current" />
                  <span className="text-sm text-text-secondary">{course.rating}</span>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm text-text-muted">
                <div className="flex items-center space-x-1">
                  <Icon name="Clock" size={14} />
                  <span>{formatDuration(course.duration)}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="Users" size={14} />
                  <span>{course.enrolledCount.toLocaleString()}</span>
                </div>
              </div>

              {/* Skills Preview */}
              <div className="flex flex-wrap gap-1">
                {course.skills.slice(0, 2).map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-2 py-1 bg-primary-50 text-primary-700 text-xs rounded-full"
                  >
                    {skill}
                  </span>
                ))}
                {course.skills.length > 2 && (
                  <span className="px-2 py-1 bg-surface text-text-muted text-xs rounded-full">
                    +{course.skills.length - 2}
                  </span>
                )}
              </div>

              {/* Action Button */}
              <Button
                variant="primary"
                size="sm"
                fullWidth
                className="btn-flow mt-4"
                onClick={(e) => {
                  e.stopPropagation();
                  onCourseClick(course);
                }}
              >
                {course.price === 0 ? 'Start Free' : `Enroll - $${course.price}`}
              </Button>
            </div>

            {/* AI Insight */}
            {course.aiInsight && (
              <div className="mt-4 p-3 bg-accent-50 rounded-lg border-l-4 border-accent">
                <div className="flex items-start space-x-2">
                  <Icon name="Brain" size={16} className="text-accent mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-accent-700 mb-1">AI Insight</p>
                    <p className="text-xs text-accent-600">{course.aiInsight}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* View All Recommendations */}
      <div className="text-center mt-8">
        <Button
          variant="outline"
          size="md"
          iconName="ArrowRight"
          iconPosition="right"
          className="border-primary text-primary hover:bg-primary hover:text-white"
        >
          View All Recommendations
        </Button>
      </div>
    </div>
  );
};

export default RecommendedSection;