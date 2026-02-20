import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navigationItems = [
    {
      name: 'Home',
      path: '/homepage-learning-platform-hub',
      icon: 'Home'
    },
    {
      name: 'Courses',
      path: '/course-catalog-discovery-engine',
      icon: 'BookOpen'
    },
    {
      name: 'Classroom',
      path: '/interactive-classroom-learning-studio',
      icon: 'Video'
    },
    {
      name: 'Community',
      path: '/community-campus-social-learning-hub',
      icon: 'Users'
    },
    {
      name: 'Dashboard',
      path: '/personal-dashboard-learning-command-center',
      icon: 'BarChart3'
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigation = (path) => {
    navigate(path);
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const isActivePath = (path) => {
    return location.pathname === path;
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-background/95 backdrop-blur-md shadow-flow border-b border-border' 
          : 'bg-background/80 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div 
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => handleNavigation('/homepage-learning-platform-hub')}
          >
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-flow rounded-xl flex items-center justify-center shadow-flow group-hover:shadow-flow-lg transition-all duration-300">
                <svg 
                  className="w-6 h-6 text-white" 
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
              <div className="absolute -inset-1 bg-gradient-flow rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur"></div>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl lg:text-2xl font-headline font-bold text-primary group-hover:text-gradient-flow transition-all duration-300">
                EduFlow Academy
              </h1>
              <p className="text-xs text-text-secondary font-medium tracking-wide">
                Learning That Flows With You
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems.map((item) => (
              <button
                key={item.path}
                onClick={() => handleNavigation(item.path)}
                className={`nav-link px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-2 ${
                  isActivePath(item.path)
                    ? 'bg-primary-50 text-primary shadow-sm'
                    : 'text-text-secondary hover:text-primary hover:bg-surface'
                }`}
              >
                <Icon name={item.icon} size={18} />
                <span>{item.name}</span>
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleNavigation('/login')}
              className="text-text-secondary hover:text-primary"
            >
              Sign In
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => handleNavigation('/signup')}
              className="btn-flow shadow-flow hover:shadow-flow-lg"
            >
              Start Learning Free
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="lg:hidden p-2 rounded-lg text-text-secondary hover:text-primary hover:bg-surface transition-all duration-200 focus-flow"
            aria-label="Toggle menu"
          >
            <Icon name={isMenuOpen ? 'X' : 'Menu'} size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <div 
        className={`lg:hidden transition-all duration-300 ease-out ${
          isMenuOpen 
            ? 'max-h-screen opacity-100' :'max-h-0 opacity-0 overflow-hidden'
        }`}
      >
        <div className="bg-background/95 backdrop-blur-md border-t border-border">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-2">
            {navigationItems.map((item, index) => (
              <button
                key={item.path}
                onClick={() => handleNavigation(item.path)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                  isActivePath(item.path)
                    ? 'bg-primary-50 text-primary shadow-sm'
                    : 'text-text-secondary hover:text-primary hover:bg-surface'
                } animate-slide-down`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <Icon name={item.icon} size={20} />
                <span className="font-medium">{item.name}</span>
              </button>
            ))}
            
            {/* Mobile CTA Buttons */}
            <div className="pt-4 border-t border-border space-y-3">
              <Button
                variant="ghost"
                fullWidth
                onClick={() => handleNavigation('/login')}
                className="justify-center"
              >
                Sign In
              </Button>
              <Button
                variant="primary"
                fullWidth
                onClick={() => handleNavigation('/signup')}
                className="justify-center btn-flow"
              >
                Start Learning Free
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;