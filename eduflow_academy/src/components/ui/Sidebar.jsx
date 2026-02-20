import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navigationItems = [
    {
      name: 'Home',
      path: '/homepage-learning-platform-hub',
      icon: 'Home',
      description: 'Learning Hub'
    },
    {
      name: 'Courses',
      path: '/course-catalog-discovery-engine',
      icon: 'BookOpen',
      description: 'Discover Courses'
    },
    {
      name: 'Classroom',
      path: '/interactive-classroom-learning-studio',
      icon: 'Video',
      description: 'Live Learning'
    },
    {
      name: 'Community',
      path: '/community-campus-social-learning-hub',
      icon: 'Users',
      description: 'Social Learning'
    },
    {
      name: 'Dashboard',
      path: '/personal-dashboard-learning-command-center',
      icon: 'BarChart3',
      description: 'Your Progress'
    }
  ];

  const quickActions = [
    {
      name: 'My Learning',
      icon: 'GraduationCap',
      action: () => navigate('/my-learning')
    },
    {
      name: 'Bookmarks',
      icon: 'Bookmark',
      action: () => navigate('/bookmarks')
    },
    {
      name: 'Certificates',
      icon: 'Award',
      action: () => navigate('/certificates')
    },
    {
      name: 'Settings',
      icon: 'Settings',
      action: () => navigate('/settings')
    }
  ];

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNavigation = (path) => {
    navigate(path);
    setIsMobileOpen(false);
  };

  const isActivePath = (path) => {
    return location.pathname === path;
  };

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  const toggleMobile = () => {
    setIsMobileOpen(!isMobileOpen);
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-secondary/50 backdrop-blur-sm z-40 transition-opacity duration-300"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Mobile Toggle Button */}
      <button
        onClick={toggleMobile}
        className="lg:hidden fixed top-20 left-4 z-50 p-2 bg-background rounded-lg shadow-flow border border-border hover:shadow-flow-lg transition-all duration-200 focus-flow"
        aria-label="Toggle sidebar"
      >
        <Icon name="PanelLeft" size={20} className="text-primary" />
      </button>

      {/* Sidebar */}
      <aside 
        className={`
          fixed top-0 left-0 h-full bg-background border-r border-border z-50 transition-all duration-300 ease-out
          ${isCollapsed ? 'w-16' : 'w-64'}
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          lg:fixed
        `}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            {!isCollapsed && (
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-flow rounded-lg flex items-center justify-center shadow-sm">
                  <svg 
                    className="w-5 h-5 text-white" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path 
                      d="M12 2L2 7L12 12L22 7L12 2Z" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    />
                    <path 
                      d="M2 17L12 22L22 17" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    />
                    <path 
                      d="M2 12L12 17L22 12" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <h2 className="text-sm font-bold text-primary">EduFlow</h2>
                  <p className="text-xs text-text-secondary">Academy</p>
                </div>
              </div>
            )}
            
            <button
              onClick={toggleCollapse}
              className="hidden lg:flex p-1.5 rounded-md text-text-secondary hover:text-primary hover:bg-surface transition-all duration-200 focus-flow"
              aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              <Icon name={isCollapsed ? 'PanelLeftOpen' : 'PanelLeftClose'} size={18} />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            <div className="space-y-1">
              {!isCollapsed && (
                <h3 className="px-2 text-xs font-semibold text-text-muted uppercase tracking-wider mb-3">
                  Navigation
                </h3>
              )}
              
              {navigationItems.map((item) => (
                <button
                  key={item.path}
                  onClick={() => handleNavigation(item.path)}
                  className={`
                    w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-left transition-all duration-200 group
                    ${isActivePath(item.path)
                      ? 'bg-primary-50 text-primary shadow-sm border border-primary-100'
                      : 'text-text-secondary hover:text-primary hover:bg-surface'
                    }
                    ${isCollapsed ? 'justify-center' : ''}
                  `}
                  title={isCollapsed ? item.name : ''}
                >
                  <Icon 
                    name={item.icon} 
                    size={20} 
                    className={`flex-shrink-0 ${
                      isActivePath(item.path) ? 'text-primary' : 'text-text-muted group-hover:text-primary'
                    }`}
                  />
                  {!isCollapsed && (
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{item.name}</p>
                      <p className="text-xs text-text-muted truncate">{item.description}</p>
                    </div>
                  )}
                  {!isCollapsed && isActivePath(item.path) && (
                    <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></div>
                  )}
                </button>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="pt-6 border-t border-border">
              {!isCollapsed && (
                <h3 className="px-2 text-xs font-semibold text-text-muted uppercase tracking-wider mb-3">
                  Quick Actions
                </h3>
              )}
              
              <div className="space-y-1">
                {quickActions.map((action, index) => (
                  <button
                    key={action.name}
                    onClick={action.action}
                    className={`
                      w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-all duration-200 group
                      text-text-secondary hover:text-primary hover:bg-surface
                      ${isCollapsed ? 'justify-center' : ''}
                    `}
                    title={isCollapsed ? action.name : ''}
                  >
                    <Icon 
                      name={action.icon} 
                      size={18} 
                      className="flex-shrink-0 text-text-muted group-hover:text-primary"
                    />
                    {!isCollapsed && (
                      <span className="font-medium truncate">{action.name}</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </nav>

          {/* User Profile Section */}
          <div className="p-4 border-t border-border">
            {!isCollapsed ? (
              <div className="flex items-center space-x-3 p-3 rounded-lg bg-surface hover:bg-surface-secondary transition-colors duration-200 cursor-pointer group">
                <div className="w-10 h-10 bg-gradient-flow rounded-full flex items-center justify-center text-white font-semibold shadow-sm">
                  <Icon name="User" size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-text-primary truncate">John Doe</p>
                  <p className="text-xs text-text-secondary truncate">Premium Member</p>
                </div>
                <Icon name="ChevronUp" size={16} className="text-text-muted group-hover:text-primary transition-colors duration-200" />
              </div>
            ) : (
              <button 
                className="w-full flex justify-center p-2 rounded-lg bg-surface hover:bg-surface-secondary transition-colors duration-200"
                title="User Profile"
              >
                <div className="w-8 h-8 bg-gradient-flow rounded-full flex items-center justify-center text-white">
                  <Icon name="User" size={16} />
                </div>
              </button>
            )}
          </div>

          {/* Upgrade Banner */}
          {!isCollapsed && (
            <div className="p-4">
              <div className="bg-gradient-flow rounded-lg p-4 text-white relative overflow-hidden">
                <div className="relative z-10">
                  <h4 className="font-semibold text-sm mb-1">Upgrade to Pro</h4>
                  <p className="text-xs opacity-90 mb-3">Unlock advanced features and unlimited access</p>
                  <Button
                    variant="secondary"
                    size="xs"
                    className="bg-white/20 hover:bg-white/30 text-white border-white/30"
                  >
                    Upgrade Now
                  </Button>
                </div>
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-white/10 rounded-full"></div>
                <div className="absolute -bottom-2 -left-2 w-12 h-12 bg-white/5 rounded-full"></div>
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;