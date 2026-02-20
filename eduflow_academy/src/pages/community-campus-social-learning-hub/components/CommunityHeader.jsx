import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const CommunityHeader = ({ onSearchChange, onCreatePost, searchValue }) => {
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  return (
    <div className="bg-background border-b border-border sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          {/* Title and Description */}
          <div className="flex-1">
            <h1 className="text-2xl lg:text-3xl font-bold text-primary mb-2">
              Community Campus
            </h1>
            <p className="text-text-secondary text-sm lg:text-base">
              Connect, collaborate, and learn together in our vibrant learning community
            </p>
          </div>

          {/* Search and Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 lg:flex-1 lg:justify-end">
            {/* Search Bar */}
            <div className="relative flex-1 lg:max-w-md">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Icon 
                  name="Search" 
                  size={20} 
                  className={`transition-colors duration-200 ${
                    isSearchFocused ? 'text-primary' : 'text-text-muted'
                  }`}
                />
              </div>
              <Input
                type="search"
                placeholder="Search discussions, topics, or members..."
                value={searchValue}
                onChange={(e) => onSearchChange(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                className="pl-10 pr-4 py-2.5 w-full bg-surface border-border focus:border-primary focus:ring-primary/20"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-2">
              <Button
                variant="outline"
                size="sm"
                iconName="Calendar"
                className="flex-1 sm:flex-none"
              >
                Events
              </Button>
              <Button
                variant="primary"
                size="sm"
                iconName="Plus"
                onClick={onCreatePost}
                className="flex-1 sm:flex-none btn-flow"
              >
                New Post
              </Button>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="flex items-center space-x-6 mt-4 pt-4 border-t border-border">
          <div className="flex items-center space-x-2 text-sm text-text-secondary">
            <Icon name="Users" size={16} className="text-primary" />
            <span>12,847 Members</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-text-secondary">
            <Icon name="MessageSquare" size={16} className="text-primary" />
            <span>3,421 Active Discussions</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-text-secondary">
            <Icon name="Calendar" size={16} className="text-primary" />
            <span>15 Events This Week</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunityHeader;