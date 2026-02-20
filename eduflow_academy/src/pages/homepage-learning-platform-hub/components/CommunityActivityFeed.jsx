import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CommunityActivityFeed = () => {
  const [activeTab, setActiveTab] = useState('recent');
  const navigate = useNavigate();

  const recentActivities = [
    {
      id: 1,
      type: 'achievement',
      user: {
        name: 'Sarah Chen',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
        title: 'Full-Stack Developer'
      },
      content: 'Completed React Advanced Patterns course',
      course: 'React Advanced Patterns',
      timestamp: '2 minutes ago',
      likes: 24,
      comments: 5
    },
    {
      id: 2,
      type: 'discussion',
      user: {
        name: 'Marcus Johnson',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
        title: 'Data Scientist'
      },
      content: 'Started a discussion: "Best practices for machine learning model deployment"',
      timestamp: '15 minutes ago',
      likes: 18,
      comments: 12,
      replies: 3
    },
    {
      id: 3,
      type: 'milestone',
      user: {
        name: 'Elena Rodriguez',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
        title: 'UX Designer'
      },
      content: 'Earned UX Design Professional Certificate',
      course: 'UX Design Bootcamp',
      timestamp: '1 hour ago',
      likes: 45,
      comments: 8
    },
    {
      id: 4,
      type: 'project',
      user: {
        name: 'David Kim',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
        title: 'Product Manager'
      },
      content: 'Shared project: "E-commerce Analytics Dashboard"',
      timestamp: '2 hours ago',
      likes: 32,
      comments: 15,
      project: {
        title: 'E-commerce Analytics Dashboard',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
      }
    }
  ];

  const trendingDiscussions = [
    {
      id: 1,
      title: 'AI vs Traditional Programming: The Future of Development',
      author: 'Alex Thompson',
      replies: 89,
      views: 1240,
      tags: ['AI', 'Programming', 'Future Tech'],
      timestamp: '3 hours ago'
    },
    {
      id: 2,
      title: 'Career Transition: From Marketing to Data Science',
      author: 'Jennifer Liu',
      replies: 56,
      views: 892,
      tags: ['Career Change', 'Data Science', 'Success Story'],
      timestamp: '5 hours ago'
    },
    {
      id: 3,
      title: 'Remote Work Best Practices for Developers',
      author: 'Michael Brown',
      replies: 73,
      views: 1156,
      tags: ['Remote Work', 'Productivity', 'Development'],
      timestamp: '1 day ago'
    }
  ];

  const getActivityIcon = (type) => {
    switch (type) {
      case 'achievement':
        return { name: 'Award', color: 'text-accent-500' };
      case 'discussion':
        return { name: 'MessageCircle', color: 'text-primary-500' };
      case 'milestone':
        return { name: 'Trophy', color: 'text-warning-500' };
      case 'project':
        return { name: 'Folder', color: 'text-success-500' };
      default:
        return { name: 'Activity', color: 'text-text-muted' };
    }
  };

  const handleJoinCommunity = () => {
    navigate('/community-campus-social-learning-hub');
  };

  return (
    <section className="py-16 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
            Live Community Activity
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Join thousands of learners sharing knowledge, celebrating achievements, and supporting each other's growth
          </p>
        </div>

        {/* Activity Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-lg p-1 shadow-sm border border-border">
            <button
              onClick={() => setActiveTab('recent')}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                activeTab === 'recent' ?'bg-primary text-white shadow-sm' :'text-text-secondary hover:text-primary'
              }`}
            >
              Recent Activity
            </button>
            <button
              onClick={() => setActiveTab('trending')}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                activeTab === 'trending' ?'bg-primary text-white shadow-sm' :'text-text-secondary hover:text-primary'
              }`}
            >
              Trending Discussions
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Activity Feed */}
          <div className="lg:col-span-2">
            {activeTab === 'recent' ? (
              <div className="space-y-6">
                {recentActivities.map((activity) => {
                  const icon = getActivityIcon(activity.type);
                  
                  return (
                    <div key={activity.id} className="bg-white rounded-xl p-6 shadow-sm border border-border hover:shadow-md transition-shadow duration-200">
                      <div className="flex items-start space-x-4">
                        <div className="relative">
                          <Image
                            src={activity.user.avatar}
                            alt={activity.user.name}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                          <div className={`absolute -bottom-1 -right-1 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-sm ${icon.color}`}>
                            <Icon name={icon.name} size={14} />
                          </div>
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-1">
                            <h4 className="font-semibold text-text-primary">{activity.user.name}</h4>
                            <span className="text-sm text-text-muted">•</span>
                            <span className="text-sm text-text-secondary">{activity.user.title}</span>
                          </div>
                          
                          <p className="text-text-secondary mb-2">{activity.content}</p>
                          
                          {activity.project && (
                            <div className="bg-surface rounded-lg p-3 mb-3">
                              <div className="flex items-center space-x-3">
                                <Image
                                  src={activity.project.image}
                                  alt={activity.project.title}
                                  className="w-12 h-12 rounded-lg object-cover"
                                />
                                <div>
                                  <h5 className="font-medium text-text-primary">{activity.project.title}</h5>
                                  <p className="text-sm text-text-secondary">View Project</p>
                                </div>
                              </div>
                            </div>
                          )}

                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4 text-sm text-text-muted">
                              <span>{activity.timestamp}</span>
                              <button className="flex items-center space-x-1 hover:text-primary transition-colors">
                                <Icon name="Heart" size={16} />
                                <span>{activity.likes}</span>
                              </button>
                              <button className="flex items-center space-x-1 hover:text-primary transition-colors">
                                <Icon name="MessageCircle" size={16} />
                                <span>{activity.comments}</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-4">
                {trendingDiscussions.map((discussion) => (
                  <div key={discussion.id} className="bg-white rounded-xl p-6 shadow-sm border border-border hover:shadow-md transition-shadow duration-200 cursor-pointer">
                    <div className="space-y-3">
                      <h4 className="font-semibold text-text-primary hover:text-primary transition-colors">
                        {discussion.title}
                      </h4>
                      
                      <div className="flex flex-wrap gap-2">
                        {discussion.tags.map((tag) => (
                          <span key={tag} className="px-2 py-1 bg-primary-50 text-primary text-xs rounded-full">
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      <div className="flex items-center justify-between text-sm text-text-muted">
                        <span>by {discussion.author}</span>
                        <div className="flex items-center space-x-4">
                          <span className="flex items-center space-x-1">
                            <Icon name="MessageSquare" size={14} />
                            <span>{discussion.replies}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Icon name="Eye" size={14} />
                            <span>{discussion.views}</span>
                          </span>
                          <span>{discussion.timestamp}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Community Stats Sidebar */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
              <h3 className="font-semibold text-text-primary mb-4">Community Stats</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">Active Learners</span>
                  <span className="font-semibold text-primary">12,847</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">Discussions Today</span>
                  <span className="font-semibold text-success-600">234</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">Projects Shared</span>
                  <span className="font-semibold text-accent-600">89</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">Achievements</span>
                  <span className="font-semibold text-warning-600">156</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-flow rounded-xl p-6 text-white">
              <h3 className="font-semibold mb-2">Join the Conversation</h3>
              <p className="text-white/90 text-sm mb-4">
                Connect with learners worldwide and accelerate your growth together
              </p>
              <Button
                variant="secondary"
                size="sm"
                onClick={handleJoinCommunity}
                className="bg-white/20 hover:bg-white/30 text-white border-white/30 w-full"
              >
                Join Community
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunityActivityFeed;