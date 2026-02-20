import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CommunitySidebar = () => {
  const trendingTopics = [
    { name: 'React Hooks', posts: 234, trend: 'up' },
    { name: 'Machine Learning', posts: 189, trend: 'up' },
    { name: 'Python Basics', posts: 156, trend: 'stable' },
    { name: 'Data Structures', posts: 143, trend: 'up' },
    { name: 'Web Design', posts: 98, trend: 'down' }
  ];

  const activeStudyGroups = [
    {
      id: 1,
      name: 'JavaScript Fundamentals',
      members: 24,
      nextSession: '2024-01-16T19:00:00',
      subject: 'Web Development',
      level: 'Beginner'
    },
    {
      id: 2,
      name: 'Data Science Bootcamp',
      members: 18,
      nextSession: '2024-01-17T20:00:00',
      subject: 'Data Science',
      level: 'Intermediate'
    },
    {
      id: 3,
      name: 'UI/UX Design Principles',
      members: 15,
      nextSession: '2024-01-18T18:30:00',
      subject: 'Design',
      level: 'Beginner'
    }
  ];

  const featuredMentors = [
    {
      id: 1,
      name: 'Dr. Sarah Wilson',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
      expertise: 'Machine Learning',
      rating: 4.9,
      sessions: 127,
      available: true
    },
    {
      id: 2,
      name: 'Michael Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      expertise: 'Full-Stack Development',
      rating: 4.8,
      sessions: 89,
      available: false
    },
    {
      id: 3,
      name: 'Emma Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
      expertise: 'UX Design',
      rating: 4.9,
      sessions: 156,
      available: true
    }
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: 'React Best Practices Webinar',
      date: '2024-01-16',
      time: '15:00',
      attendees: 234,
      type: 'webinar'
    },
    {
      id: 2,
      title: 'AI/ML Career Panel Discussion',
      date: '2024-01-17',
      time: '18:00',
      attendees: 156,
      type: 'panel'
    },
    {
      id: 3,
      title: 'Local Meetup - San Francisco',
      date: '2024-01-18',
      time: '19:00',
      attendees: 45,
      type: 'meetup'
    }
  ];

  const formatEventDate = (date, time) => {
    const eventDate = new Date(`${date}T${time}:00`);
    const now = new Date();
    const diffInHours = Math.floor((eventDate - now) / (1000 * 60 * 60));
    
    if (diffInHours < 24) {
      return `${diffInHours}h`;
    } else {
      return `${Math.floor(diffInHours / 24)}d`;
    }
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up': return 'TrendingUp';
      case 'down': return 'TrendingDown';
      default: return 'Minus';
    }
  };

  const getTrendColor = (trend) => {
    switch (trend) {
      case 'up': return 'text-success';
      case 'down': return 'text-error';
      default: return 'text-text-muted';
    }
  };

  return (
    <div className="space-y-6">
      {/* Trending Topics */}
      <div className="bg-background border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text-primary">Trending Topics</h3>
          <Icon name="TrendingUp" size={20} className="text-primary" />
        </div>
        <div className="space-y-3">
          {trendingTopics.map((topic, index) => (
            <div key={index} className="flex items-center justify-between p-2 rounded-lg hover:bg-surface transition-colors duration-200 cursor-pointer">
              <div className="flex items-center space-x-3">
                <span className="text-sm font-medium text-text-muted">#{index + 1}</span>
                <div>
                  <p className="font-medium text-text-primary">{topic.name}</p>
                  <p className="text-xs text-text-secondary">{topic.posts} posts</p>
                </div>
              </div>
              <Icon 
                name={getTrendIcon(topic.trend)} 
                size={16} 
                className={getTrendColor(topic.trend)}
              />
            </div>
          ))}
        </div>
        <Button variant="ghost" size="sm" className="w-full mt-4">
          View All Topics
        </Button>
      </div>

      {/* Active Study Groups */}
      <div className="bg-background border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text-primary">Active Study Groups</h3>
          <Icon name="Users" size={20} className="text-primary" />
        </div>
        <div className="space-y-4">
          {activeStudyGroups.map((group) => (
            <div key={group.id} className="p-3 bg-surface rounded-lg border border-border hover:shadow-sm transition-shadow duration-200">
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-medium text-text-primary text-sm">{group.name}</h4>
                <span className="px-2 py-1 bg-primary-50 text-primary text-xs rounded-full font-medium">
                  {group.level}
                </span>
              </div>
              <p className="text-xs text-text-secondary mb-2">{group.subject}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-xs text-text-muted">
                  <Icon name="Users" size={14} />
                  <span>{group.members} members</span>
                </div>
                <div className="flex items-center space-x-2 text-xs text-text-muted">
                  <Icon name="Clock" size={14} />
                  <span>Next: {formatEventDate(group.nextSession.split('T')[0], group.nextSession.split('T')[1].slice(0, 5))}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <Button variant="primary" size="sm" className="w-full mt-4">
          Join a Study Group
        </Button>
      </div>

      {/* Featured Mentors */}
      <div className="bg-background border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text-primary">Featured Mentors</h3>
          <Icon name="UserCheck" size={20} className="text-primary" />
        </div>
        <div className="space-y-4">
          {featuredMentors.map((mentor) => (
            <div key={mentor.id} className="flex items-center space-x-3 p-3 bg-surface rounded-lg border border-border hover:shadow-sm transition-shadow duration-200">
              <div className="relative">
                <Image
                  src={mentor.avatar}
                  alt={mentor.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-background ${
                  mentor.available ? 'bg-success' : 'bg-text-muted'
                }`} />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-text-primary text-sm truncate">{mentor.name}</h4>
                <p className="text-xs text-text-secondary truncate">{mentor.expertise}</p>
                <div className="flex items-center space-x-2 mt-1">
                  <div className="flex items-center space-x-1">
                    <Icon name="Star" size={12} className="text-warning fill-current" />
                    <span className="text-xs text-text-muted">{mentor.rating}</span>
                  </div>
                  <span className="text-xs text-text-muted">•</span>
                  <span className="text-xs text-text-muted">{mentor.sessions} sessions</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <Button variant="outline" size="sm" className="w-full mt-4">
          Find a Mentor
        </Button>
      </div>

      {/* Upcoming Events */}
      <div className="bg-background border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text-primary">Upcoming Events</h3>
          <Icon name="Calendar" size={20} className="text-primary" />
        </div>
        <div className="space-y-3">
          {upcomingEvents.map((event) => (
            <div key={event.id} className="p-3 bg-surface rounded-lg border border-border hover:shadow-sm transition-shadow duration-200 cursor-pointer">
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-medium text-text-primary text-sm leading-tight">{event.title}</h4>
                <span className="px-2 py-1 bg-primary-50 text-primary text-xs rounded-full font-medium whitespace-nowrap ml-2">
                  {formatEventDate(event.date, event.time)}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-text-muted">
                <div className="flex items-center space-x-2">
                  <Icon name="Clock" size={12} />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Users" size={12} />
                  <span>{event.attendees} attending</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <Button variant="ghost" size="sm" className="w-full mt-4">
          View All Events
        </Button>
      </div>

      {/* Community Stats */}
      <div className="bg-gradient-flow rounded-lg p-6 text-white">
        <h3 className="text-lg font-semibold mb-4">Community Impact</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm opacity-90">Active Members</span>
            <span className="font-semibold">12,847</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm opacity-90">Study Sessions</span>
            <span className="font-semibold">3,421</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm opacity-90">Knowledge Shared</span>
            <span className="font-semibold">89,234</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm opacity-90">Success Stories</span>
            <span className="font-semibold">1,567</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunitySidebar;