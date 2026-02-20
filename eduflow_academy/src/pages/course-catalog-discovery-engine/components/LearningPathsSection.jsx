import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const LearningPathsSection = ({ learningPaths, onPathClick }) => {
  const [selectedPath, setSelectedPath] = useState(null);

  const getDifficultyColor = (level) => {
    switch (level) {
      case 'Beginner': return 'text-success-600 bg-success-50';
      case 'Intermediate': return 'text-warning-600 bg-warning-50';
      case 'Advanced': return 'text-error-600 bg-error-50';
      default: return 'text-primary-600 bg-primary-50';
    }
  };

  const getProgressColor = (progress) => {
    if (progress >= 80) return 'bg-success';
    if (progress >= 50) return 'bg-warning';
    return 'bg-primary';
  };

  return (
    <div className="mb-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-text-primary mb-2 flex items-center space-x-3">
            <Icon name="Route" size={28} className="text-primary" />
            <span>Featured Learning Paths</span>
          </h2>
          <p className="text-text-secondary">
            Structured journeys from beginner to expert with branching career focuses
          </p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          iconName="ArrowRight"
          iconPosition="right"
          className="text-primary hover:text-primary-600"
        >
          View All Paths
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
        {learningPaths.map((path) => (
          <div
            key={path.id}
            className="bg-background border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-flow transition-all duration-300 hover:-translate-y-1 group cursor-pointer"
            onClick={() => onPathClick(path)}
          >
            {/* Path Header */}
            <div className="relative">
              <div className={`h-32 bg-gradient-to-br ${path.gradient} p-6 text-white`}>
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-bold mb-2">{path.title}</h3>
                    <p className="text-white/90 text-sm">{path.subtitle}</p>
                  </div>
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                    <Icon name={path.icon} size={24} className="text-white" />
                  </div>
                </div>
              </div>
              
              {/* Path Stats */}
              <div className="absolute -bottom-4 left-6 right-6">
                <div className="bg-background rounded-xl p-4 shadow-flow border border-border">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <p className="text-2xl font-bold text-primary">{path.coursesCount}</p>
                      <p className="text-xs text-text-muted">Courses</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-primary">{path.totalHours}h</p>
                      <p className="text-xs text-text-muted">Total Time</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-primary">{path.studentsCount}k</p>
                      <p className="text-xs text-text-muted">Students</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Path Content */}
            <div className="pt-8 p-6">
              {/* Difficulty Level */}
              <div className="flex items-center justify-between mb-4">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(path.level)}`}>
                  {path.level} Level
                </span>
                <div className="flex items-center space-x-1">
                  <Icon name="Star" size={16} className="text-warning-500 fill-current" />
                  <span className="text-sm font-medium text-text-primary">{path.rating}</span>
                  <span className="text-sm text-text-muted">({path.reviewsCount})</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-text-secondary text-sm mb-6 line-clamp-3">
                {path.description}
              </p>

              {/* Learning Outcomes */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-text-primary mb-3">You'll Learn:</h4>
                <div className="space-y-2">
                  {path.outcomes.slice(0, 3).map((outcome, index) => (
                    <div key={index} className="flex items-start space-x-2">
                      <Icon name="Check" size={16} className="text-success mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-text-secondary">{outcome}</span>
                    </div>
                  ))}
                  {path.outcomes.length > 3 && (
                    <div className="flex items-center space-x-2">
                      <Icon name="Plus" size={16} className="text-text-muted" />
                      <span className="text-sm text-text-muted">
                        {path.outcomes.length - 3} more outcomes
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Career Branches */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-text-primary mb-3">Career Paths:</h4>
                <div className="flex flex-wrap gap-2">
                  {path.careerBranches.map((branch, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-accent-50 text-accent-700 text-xs rounded-full border border-accent-200"
                    >
                      {branch}
                    </span>
                  ))}
                </div>
              </div>

              {/* Progress Visualization */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-text-primary">Path Progress</span>
                  <span className="text-sm text-text-muted">{path.completionRate}% avg completion</span>
                </div>
                <div className="w-full bg-surface rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${getProgressColor(path.completionRate)} transition-all duration-500`}
                    style={{ width: `${path.completionRate}%` }}
                  ></div>
                </div>
              </div>

              {/* Prerequisites */}
              {path.prerequisites.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-text-primary mb-2">Prerequisites:</h4>
                  <div className="flex flex-wrap gap-1">
                    {path.prerequisites.map((prereq, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-surface text-text-secondary text-xs rounded"
                      >
                        {prereq}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex space-x-3">
                <Button
                  variant="primary"
                  size="sm"
                  fullWidth
                  className="btn-flow"
                  onClick={(e) => {
                    e.stopPropagation();
                    onPathClick(path);
                  }}
                >
                  Start Path
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="Eye"
                  className="flex-shrink-0"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedPath(path);
                  }}
                />
              </div>

              {/* Recent Completions */}
              {path.recentCompletions && (
                <div className="mt-4 pt-4 border-t border-border">
                  <div className="flex items-center space-x-2">
                    <div className="flex -space-x-2">
                      {path.recentCompletions.slice(0, 3).map((completion, index) => (
                        <Image
                          key={index}
                          src={completion.avatar}
                          alt={completion.name}
                          className="w-6 h-6 rounded-full border-2 border-background"
                        />
                      ))}
                    </div>
                    <span className="text-xs text-text-muted">
                      {path.recentCompletions.length} completed this week
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Path Preview Modal */}
      {selectedPath && (
        <div className="fixed inset-0 bg-secondary/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-background rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6 border-b border-border">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-text-primary">{selectedPath.title}</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="X"
                  onClick={() => setSelectedPath(null)}
                />
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {selectedPath.courses.map((course, index) => (
                  <div key={index} className="flex items-center space-x-4 p-4 bg-surface rounded-lg">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-semibold text-sm">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-text-primary">{course.title}</h4>
                      <p className="text-sm text-text-secondary">{course.duration} • {course.lessons} lessons</p>
                    </div>
                    <Icon name="ChevronRight" size={16} className="text-text-muted" />
                  </div>
                ))}
              </div>
              <div className="mt-6 flex space-x-3">
                <Button
                  variant="primary"
                  fullWidth
                  onClick={() => {
                    onPathClick(selectedPath);
                    setSelectedPath(null);
                  }}
                >
                  Start Learning Path
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => setSelectedPath(null)}
                >
                  Close
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LearningPathsSection;