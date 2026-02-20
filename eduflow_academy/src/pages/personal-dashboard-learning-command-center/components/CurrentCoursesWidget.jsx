import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const CurrentCoursesWidget = ({ courses }) => {
  return (
    <div className="bg-background rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-text-primary">Current Courses</h2>
        <Button variant="ghost" size="sm" iconName="ArrowRight">
          View All
        </Button>
      </div>
      
      <div className="space-y-4">
        {courses.map((course) => (
          <div
            key={course.id}
            className="flex items-center space-x-4 p-4 rounded-lg bg-surface hover:bg-surface-secondary transition-colors duration-200 cursor-pointer group"
          >
            <div className="relative flex-shrink-0">
              <Image
                src={course.thumbnail}
                alt={course.title}
                className="w-16 h-16 rounded-lg object-cover"
              />
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                <Icon name="Play" size={12} className="text-white ml-0.5" />
              </div>
            </div>
            
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-text-primary truncate group-hover:text-primary transition-colors duration-200">
                {course.title}
              </h3>
              <p className="text-sm text-text-secondary mb-2">{course.instructor}</p>
              
              <div className="flex items-center space-x-4">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-text-secondary">Progress</span>
                    <span className="text-xs font-medium text-text-primary">{course.progress}%</span>
                  </div>
                  <div className="w-full bg-surface-secondary rounded-full h-2">
                    <div
                      className="bg-primary rounded-full h-2 transition-all duration-300"
                      style={{ width: `${course.progress}%` }}
                    ></div>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="text-xs text-text-secondary">Next lesson</p>
                  <p className="text-xs font-medium text-text-primary">{course.nextLesson}</p>
                </div>
              </div>
            </div>
            
            <div className="flex-shrink-0">
              <Icon name="ChevronRight" size={20} className="text-text-muted group-hover:text-primary transition-colors duration-200" />
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 pt-4 border-t border-border">
        <Button variant="primary" fullWidth iconName="Plus" iconPosition="left">
          Browse More Courses
        </Button>
      </div>
    </div>
  );
};

export default CurrentCoursesWidget;