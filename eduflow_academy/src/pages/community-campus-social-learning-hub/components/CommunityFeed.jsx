import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CommunityFeed = () => {
  const feedItems = [
    {
      id: 1,
      type: 'discussion',
      author: {
        name: 'Sarah Chen',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
        role: 'Advanced Learner',
        badge: 'Mentor'
      },
      title: 'Best practices for React state management in large applications?',
      content: `I've been working on a complex React application and struggling with state management. The component tree is getting deep and prop drilling is becoming a nightmare.\n\nHas anyone dealt with similar challenges? I'm considering Redux Toolkit vs Zustand vs Context API. Would love to hear your experiences and recommendations.`,
      timestamp: new Date(Date.now() - 1800000),
      category: 'Web Development',
      stats: {
        likes: 24,
        replies: 12,
        views: 156
      },
      tags: ['React', 'State Management', 'Redux'],
      isLiked: false,
      isBookmarked: true
    },
    {
      id: 2,
      type: 'achievement',
      author: {
        name: 'Marcus Johnson',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
        role: 'Student',
        badge: null
      },
      title: 'Just completed the Full-Stack JavaScript Bootcamp! 🎉',
      content: `After 6 months of intensive learning, I finally completed the Full-Stack JavaScript Bootcamp. The journey was challenging but incredibly rewarding.\n\nSpecial thanks to my study group members who kept me motivated throughout the program. Looking forward to applying these skills in real projects!`,
      timestamp: new Date(Date.now() - 3600000),
      category: 'Achievements',
      stats: {
        likes: 67,
        replies: 18,
        views: 234
      },
      certificate: {
        title: 'Full-Stack JavaScript Developer',
        issuer: 'EduFlow Academy',
        date: '2024-01-15'
      },
      isLiked: true,
      isBookmarked: false
    },
    {
      id: 3,
      type: 'study-group',
      author: {
        name: 'Elena Rodriguez',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
        role: 'Study Group Leader',
        badge: 'Organizer'
      },
      title: 'Machine Learning Study Group - Weekly Session Tomorrow',
      content: `Our ML study group is meeting tomorrow at 7 PM EST to discuss Chapter 5: Neural Networks from "Hands-On Machine Learning".\n\nWe'll be covering:\n• Perceptrons and MLPs\n• Backpropagation algorithm\n• Practical implementation in TensorFlow\n\nNew members welcome! We have 3 spots available.`,timestamp: new Date(Date.now() - 7200000),category: 'Study Groups',
      stats: {
        likes: 15,
        replies: 8,
        views: 89
      },
      event: {
        date: '2024-01-16',time: '7:00 PM EST',
        attendees: 12,
        maxAttendees: 15
      },
      isLiked: false,
      isBookmarked: true
    },
    {
      id: 4,
      type: 'project',
      author: {
        name: 'David Kim',avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',role: 'Project Lead',badge: 'Contributor'
      },
      title: 'Open Source E-commerce Platform - Looking for Contributors',content: `We're building an open-source e-commerce platform using Next.js, Stripe, and Supabase. The project aims to provide a complete solution for small businesses.\n\nCurrently looking for:\n• Frontend developers (React/Next.js)\n• Backend developers (Node.js/Supabase)\n• UI/UX designers\n• QA testers\n\nGreat opportunity to build your portfolio while contributing to the community!`,
      timestamp: new Date(Date.now() - 10800000),
      category: 'Projects',
      stats: {
        likes: 42,
        replies: 23,
        views: 312
      },
      project: {
        name: 'OpenCommerce',
        tech: ['Next.js', 'Supabase', 'Stripe', 'Tailwind CSS'],
        contributors: 8,
        progress: 65
      },
      isLiked: true,
      isBookmarked: true
    }
  ];

  const formatTimeAgo = (date) => {
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);
    
    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return `${Math.floor(diffInSeconds / 86400)}d ago`;
  };

  const handleLike = (id) => {
    console.log('Like post:', id);
  };

  const handleReply = (id) => {
    console.log('Reply to post:', id);
  };

  const handleBookmark = (id) => {
    console.log('Bookmark post:', id);
  };

  const handleShare = (id) => {
    console.log('Share post:', id);
  };

  const renderFeedItem = (item) => {
    return (
      <div key={item.id} className="bg-background border border-border rounded-lg p-6 hover:shadow-md transition-shadow duration-200">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start space-x-3">
            <div className="relative">
              <Image
                src={item.author.avatar}
                alt={item.author.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              {item.author.badge && (
                <div className="absolute -bottom-1 -right-1 bg-primary text-white text-xs px-1.5 py-0.5 rounded-full font-medium">
                  {item.author.badge}
                </div>
              )}
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2">
                <h3 className="font-semibold text-text-primary">{item.author.name}</h3>
                <span className="text-text-muted text-sm">•</span>
                <span className="text-text-secondary text-sm">{item.author.role}</span>
              </div>
              <div className="flex items-center space-x-2 mt-1">
                <span className="text-text-muted text-sm">{formatTimeAgo(item.timestamp)}</span>
                <span className="text-text-muted text-sm">•</span>
                <span className="text-primary text-sm font-medium">{item.category}</span>
              </div>
            </div>
          </div>
          <Button variant="ghost" size="sm" iconName="MoreHorizontal" />
        </div>

        {/* Content */}
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-text-primary mb-2">{item.title}</h2>
          <p className="text-text-secondary whitespace-pre-line leading-relaxed">{item.content}</p>
        </div>

        {/* Special Content Based on Type */}
        {item.type === 'achievement' && item.certificate && (
          <div className="bg-gradient-flow rounded-lg p-4 mb-4 text-white">
            <div className="flex items-center space-x-3">
              <Icon name="Award" size={24} className="text-white" />
              <div>
                <h4 className="font-semibold">{item.certificate.title}</h4>
                <p className="text-sm opacity-90">Issued by {item.certificate.issuer}</p>
              </div>
            </div>
          </div>
        )}

        {item.type === 'study-group' && item.event && (
          <div className="bg-surface rounded-lg p-4 mb-4 border border-border">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Icon name="Calendar" size={20} className="text-primary" />
                <div>
                  <p className="font-medium text-text-primary">{item.event.date} at {item.event.time}</p>
                  <p className="text-sm text-text-secondary">{item.event.attendees}/{item.event.maxAttendees} attendees</p>
                </div>
              </div>
              <Button variant="primary" size="sm">Join Session</Button>
            </div>
          </div>
        )}

        {item.type === 'project' && item.project && (
          <div className="bg-surface rounded-lg p-4 mb-4 border border-border">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold text-text-primary">{item.project.name}</h4>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-text-secondary">{item.project.progress}% complete</span>
                <div className="w-16 h-2 bg-border rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary transition-all duration-300"
                    style={{ width: `${item.project.progress}%` }}
                  />
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mb-3">
              {item.project.tech.map((tech, index) => (
                <span key={index} className="px-2 py-1 bg-primary-50 text-primary text-xs rounded-full font-medium">
                  {tech}
                </span>
              ))}
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-text-secondary">{item.project.contributors} contributors</span>
              <Button variant="outline" size="sm">View Project</Button>
            </div>
          </div>
        )}

        {/* Tags */}
        {item.tags && (
          <div className="flex flex-wrap gap-2 mb-4">
            {item.tags.map((tag, index) => (
              <span key={index} className="px-2 py-1 bg-surface text-text-secondary text-xs rounded-full hover:bg-primary-50 hover:text-primary cursor-pointer transition-colors duration-200">
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="flex items-center space-x-6">
            <button
              onClick={() => handleLike(item.id)}
              className={`flex items-center space-x-2 text-sm transition-colors duration-200 ${
                item.isLiked ? 'text-red-500' : 'text-text-muted hover:text-red-500'
              }`}
            >
              <Icon name={item.isLiked ? 'Heart' : 'Heart'} size={18} className={item.isLiked ? 'fill-current' : ''} />
              <span>{item.stats.likes}</span>
            </button>
            <button
              onClick={() => handleReply(item.id)}
              className="flex items-center space-x-2 text-sm text-text-muted hover:text-primary transition-colors duration-200"
            >
              <Icon name="MessageCircle" size={18} />
              <span>{item.stats.replies}</span>
            </button>
            <div className="flex items-center space-x-2 text-sm text-text-muted">
              <Icon name="Eye" size={18} />
              <span>{item.stats.views}</span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => handleBookmark(item.id)}
              className={`p-2 rounded-lg transition-colors duration-200 ${
                item.isBookmarked ? 'text-primary bg-primary-50' : 'text-text-muted hover:text-primary hover:bg-surface'
              }`}
            >
              <Icon name={item.isBookmarked ? 'Bookmark' : 'Bookmark'} size={18} className={item.isBookmarked ? 'fill-current' : ''} />
            </button>
            <button
              onClick={() => handleShare(item.id)}
              className="p-2 rounded-lg text-text-muted hover:text-primary hover:bg-surface transition-colors duration-200"
            >
              <Icon name="Share" size={18} />
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {feedItems.map(renderFeedItem)}
      
      {/* Load More */}
      <div className="text-center py-8">
        <Button variant="outline" size="lg" iconName="RefreshCw">
          Load More Posts
        </Button>
      </div>
    </div>
  );
};

export default CommunityFeed;