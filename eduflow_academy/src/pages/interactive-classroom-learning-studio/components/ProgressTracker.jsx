import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProgressTracker = ({ 
  currentTime, 
  duration, 
  completionPercentage, 
  streakCount, 
  achievements, 
  onMilestoneReached 
}) => {
  const [showCelebration, setShowCelebration] = useState(false);
  const [lastMilestone, setLastMilestone] = useState(0);

  // Mock achievements data
  const mockAchievements = [
    {
      id: 1,
      title: "First Steps",
      description: "Complete your first lesson",
      icon: "Play",
      isUnlocked: true,
      unlockedAt: new Date(Date.now() - 86400000)
    },
    {
      id: 2,
      title: "Note Taker",
      description: "Take 10 notes in a single lesson",
      icon: "PenTool",
      isUnlocked: true,
      unlockedAt: new Date(Date.now() - 3600000)
    },
    {
      id: 3,
      title: "Speed Learner",
      description: "Complete 3 lessons in one day",
      icon: "Zap",
      isUnlocked: false,
      progress: 2,
      target: 3
    },
    {
      id: 4,
      title: "Streak Master",
      description: "Maintain a 7-day learning streak",
      icon: "Flame",
      isUnlocked: false,
      progress: 5,
      target: 7
    }
  ];

  const achievementData = achievements || mockAchievements;

  // Check for milestone celebrations
  useEffect(() => {
    const currentMilestone = Math.floor(completionPercentage / 25) * 25;
    if (currentMilestone > lastMilestone && currentMilestone > 0) {
      setShowCelebration(true);
      setLastMilestone(currentMilestone);
      onMilestoneReached?.(currentMilestone);
      
      setTimeout(() => setShowCelebration(false), 3000);
    }
  }, [completionPercentage, lastMilestone, onMilestoneReached]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 75) return 'bg-success';
    if (percentage >= 50) return 'bg-primary';
    if (percentage >= 25) return 'bg-accent';
    return 'bg-warning';
  };

  const getStreakMessage = (streak) => {
    if (streak >= 30) return "Incredible dedication! 🏆";
    if (streak >= 14) return "You're on fire! 🔥";
    if (streak >= 7) return "Great momentum! ⚡";
    if (streak >= 3) return "Building habits! 💪";
    return "Keep it up! 🌟";
  };

  return (
    <div className="space-y-6">
      {/* Celebration Modal */}
      {showCelebration && (
        <div className="fixed inset-0 bg-secondary/50 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-background rounded-2xl p-8 max-w-md mx-4 text-center shadow-2xl animate-pulse-gentle">
            <div className="w-20 h-20 bg-gradient-flow rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="Trophy" size={40} className="text-white" />
            </div>
            <h3 className="text-2xl font-bold text-primary mb-2">Milestone Reached!</h3>
            <p className="text-text-secondary mb-4">
              You've completed {lastMilestone}% of this lesson. Great progress!
            </p>
            <Button
              variant="primary"
              onClick={() => setShowCelebration(false)}
              className="btn-flow"
            >
              Continue Learning
            </Button>
          </div>
        </div>
      )}

      {/* Main Progress Card */}
      <div className="bg-background border border-border rounded-lg p-6 shadow-flow">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-text-primary">Learning Progress</h3>
          <div className="flex items-center space-x-2">
            <Icon name="Clock" size={16} className="text-text-muted" />
            <span className="text-sm text-text-secondary">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2 mb-6">
          <div className="flex items-center justify-between">
            <span className="text-sm text-text-secondary">Lesson Progress</span>
            <span className="text-sm font-semibold text-primary">
              {Math.round(completionPercentage)}%
            </span>
          </div>
          
          <div className="relative w-full bg-surface rounded-full h-3 overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-500 ease-out ${getProgressColor(completionPercentage)}`}
              style={{ width: `${completionPercentage}%` }}
            >
              <div className="h-full bg-gradient-to-r from-transparent to-white/20 rounded-full"></div>
            </div>
            
            {/* Milestone markers */}
            {[25, 50, 75].map(milestone => (
              <div
                key={milestone}
                className="absolute top-0 w-0.5 h-full bg-white/50"
                style={{ left: `${milestone}%` }}
              />
            ))}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-3 bg-surface rounded-lg">
            <div className="flex items-center justify-center w-10 h-10 bg-accent-100 text-accent rounded-full mx-auto mb-2">
              <Icon name="Flame" size={20} />
            </div>
            <p className="text-2xl font-bold text-text-primary">{streakCount}</p>
            <p className="text-xs text-text-muted">Day Streak</p>
          </div>
          
          <div className="text-center p-3 bg-surface rounded-lg">
            <div className="flex items-center justify-center w-10 h-10 bg-success-100 text-success rounded-full mx-auto mb-2">
              <Icon name="Award" size={20} />
            </div>
            <p className="text-2xl font-bold text-text-primary">
              {achievementData.filter(a => a.isUnlocked).length}
            </p>
            <p className="text-xs text-text-muted">Achievements</p>
          </div>
        </div>

        {/* Streak Message */}
        <div className="mt-4 p-3 bg-gradient-to-r from-primary-50 to-accent-50 rounded-lg text-center">
          <p className="text-sm font-medium text-primary">
            {getStreakMessage(streakCount)}
          </p>
        </div>
      </div>

      {/* Achievements Section */}
      <div className="bg-background border border-border rounded-lg p-6 shadow-flow">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-text-primary">Achievements</h3>
          <Button variant="ghost" size="sm" className="text-text-secondary">
            <Icon name="ExternalLink" size={16} />
            View All
          </Button>
        </div>

        <div className="space-y-3">
          {achievementData.slice(0, 3).map(achievement => (
            <div
              key={achievement.id}
              className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 ${
                achievement.isUnlocked 
                  ? 'bg-success-50 border border-success-200' :'bg-surface border border-border'
              }`}
            >
              <div className={`flex items-center justify-center w-10 h-10 rounded-full ${
                achievement.isUnlocked 
                  ? 'bg-success text-white' :'bg-text-muted text-white'
              }`}>
                <Icon name={achievement.icon} size={20} />
              </div>
              
              <div className="flex-1 min-w-0">
                <h4 className={`font-medium ${
                  achievement.isUnlocked ? 'text-success' : 'text-text-primary'
                }`}>
                  {achievement.title}
                </h4>
                <p className="text-sm text-text-secondary truncate">
                  {achievement.description}
                </p>
                
                {!achievement.isUnlocked && achievement.progress && (
                  <div className="mt-2">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-text-muted">Progress</span>
                      <span className="text-primary font-medium">
                        {achievement.progress}/{achievement.target}
                      </span>
                    </div>
                    <div className="w-full bg-surface rounded-full h-1">
                      <div 
                        className="bg-primary h-1 rounded-full transition-all duration-300"
                        style={{ width: `${(achievement.progress / achievement.target) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>

              {achievement.isUnlocked && (
                <Icon name="Check" size={16} className="text-success" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-background border border-border rounded-lg p-6 shadow-flow">
        <h3 className="font-semibold text-text-primary mb-4">Quick Actions</h3>
        
        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="outline"
            size="sm"
            className="flex items-center justify-center space-x-2"
          >
            <Icon name="Share2" size={16} />
            <span>Share Progress</span>
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            className="flex items-center justify-center space-x-2"
          >
            <Icon name="Calendar" size={16} />
            <span>Set Goal</span>
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            className="flex items-center justify-center space-x-2"
          >
            <Icon name="BarChart3" size={16} />
            <span>View Stats</span>
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            className="flex items-center justify-center space-x-2"
          >
            <Icon name="Users" size={16} />
            <span>Study Group</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProgressTracker;