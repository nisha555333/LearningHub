import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ComparisonTool = ({ courses, onRemoveCourse, onClearAll, isVisible, onToggle }) => {
  if (!isVisible || courses.length === 0) return null;

  const formatDuration = (hours) => {
    if (hours < 1) return `${Math.round(hours * 60)} mins`;
    return `${hours} hours`;
  };

  const formatPrice = (price) => {
    if (price === 0) return 'Free';
    return `$${price}`;
  };

  const comparisonFeatures = [
    { key: 'price', label: 'Price', icon: 'DollarSign' },
    { key: 'duration', label: 'Duration', icon: 'Clock' },
    { key: 'level', label: 'Level', icon: 'TrendingUp' },
    { key: 'rating', label: 'Rating', icon: 'Star' },
    { key: 'enrolledCount', label: 'Students', icon: 'Users' },
    { key: 'lessonsCount', label: 'Lessons', icon: 'BookOpen' },
    { key: 'certificateAvailable', label: 'Certificate', icon: 'Award' },
    { key: 'instructor', label: 'Instructor', icon: 'User' }
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border shadow-flow-lg z-40 transform transition-transform duration-300">
      <div className="max-w-7xl mx-auto p-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Icon name="GitCompare" size={20} className="text-primary" />
            <h3 className="text-lg font-semibold text-text-primary">
              Compare Courses ({courses.length}/3)
            </h3>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearAll}
              className="text-text-muted hover:text-error"
            >
              Clear All
            </Button>
            <Button
              variant="ghost"
              size="sm"
              iconName="ChevronDown"
              onClick={onToggle}
              className="text-text-muted hover:text-primary"
            />
          </div>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto">
          <div className="min-w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {courses.map((course) => (
                <div
                  key={course.id}
                  className="bg-surface rounded-xl p-4 border border-border relative"
                >
                  {/* Remove Button */}
                  <button
                    onClick={() => onRemoveCourse(course.id)}
                    className="absolute top-2 right-2 p-1 rounded-full bg-background hover:bg-error-50 text-text-muted hover:text-error transition-colors duration-200"
                  >
                    <Icon name="X" size={16} />
                  </button>

                  {/* Course Header */}
                  <div className="mb-4">
                    <Image
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-full h-24 object-cover rounded-lg mb-3"
                    />
                    <h4 className="font-semibold text-text-primary text-sm line-clamp-2 mb-2">
                      {course.title}
                    </h4>
                  </div>

                  {/* Comparison Features */}
                  <div className="space-y-3">
                    {comparisonFeatures.map((feature) => (
                      <div key={feature.key} className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Icon name={feature.icon} size={14} className="text-text-muted" />
                          <span className="text-xs text-text-secondary">{feature.label}</span>
                        </div>
                        <div className="text-xs font-medium text-text-primary">
                          {feature.key === 'price' && formatPrice(course[feature.key])}
                          {feature.key === 'duration' && formatDuration(course[feature.key])}
                          {feature.key === 'rating' && (
                            <div className="flex items-center space-x-1">
                              <Icon name="Star" size={12} className="text-warning-500 fill-current" />
                              <span>{course[feature.key]}</span>
                            </div>
                          )}
                          {feature.key === 'enrolledCount' && course[feature.key].toLocaleString()}
                          {feature.key === 'lessonsCount' && course[feature.key]}
                          {feature.key === 'certificateAvailable' && (
                            <span className={course[feature.key] ? 'text-success' : 'text-text-muted'}>
                              {course[feature.key] ? 'Yes' : 'No'}
                            </span>
                          )}
                          {feature.key === 'instructor' && (
                            <div className="flex items-center space-x-1">
                              <Image
                                src={course.instructor.avatar}
                                alt={course.instructor.name}
                                className="w-4 h-4 rounded-full"
                              />
                              <span className="truncate max-w-20">{course.instructor.name}</span>
                            </div>
                          )}
                          {!['price', 'duration', 'rating', 'enrolledCount', 'lessonsCount', 'certificateAvailable', 'instructor'].includes(feature.key) && 
                            course[feature.key]
                          }
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Skills Comparison */}
                  <div className="mt-4 pt-4 border-t border-border">
                    <h5 className="text-xs font-medium text-text-secondary mb-2">Skills Covered</h5>
                    <div className="flex flex-wrap gap-1">
                      {course.skills.slice(0, 3).map((skill, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-primary-50 text-primary-700 text-xs rounded-full"
                        >
                          {skill}
                        </span>
                      ))}
                      {course.skills.length > 3 && (
                        <span className="px-2 py-1 bg-surface text-text-muted text-xs rounded-full">
                          +{course.skills.length - 3}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="mt-4">
                    <Button
                      variant="primary"
                      size="sm"
                      fullWidth
                      className="btn-flow"
                      onClick={() => window.open(`/course/${course.id}`, '_blank')}
                    >
                      {course.price === 0 ? 'Enroll Free' : 'Enroll Now'}
                    </Button>
                  </div>
                </div>
              ))}

              {/* Add More Placeholder */}
              {courses.length < 3 && (
                <div className="bg-surface rounded-xl p-4 border-2 border-dashed border-border flex flex-col items-center justify-center min-h-[300px]">
                  <Icon name="Plus" size={32} className="text-text-muted mb-3" />
                  <p className="text-text-muted text-center text-sm">
                    Add up to {3 - courses.length} more course{3 - courses.length > 1 ? 's' : ''} to compare
                  </p>
                  <p className="text-text-muted text-center text-xs mt-1">
                    Click the compare button on any course card
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Detailed Comparison Button */}
        {courses.length >= 2 && (
          <div className="mt-4 text-center">
            <Button
              variant="outline"
              size="md"
              iconName="ExternalLink"
              iconPosition="right"
              className="border-primary text-primary hover:bg-primary hover:text-white"
              onClick={() => window.open('/compare-detailed', '_blank')}
            >
              View Detailed Comparison
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ComparisonTool;