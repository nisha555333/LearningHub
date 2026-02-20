import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CourseOutline = ({ 
  courseData, 
  currentLessonId, 
  onLessonSelect, 
  progress, 
  isVisible, 
  onToggleVisibility 
}) => {
  const [expandedSections, setExpandedSections] = useState(new Set([1]));

  // Mock course structure
  const mockCourseData = {
    title: "Advanced React Patterns",
    totalDuration: "4h 32m",
    totalLessons: 24,
    sections: [
      {
        id: 1,
        title: "Introduction to Advanced Patterns",
        duration: "45m",
        lessons: [
          {
            id: 1,
            title: "Course Overview and Prerequisites",
            duration: "8m 30s",
            type: "video",
            isCompleted: true,
            isLocked: false,
            hasQuiz: false
          },
          {
            id: 2,
            title: "Compound Components Deep Dive",
            duration: "15m 45s",
            type: "video",
            isCompleted: false,
            isLocked: false,
            hasQuiz: true,
            isCurrent: true
          },
          {
            id: 3,
            title: "Hands-on: Building a Modal System",
            duration: "20m 15s",
            type: "coding",
            isCompleted: false,
            isLocked: false,
            hasQuiz: false
          }
        ]
      },
      {
        id: 2,
        title: "Render Props and Higher-Order Components",
        duration: "1h 15m",
        lessons: [
          {
            id: 4,
            title: "Understanding Render Props",
            duration: "18m 20s",
            type: "video",
            isCompleted: false,
            isLocked: false,
            hasQuiz: true
          },
          {
            id: 5,
            title: "HOC Patterns and Best Practices",
            duration: "22m 10s",
            type: "video",
            isCompleted: false,
            isLocked: false,
            hasQuiz: false
          },
          {
            id: 6,
            title: "Project: Data Fetching Component",
            duration: "35m 00s",
            type: "project",
            isCompleted: false,
            isLocked: false,
            hasQuiz: false
          }
        ]
      },
      {
        id: 3,
        title: "Context API and State Management",
        duration: "1h 30m",
        lessons: [
          {
            id: 7,
            title: "Context API Fundamentals",
            duration: "16m 45s",
            type: "video",
            isCompleted: false,
            isLocked: true,
            hasQuiz: true
          },
          {
            id: 8,
            title: "Advanced Context Patterns",
            duration: "25m 30s",
            type: "video",
            isCompleted: false,
            isLocked: true,
            hasQuiz: false
          },
          {
            id: 9,
            title: "Building a Theme System",
            duration: "48m 15s",
            type: "coding",
            isCompleted: false,
            isLocked: true,
            hasQuiz: false
          }
        ]
      },
      {
        id: 4,
        title: "Performance Optimization",
        duration: "1h 22m",
        lessons: [
          {
            id: 10,
            title: "React.memo and useMemo",
            duration: "19m 30s",
            type: "video",
            isCompleted: false,
            isLocked: true,
            hasQuiz: true
          },
          {
            id: 11,
            title: "Code Splitting Strategies",
            duration: "28m 45s",
            type: "video",
            isCompleted: false,
            isLocked: true,
            hasQuiz: false
          },
          {
            id: 12,
            title: "Final Project: Optimized Dashboard",
            duration: "34m 00s",
            type: "project",
            isCompleted: false,
            isLocked: true,
            hasQuiz: false
          }
        ]
      }
    ]
  };

  const courseInfo = courseData || mockCourseData;

  const toggleSection = (sectionId) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(sectionId)) {
      newExpanded.delete(sectionId);
    } else {
      newExpanded.add(sectionId);
    }
    setExpandedSections(newExpanded);
  };

  const getCompletionPercentage = (section) => {
    const completedLessons = section.lessons.filter(lesson => lesson.isCompleted).length;
    return Math.round((completedLessons / section.lessons.length) * 100);
  };

  const getOverallProgress = () => {
    const allLessons = courseInfo.sections.flatMap(section => section.lessons);
    const completedLessons = allLessons.filter(lesson => lesson.isCompleted).length;
    return Math.round((completedLessons / allLessons.length) * 100);
  };

  const getLessonIcon = (lesson) => {
    if (lesson.isLocked) return "Lock";
    if (lesson.isCompleted) return "CheckCircle";
    if (lesson.isCurrent) return "Play";
    
    switch (lesson.type) {
      case 'video': return "Video";
      case 'coding': return "Code";
      case 'project': return "Folder";
      default: return "FileText";
    }
  };

  const getLessonIconColor = (lesson) => {
    if (lesson.isLocked) return "text-text-muted";
    if (lesson.isCompleted) return "text-success";
    if (lesson.isCurrent) return "text-primary";
    return "text-text-secondary";
  };

  if (!isVisible) return null;

  return (
    <div className="bg-background border border-border rounded-lg h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <Icon name="List" size={20} className="text-primary" />
          <h3 className="font-semibold text-text-primary">Course Outline</h3>
        </div>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggleVisibility}
          className="text-text-secondary hover:text-text-primary"
        >
          <Icon name="X" size={16} />
        </Button>
      </div>

      {/* Course Info */}
      <div className="p-4 border-b border-border">
        <h4 className="font-semibold text-text-primary mb-2">{courseInfo.title}</h4>
        <div className="flex items-center justify-between text-sm text-text-secondary mb-3">
          <span>{courseInfo.totalLessons} lessons</span>
          <span>{courseInfo.totalDuration}</span>
        </div>
        
        {/* Overall Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-text-secondary">Overall Progress</span>
            <span className="font-medium text-primary">{getOverallProgress()}%</span>
          </div>
          <div className="w-full bg-surface rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${getOverallProgress()}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Sections */}
      <div className="flex-1 overflow-y-auto">
        {courseInfo.sections.map((section, sectionIndex) => (
          <div key={section.id} className="border-b border-border last:border-b-0">
            {/* Section Header */}
            <button
              onClick={() => toggleSection(section.id)}
              className="w-full flex items-center justify-between p-4 text-left hover:bg-surface transition-colors duration-200"
            >
              <div className="flex-1">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center justify-center w-8 h-8 bg-primary-50 text-primary rounded-lg text-sm font-semibold">
                    {sectionIndex + 1}
                  </div>
                  <div>
                    <h5 className="font-medium text-text-primary">{section.title}</h5>
                    <p className="text-sm text-text-secondary">{section.duration} • {section.lessons.length} lessons</p>
                  </div>
                </div>
                
                {/* Section Progress */}
                <div className="mt-3 ml-11">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-text-muted">Progress</span>
                    <span className="text-primary font-medium">{getCompletionPercentage(section)}%</span>
                  </div>
                  <div className="w-full bg-surface rounded-full h-1">
                    <div 
                      className="bg-primary h-1 rounded-full transition-all duration-300"
                      style={{ width: `${getCompletionPercentage(section)}%` }}
                    ></div>
                  </div>
                </div>
              </div>
              
              <Icon 
                name={expandedSections.has(section.id) ? "ChevronUp" : "ChevronDown"} 
                size={20} 
                className="text-text-muted ml-4" 
              />
            </button>

            {/* Lessons */}
            {expandedSections.has(section.id) && (
              <div className="pb-2">
                {section.lessons.map((lesson, lessonIndex) => (
                  <button
                    key={lesson.id}
                    onClick={() => !lesson.isLocked && onLessonSelect(lesson.id)}
                    disabled={lesson.isLocked}
                    className={`w-full flex items-center space-x-3 px-4 py-3 ml-4 mr-4 rounded-lg text-left transition-all duration-200 ${
                      lesson.isCurrent
                        ? 'bg-primary-50 border border-primary-200'
                        : lesson.isLocked
                        ? 'opacity-50 cursor-not-allowed' :'hover:bg-surface'
                    }`}
                  >
                    <Icon 
                      name={getLessonIcon(lesson)} 
                      size={16} 
                      className={getLessonIconColor(lesson)}
                    />
                    
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium truncate ${
                        lesson.isCurrent ? 'text-primary' : 'text-text-primary'
                      }`}>
                        {lesson.title}
                      </p>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className="text-xs text-text-muted">{lesson.duration}</span>
                        {lesson.hasQuiz && (
                          <div className="flex items-center space-x-1">
                            <Icon name="HelpCircle" size={12} className="text-accent" />
                            <span className="text-xs text-accent">Quiz</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {lesson.isCompleted && (
                      <Icon name="Check" size={16} className="text-success" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Footer Actions */}
      <div className="p-4 border-t border-border space-y-2">
        <Button
          variant="outline"
          size="sm"
          className="w-full"
        >
          <Icon name="Download" size={16} />
          Download Resources
        </Button>
        
        <Button
          variant="ghost"
          size="sm"
          className="w-full text-text-secondary"
        >
          <Icon name="MessageSquare" size={16} />
          Course Discussion
        </Button>
      </div>
    </div>
  );
};

export default CourseOutline;