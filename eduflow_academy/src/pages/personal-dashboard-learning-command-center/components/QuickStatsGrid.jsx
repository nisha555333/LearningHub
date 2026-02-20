import React from 'react';
import Icon from '../../../components/AppIcon';

const QuickStatsGrid = ({ stats }) => {
  const statItems = [
    {
      id: 'courses',
      title: 'Active Courses',
      value: stats.activeCourses,
      icon: 'BookOpen',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      change: '+2 this month',
      changeType: 'positive'
    },
    {
      id: 'completed',
      title: 'Completed',
      value: stats.completedCourses,
      icon: 'CheckCircle',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      change: '+3 this month',
      changeType: 'positive'
    },
    {
      id: 'certificates',
      title: 'Certificates',
      value: stats.certificates,
      icon: 'Award',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      change: '+1 this month',
      changeType: 'positive'
    },
    {
      id: 'hours',
      title: 'Learning Hours',
      value: `${stats.learningHours}h`,
      icon: 'Clock',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      change: '+12h this week',
      changeType: 'positive'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {statItems.map((item) => (
        <div
          key={item.id}
          className="bg-background rounded-lg border border-border p-6 hover:shadow-flow transition-all duration-200 hover-lift"
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 ${item.bgColor} rounded-lg flex items-center justify-center`}>
              <Icon name={item.icon} size={24} className={item.color} />
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-text-primary">{item.value}</p>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-medium text-text-secondary mb-2">{item.title}</h3>
            <div className="flex items-center">
              <Icon 
                name="TrendingUp" 
                size={14} 
                className={`mr-1 ${item.changeType === 'positive' ? 'text-green-500' : 'text-red-500'}`} 
              />
              <span className={`text-xs ${item.changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`}>
                {item.change}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default QuickStatsGrid;