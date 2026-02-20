import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NotificationCenter = ({ notifications, onMarkAsRead, onMarkAllAsRead, onDeleteNotification }) => {
  const [filter, setFilter] = useState('all');
  
  const filterOptions = [
    { value: 'all', label: 'All', count: notifications.length },
    { value: 'unread', label: 'Unread', count: notifications.filter(n => !n.read).length },
    { value: 'course', label: 'Courses', count: notifications.filter(n => n.type === 'course').length },
    { value: 'achievement', label: 'Achievements', count: notifications.filter(n => n.type === 'achievement').length },
    { value: 'community', label: 'Community', count: notifications.filter(n => n.type === 'community').length }
  ];

  const filteredNotifications = notifications.filter(notification => {
    if (filter === 'all') return true;
    if (filter === 'unread') return !notification.read;
    return notification.type === filter;
  });

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'course':
        return 'BookOpen';
      case 'achievement':
        return 'Award';
      case 'community':
        return 'Users';
      case 'system':
        return 'Settings';
      case 'deadline':
        return 'Clock';
      default:
        return 'Bell';
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'course':
        return 'text-blue-600 bg-blue-50';
      case 'achievement':
        return 'text-purple-600 bg-purple-50';
      case 'community':
        return 'text-green-600 bg-green-50';
      case 'system':
        return 'text-gray-600 bg-gray-50';
      case 'deadline':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-orange-600 bg-orange-50';
    }
  };

  const getTimeAgo = (timestamp) => {
    const now = new Date();
    const notificationTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now - notificationTime) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  return (
    <div className="bg-background rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center relative">
            <Icon name="Bell" size={20} className="text-blue-600" />
            {notifications.filter(n => !n.read).length > 0 && (
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-xs font-bold text-white">
                  {notifications.filter(n => !n.read).length}
                </span>
              </div>
            )}
          </div>
          <div>
            <h2 className="text-xl font-bold text-text-primary">Notifications</h2>
            <p className="text-sm text-text-secondary">Stay updated with your learning progress</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            iconName="CheckCheck"
            onClick={onMarkAllAsRead}
            disabled={notifications.filter(n => !n.read).length === 0}
          >
            Mark All Read
          </Button>
          <Button variant="ghost" size="sm" iconName="Settings">
            Settings
          </Button>
        </div>
      </div>
      
      {/* Filter Tabs */}
      <div className="flex items-center space-x-1 mb-6 bg-surface rounded-lg p-1 overflow-x-auto">
        {filterOptions.map((option) => (
          <button
            key={option.value}
            onClick={() => setFilter(option.value)}
            className={`px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 whitespace-nowrap flex items-center space-x-2 ${
              filter === option.value
                ? 'bg-primary text-white shadow-sm'
                : 'text-text-secondary hover:text-primary hover:bg-surface-secondary'
            }`}
          >
            <span>{option.label}</span>
            {option.count > 0 && (
              <span className={`px-1.5 py-0.5 text-xs rounded-full ${
                filter === option.value
                  ? 'bg-white/20 text-white' :'bg-text-muted/20 text-text-muted'
              }`}>
                {option.count}
              </span>
            )}
          </button>
        ))}
      </div>
      
      {/* Notifications List */}
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {filteredNotifications.map((notification) => (
          <div
            key={notification.id}
            className={`flex items-start space-x-4 p-4 rounded-lg transition-all duration-200 group cursor-pointer ${
              notification.read 
                ? 'bg-surface hover:bg-surface-secondary' :'bg-primary-50 hover:bg-primary-100 border border-primary-200'
            }`}
            onClick={() => onMarkAsRead(notification.id)}
          >
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${getNotificationColor(notification.type)}`}>
              <Icon name={getNotificationIcon(notification.type)} size={18} />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between mb-1">
                <h3 className={`font-semibold truncate pr-2 ${
                  notification.read ? 'text-text-primary' : 'text-primary'
                }`}>
                  {notification.title}
                </h3>
                <div className="flex items-center space-x-2 flex-shrink-0">
                  <span className="text-xs text-text-muted">{getTimeAgo(notification.timestamp)}</span>
                  {!notification.read && (
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                  )}
                </div>
              </div>
              
              <p className="text-sm text-text-secondary mb-2 line-clamp-2">
                {notification.message}
              </p>
              
              {notification.actionUrl && (
                <Button
                  variant="ghost"
                  size="xs"
                  iconName="ArrowRight"
                  iconPosition="right"
                  className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                >
                  {notification.actionText || 'View'}
                </Button>
              )}
            </div>
            
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDeleteNotification(notification.id);
              }}
              className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-1 rounded-md text-text-muted hover:text-red-500 hover:bg-red-50"
            >
              <Icon name="X" size={16} />
            </button>
          </div>
        ))}
      </div>
      
      {filteredNotifications.length === 0 && (
        <div className="text-center py-8">
          <Icon name="Bell" size={48} className="text-text-muted mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-text-primary mb-2">
            {filter === 'unread' ? 'All caught up!' : 'No notifications'}
          </h3>
          <p className="text-text-secondary">
            {filter === 'unread' ?'You have no unread notifications.' :'No notifications to show for this filter.'
            }
          </p>
        </div>
      )}
      
      <div className="mt-6 pt-4 border-t border-border">
        <Button variant="outline" fullWidth iconName="Archive">
          View Notification History
        </Button>
      </div>
    </div>
  );
};

export default NotificationCenter;