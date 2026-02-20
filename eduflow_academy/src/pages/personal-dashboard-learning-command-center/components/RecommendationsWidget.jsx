import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const RecommendationsWidget = ({ recommendations, onDismiss, onViewCourse }) => {
  const getRecommendationIcon = (type) => {
    switch (type) {
      case 'skill-gap':
        return 'Target';
      case 'trending':
        return 'TrendingUp';
      case 'similar':
        return 'Users';
      case 'career-path':
        return 'MapPin';
      default:
        return 'Lightbulb';
    }
  };

  const getRecommendationColor = (type) => {
    switch (type) {
      case 'skill-gap':
        return 'text-red-600 bg-red-50';
      case 'trending':
        return 'text-green-600 bg-green-50';
      case 'similar':
        return 'text-blue-600 bg-blue-50';
      case 'career-path':
        return 'text-purple-600 bg-purple-50';
      default:
        return 'text-orange-600 bg-orange-50';
    }
  };

  const getRecommendationLabel = (type) => {
    switch (type) {
      case 'skill-gap':
        return 'Skill Gap';
      case 'trending':
        return 'Trending';
      case 'similar':
        return 'Similar Learners';
      case 'career-path':
        return 'Career Path';
      default:
        return 'Recommended';
    }
  };

  return (
    <div className="bg-background rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-blue-500 rounded-lg flex items-center justify-center">
            <Icon name="Sparkles" size={20} className="text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-text-primary">Recommended for You</h2>
            <p className="text-sm text-text-secondary">Personalized course suggestions</p>
          </div>
        </div>
        
        <Button variant="ghost" size="sm" iconName="RefreshCw">
          Refresh
        </Button>
      </div>
      
      <div className="space-y-4">
        {recommendations.map((rec) => (
          <div
            key={rec.id}
            className="relative group bg-surface hover:bg-surface-secondary rounded-lg p-4 transition-all duration-200 hover-lift"
          >
            {/* Recommendation Type Badge */}
            <div className="absolute top-4 right-4">
              <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getRecommendationColor(rec.type)}`}>
                <Icon name={getRecommendationIcon(rec.type)} size={12} />
                <span>{getRecommendationLabel(rec.type)}</span>
              </div>
            </div>
            
            <div className="flex items-start space-x-4 pr-20">
              <div className="relative flex-shrink-0">
                <Image
                  src={rec.thumbnail}
                  alt={rec.title}
                  className="w-20 h-16 rounded-lg object-cover"
                />
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                  <Icon name="Play" size={12} className="text-white ml-0.5" />
                </div>
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-text-primary mb-1 group-hover:text-primary transition-colors duration-200">
                  {rec.title}
                </h3>
                <p className="text-sm text-text-secondary mb-2">{rec.instructor}</p>
                <p className="text-sm text-text-muted mb-3 line-clamp-2">{rec.reason}</p>
                
                <div className="flex items-center space-x-4 mb-3">
                  <div className="flex items-center space-x-1">
                    <Icon name="Star" size={14} className="text-yellow-500" />
                    <span className="text-sm font-medium text-text-primary">{rec.rating}</span>
                    <span className="text-sm text-text-secondary">({rec.reviews})</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Clock" size={14} className="text-text-muted" />
                    <span className="text-sm text-text-secondary">{rec.duration}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Users" size={14} className="text-text-muted" />
                    <span className="text-sm text-text-secondary">{rec.students}</span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => onViewCourse(rec)}
                    className="flex-shrink-0"
                  >
                    View Course
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="Bookmark"
                    className="flex-shrink-0"
                  >
                    Save
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="X"
                    onClick={() => onDismiss(rec.id)}
                    className="flex-shrink-0 ml-auto opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  />
                </div>
              </div>
            </div>
            
            {/* Match Score */}
            <div className="mt-4 pt-3 border-t border-border">
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary">Match Score</span>
                <div className="flex items-center space-x-2">
                  <div className="w-24 bg-surface-secondary rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-green-400 to-blue-500 rounded-full h-2 transition-all duration-300"
                      style={{ width: `${rec.matchScore}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-text-primary">{rec.matchScore}%</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {recommendations.length === 0 && (
        <div className="text-center py-8">
          <Icon name="Sparkles" size={48} className="text-text-muted mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-text-primary mb-2">No recommendations yet</h3>
          <p className="text-text-secondary mb-4">Complete more courses to get personalized recommendations</p>
          <Button variant="primary" iconName="Search">
            Browse Courses
          </Button>
        </div>
      )}
      
      <div className="mt-6 pt-4 border-t border-border">
        <Button variant="outline" fullWidth iconName="ArrowRight" iconPosition="right">
          View All Recommendations
        </Button>
      </div>
    </div>
  );
};

export default RecommendationsWidget;