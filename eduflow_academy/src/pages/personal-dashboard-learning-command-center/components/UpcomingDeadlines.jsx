import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const UpcomingDeadlines = ({ deadlines }) => {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'text-red-600 bg-red-50';
      case 'medium':
        return 'text-orange-600 bg-orange-50';
      case 'low':
        return 'text-green-600 bg-green-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const getTimeUntilDeadline = (deadline) => {
    const now = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Due today';
    if (diffDays === 1) return 'Due tomorrow';
    if (diffDays < 7) return `${diffDays} days left`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks left`;
    return `${Math.ceil(diffDays / 30)} months left`;
  };

  return (
    <div className="bg-background rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center">
            <Icon name="Clock" size={20} className="text-orange-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-text-primary">Upcoming Deadlines</h2>
            <p className="text-sm text-text-secondary">Stay on track with your goals</p>
          </div>
        </div>
        
        <Button variant="ghost" size="sm" iconName="Calendar">
          View Calendar
        </Button>
      </div>
      
      <div className="space-y-4">
        {deadlines.map((deadline) => (
          <div
            key={deadline.id}
            className="flex items-center space-x-4 p-4 rounded-lg bg-surface hover:bg-surface-secondary transition-colors duration-200 group"
          >
            <div className={`w-3 h-3 rounded-full ${getPriorityColor(deadline.priority).split(' ')[1]}`}></div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-semibold text-text-primary truncate">{deadline.title}</h3>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(deadline.priority)}`}>
                  {deadline.priority}
                </span>
              </div>
              
              <p className="text-sm text-text-secondary mb-2">{deadline.course}</p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-1">
                    <Icon name="Calendar" size={14} className="text-text-muted" />
                    <span className="text-xs text-text-secondary">
                      {new Date(deadline.dueDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Clock" size={14} className="text-text-muted" />
                    <span className="text-xs text-text-secondary">
                      {getTimeUntilDeadline(deadline.dueDate)}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <div className="w-16 bg-surface-secondary rounded-full h-2">
                    <div
                      className="bg-primary rounded-full h-2 transition-all duration-300"
                      style={{ width: `${deadline.progress}%` }}
                    ></div>
                  </div>
                  <span className="text-xs font-medium text-text-primary">{deadline.progress}%</span>
                </div>
              </div>
            </div>
            
            <Button
              variant="ghost"
              size="sm"
              iconName="ArrowRight"
              className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            />
          </div>
        ))}
      </div>
      
      {deadlines.length === 0 && (
        <div className="text-center py-8">
          <Icon name="CheckCircle" size={48} className="text-green-500 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-text-primary mb-2">All caught up!</h3>
          <p className="text-text-secondary">No upcoming deadlines. Great job staying on track!</p>
        </div>
      )}
      
      <div className="mt-6 pt-4 border-t border-border">
        <Button variant="outline" fullWidth iconName="Plus" iconPosition="left">
          Add New Goal
        </Button>
      </div>
    </div>
  );
};

export default UpcomingDeadlines;