import React from 'react';
import Icon from '../../../components/AppIcon';

const CommunityNavigation = ({ activeTab, onTabChange }) => {
  const navigationTabs = [
    {
      id: 'feed',
      name: 'Community Feed',
      icon: 'Home',
      description: 'Latest discussions and updates',
      count: null
    },
    {
      id: 'discussions',
      name: 'Discussions',
      icon: 'MessageSquare',
      description: 'Topic-based conversations',
      count: 234
    },
    {
      id: 'study-groups',
      name: 'Study Groups',
      icon: 'Users',
      description: 'Collaborative learning groups',
      count: 45
    },
    {
      id: 'mentorship',
      name: 'Mentorship',
      icon: 'UserCheck',
      description: 'Peer mentoring connections',
      count: 12
    },
    {
      id: 'projects',
      name: 'Projects',
      icon: 'FolderOpen',
      description: 'Collaborative workspaces',
      count: 67
    },
    {
      id: 'events',
      name: 'Events',
      icon: 'Calendar',
      description: 'Live sessions and meetups',
      count: 8
    },
    {
      id: 'resources',
      name: 'Resources',
      icon: 'BookOpen',
      description: 'Shared learning materials',
      count: 156
    }
  ];

  return (
    <div className="bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex space-x-1 overflow-x-auto scrollbar-hide py-2">
          {navigationTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`
                flex items-center space-x-2 px-4 py-3 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-200
                ${activeTab === tab.id
                  ? 'bg-primary-50 text-primary border border-primary-200 shadow-sm'
                  : 'text-text-secondary hover:text-primary hover:bg-surface'
                }
              `}
            >
              <Icon 
                name={tab.icon} 
                size={18} 
                className={activeTab === tab.id ? 'text-primary' : 'text-text-muted'}
              />
              <span>{tab.name}</span>
              {tab.count && (
                <span className={`
                  px-2 py-0.5 rounded-full text-xs font-medium
                  ${activeTab === tab.id
                    ? 'bg-primary text-white' :'bg-surface text-text-muted'
                  }
                `}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default CommunityNavigation;