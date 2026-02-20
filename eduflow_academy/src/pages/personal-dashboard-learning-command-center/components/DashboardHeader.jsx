import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DashboardHeader = ({ user, currentStreak, totalPoints }) => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="bg-gradient-flow rounded-xl p-6 text-white relative overflow-hidden">
      <div className="relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div className="mb-4 lg:mb-0">
            <h1 className="text-2xl lg:text-3xl font-bold mb-2">
              Welcome back, {user.name}! 👋
            </h1>
            <p className="text-white/80 text-sm lg:text-base">
              {currentDate} • Ready to continue your learning journey?
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
              <div className="flex items-center justify-center mb-2">
                <Icon name="Flame" size={20} className="text-orange-300 mr-2" />
                <span className="text-2xl font-bold">{currentStreak}</span>
              </div>
              <p className="text-xs text-white/80">Day Streak</p>
            </div>
            
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 text-center">
              <div className="flex items-center justify-center mb-2">
                <Icon name="Star" size={20} className="text-yellow-300 mr-2" />
                <span className="text-2xl font-bold">{totalPoints.toLocaleString()}</span>
              </div>
              <p className="text-xs text-white/80">Total Points</p>
            </div>
          </div>
        </div>
        
        <div className="mt-6 flex flex-wrap gap-3">
          <Button
            variant="secondary"
            size="sm"
            iconName="Play"
            iconPosition="left"
            className="bg-white/20 hover:bg-white/30 text-white border-white/30"
          >
            Continue Learning
          </Button>
          <Button
            variant="ghost"
            size="sm"
            iconName="Calendar"
            iconPosition="left"
            className="text-white hover:bg-white/20"
          >
            View Schedule
          </Button>
        </div>
      </div>
      
      {/* Background decorations */}
      <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/10 rounded-full"></div>
      <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-white/5 rounded-full"></div>
      <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-white/5 rounded-full"></div>
    </div>
  );
};

export default DashboardHeader;