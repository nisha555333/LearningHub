import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CourseCard = ({ course, onCompare, isComparing, onPreview }) => {
  const [isHovered, setIsHovered] = useState(false);

  const formatDuration = (hours) => {
    if (hours < 1) return `${Math.round(hours * 60)} mins`;
    return `${hours} hours`;
  };

  const formatPrice = (price) => {
    if (price === 0) return 'Free';
    return `$${price}`;
  };

  return (
    <div 
      className="bg-background border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-flow transition-all duration-300 hover:-translate-y-1 group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Course Image */}
      <div className="relative overflow-hidden">
        <Image
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Overlay on Hover */}
        {isHovered && (
          <div className="absolute inset-0 bg-secondary/80 backdrop-blur-sm flex items-center justify-center transition-all duration-300">
            <div className="flex space-x-3">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => onPreview(course)}
                iconName="Play"
                className="bg-white/20 hover:bg-white/30 text-white border-white/30"
              >
                Preview
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => onCompare(course)}
                iconName={isComparing ? "Check" : "GitCompare"}
                className="bg-white/20 hover:bg-white/30 text-white border-white/30"
              >
                {isComparing ? 'Added' : 'Compare'}
              </Button>
            </div>
          </div>
        )}

        {/* Course Level Badge */}
        <div className="absolute top-3 left-3">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            course.level === 'Beginner' ? 'bg-success-100 text-success-700' :
            course.level === 'Intermediate' ? 'bg-warning-100 text-warning-700' :
            course.level === 'Advanced'? 'bg-error-100 text-error-700' : 'bg-primary-100 text-primary-700'
          }`}>
            {course.level}
          </span>
        </div>

        {/* Price Badge */}
        <div className="absolute top-3 right-3">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            course.price === 0 ? 'bg-success-100 text-success-700' : 'bg-background text-text-primary'
          }`}>
            {formatPrice(course.price)}
          </span>
        </div>

        {/* Duration */}
        <div className="absolute bottom-3 right-3">
          <div className="bg-secondary/80 backdrop-blur-sm px-2 py-1 rounded-full">
            <span className="text-xs text-white font-medium">
              {formatDuration(course.duration)}
            </span>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="p-6">
        {/* Course Title */}
        <h3 className="text-lg font-semibold text-text-primary mb-2 line-clamp-2 group-hover:text-primary transition-colors duration-200">
          {course.title}
        </h3>

        {/* Instructor */}
        <div className="flex items-center space-x-2 mb-3">
          <Image
            src={course.instructor.avatar}
            alt={course.instructor.name}
            className="w-6 h-6 rounded-full"
          />
          <span className="text-sm text-text-secondary">{course.instructor.name}</span>
          <div className="flex items-center space-x-1">
            <Icon name="Star" size={14} className="text-warning-500 fill-current" />
            <span className="text-sm text-text-secondary">{course.instructor.rating}</span>
          </div>
        </div>

        {/* Course Description */}
        <p className="text-sm text-text-secondary mb-4 line-clamp-2">
          {course.description}
        </p>

        {/* Course Stats */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4 text-xs text-text-muted">
            <div className="flex items-center space-x-1">
              <Icon name="Users" size={14} />
              <span>{course.enrolledCount.toLocaleString()}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Clock" size={14} />
              <span>{course.lessonsCount} lessons</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Award" size={14} />
              <span>{course.certificateAvailable ? 'Certificate' : 'No Cert'}</span>
            </div>
          </div>
        </div>

        {/* Skills Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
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
              +{course.skills.length - 3} more
            </span>
          )}
        </div>

        {/* Rating and Reviews */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Icon
                  key={i}
                  name="Star"
                  size={14}
                  className={`${
                    i < Math.floor(course.rating) 
                      ? 'text-warning-500 fill-current' :'text-border'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm font-medium text-text-primary">{course.rating}</span>
            <span className="text-sm text-text-muted">({course.reviewsCount})</span>
          </div>
          
          {course.isPopular && (
            <div className="flex items-center space-x-1">
              <Icon name="TrendingUp" size={14} className="text-accent" />
              <span className="text-xs text-accent font-medium">Popular</span>
            </div>
          )}
        </div>

        {/* Prerequisites */}
        {course.prerequisites.length > 0 && (
          <div className="mb-4">
            <h4 className="text-xs font-medium text-text-secondary mb-2">Prerequisites:</h4>
            <div className="flex flex-wrap gap-1">
              {course.prerequisites.map((prereq, index) => (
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
        <div className="flex space-x-2">
          <Button
            variant="primary"
            size="sm"
            fullWidth
            className="btn-flow"
            onClick={() => window.open(`/course/${course.id}`, '_blank')}
          >
            {course.price === 0 ? 'Enroll Free' : 'Enroll Now'}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            iconName="Bookmark"
            className="flex-shrink-0"
            onClick={() => console.log('Bookmark course:', course.id)}
          />
        </div>

        {/* Recent Activity */}
        {course.recentActivity && (
          <div className="mt-3 pt-3 border-t border-border">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-success rounded-full"></div>
              <span className="text-xs text-text-muted">{course.recentActivity}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseCard;