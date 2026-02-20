import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const AchievementGallery = ({ achievements, recentBadges }) => {
  const badgeColors = {
    gold: 'bg-gradient-to-br from-yellow-400 to-yellow-600',
    silver: 'bg-gradient-to-br from-gray-300 to-gray-500',
    bronze: 'bg-gradient-to-br from-orange-400 to-orange-600',
    platinum: 'bg-gradient-to-br from-purple-400 to-purple-600'
  };

  return (
    <div className="bg-background rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
            <Icon name="Award" size={20} className="text-purple-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-text-primary">Achievements</h2>
            <p className="text-sm text-text-secondary">Your learning milestones</p>
          </div>
        </div>
        
        <Button variant="ghost" size="sm" iconName="ExternalLink">
          View All
        </Button>
      </div>
      
      {/* Achievement Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {Object.entries(achievements.stats).map(([key, value]) => (
          <div key={key} className="text-center p-4 bg-surface rounded-lg">
            <p className="text-2xl font-bold text-text-primary">{value}</p>
            <p className="text-xs text-text-secondary capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</p>
          </div>
        ))}
      </div>
      
      {/* Recent Badges */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Badges</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {recentBadges.map((badge) => (
            <div
              key={badge.id}
              className="group relative bg-surface hover:bg-surface-secondary rounded-lg p-4 text-center transition-all duration-200 hover-lift cursor-pointer"
            >
              <div className={`w-16 h-16 ${badgeColors[badge.tier]} rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg group-hover:shadow-xl transition-shadow duration-200`}>
                <Icon name={badge.icon} size={24} className="text-white" />
              </div>
              <h4 className="font-semibold text-text-primary text-sm mb-1">{badge.name}</h4>
              <p className="text-xs text-text-secondary">{badge.description}</p>
              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                  <Icon name="Share" size={12} className="text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Certificates */}
      <div>
        <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Certificates</h3>
        <div className="space-y-3">
          {achievements.certificates.map((cert) => (
            <div
              key={cert.id}
              className="flex items-center space-x-4 p-4 bg-surface rounded-lg hover:bg-surface-secondary transition-colors duration-200 group cursor-pointer"
            >
              <div className="relative flex-shrink-0">
                <Image
                  src={cert.thumbnail}
                  alt={cert.title}
                  className="w-16 h-12 rounded-lg object-cover"
                />
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <Icon name="CheckCircle" size={12} className="text-white" />
                </div>
              </div>
              
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-text-primary truncate group-hover:text-primary transition-colors duration-200">
                  {cert.title}
                </h4>
                <p className="text-sm text-text-secondary">{cert.issuer}</p>
                <div className="flex items-center space-x-4 mt-1">
                  <div className="flex items-center space-x-1">
                    <Icon name="Calendar" size={14} className="text-text-muted" />
                    <span className="text-xs text-text-secondary">
                      {new Date(cert.completedDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Clock" size={14} className="text-text-muted" />
                    <span className="text-xs text-text-secondary">{cert.duration}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="Download"
                  className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="Share"
                  className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="mt-6 pt-4 border-t border-border">
        <Button variant="primary" fullWidth iconName="Trophy" iconPosition="left">
          View Achievement Gallery
        </Button>
      </div>
    </div>
  );
};

export default AchievementGallery;