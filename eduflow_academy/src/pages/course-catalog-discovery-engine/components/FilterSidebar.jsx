import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FilterSidebar = ({ filters, onFilterChange, onClearFilters, isOpen, onToggle }) => {
  const [expandedSections, setExpandedSections] = useState({
    skillLevel: true,
    timeCommitment: true,
    format: true,
    rating: true,
    career: false
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const filterSections = [
    {
      id: 'skillLevel',
      title: 'Skill Level',
      icon: 'TrendingUp',
      options: [
        { value: 'beginner', label: 'Beginner', count: 245 },
        { value: 'intermediate', label: 'Intermediate', count: 189 },
        { value: 'advanced', label: 'Advanced', count: 97 },
        { value: 'expert', label: 'Expert', count: 34 }
      ]
    },
    {
      id: 'timeCommitment',
      title: 'Time Commitment',
      icon: 'Clock',
      options: [
        { value: '1-5', label: '1-5 hours', count: 156 },
        { value: '6-20', label: '6-20 hours', count: 234 },
        { value: '21-50', label: '21-50 hours', count: 145 },
        { value: '50+', label: '50+ hours', count: 89 }
      ]
    },
    {
      id: 'format',
      title: 'Learning Format',
      icon: 'Play',
      options: [
        { value: 'video', label: 'Video Lectures', count: 312 },
        { value: 'interactive', label: 'Interactive', count: 198 },
        { value: 'project', label: 'Project-Based', count: 167 },
        { value: 'text', label: 'Reading Materials', count: 89 }
      ]
    },
    {
      id: 'rating',
      title: 'Instructor Rating',
      icon: 'Star',
      options: [
        { value: '4.5+', label: '4.5+ Stars', count: 234 },
        { value: '4.0+', label: '4.0+ Stars', count: 345 },
        { value: '3.5+', label: '3.5+ Stars', count: 456 },
        { value: '3.0+', label: '3.0+ Stars', count: 567 }
      ]
    },
    {
      id: 'career',
      title: 'Career Outcome',
      icon: 'Briefcase',
      options: [
        { value: 'job-ready', label: 'Job Ready', count: 123 },
        { value: 'certification', label: 'Certification', count: 234 },
        { value: 'skill-upgrade', label: 'Skill Upgrade', count: 345 },
        { value: 'career-change', label: 'Career Change', count: 156 }
      ]
    }
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-secondary/50 backdrop-blur-sm z-40"
          onClick={onToggle}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed lg:sticky top-0 left-0 h-screen lg:h-auto bg-background border-r border-border z-50 
        transition-transform duration-300 ease-out w-80 lg:w-full
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full lg:h-auto">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-border lg:border-none">
            <div className="flex items-center space-x-3">
              <Icon name="Filter" size={20} className="text-primary" />
              <h2 className="text-lg font-semibold text-text-primary">Filters</h2>
            </div>
            <button
              onClick={onToggle}
              className="lg:hidden p-2 rounded-lg hover:bg-surface transition-colors duration-200"
            >
              <Icon name="X" size={20} className="text-text-secondary" />
            </button>
          </div>

          {/* Filter Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* Clear Filters */}
            <div className="flex justify-between items-center">
              <span className="text-sm text-text-secondary">
                {Object.values(filters).flat().length} filters applied
              </span>
              <Button
                variant="ghost"
                size="xs"
                onClick={onClearFilters}
                className="text-primary hover:text-primary-600"
              >
                Clear All
              </Button>
            </div>

            {/* Filter Sections */}
            {filterSections.map((section) => (
              <div key={section.id} className="space-y-3">
                <button
                  onClick={() => toggleSection(section.id)}
                  className="flex items-center justify-between w-full p-2 rounded-lg hover:bg-surface transition-colors duration-200"
                >
                  <div className="flex items-center space-x-2">
                    <Icon name={section.icon} size={16} className="text-primary" />
                    <span className="font-medium text-text-primary">{section.title}</span>
                  </div>
                  <Icon 
                    name={expandedSections[section.id] ? 'ChevronUp' : 'ChevronDown'} 
                    size={16} 
                    className="text-text-secondary" 
                  />
                </button>

                {expandedSections[section.id] && (
                  <div className="space-y-2 pl-6">
                    {section.options.map((option) => (
                      <label
                        key={option.value}
                        className="flex items-center justify-between cursor-pointer group"
                      >
                        <div className="flex items-center space-x-3">
                          <input
                            type="checkbox"
                            checked={filters[section.id]?.includes(option.value) || false}
                            onChange={(e) => {
                              const currentFilters = filters[section.id] || [];
                              const newFilters = e.target.checked
                                ? [...currentFilters, option.value]
                                : currentFilters.filter(f => f !== option.value);
                              onFilterChange(section.id, newFilters);
                            }}
                            className="w-4 h-4 text-primary border-border rounded focus:ring-primary focus:ring-2"
                          />
                          <span className="text-sm text-text-secondary group-hover:text-text-primary transition-colors duration-200">
                            {option.label}
                          </span>
                        </div>
                        <span className="text-xs text-text-muted">
                          {option.count}
                        </span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Price Range */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Icon name="DollarSign" size={16} className="text-primary" />
                <span className="font-medium text-text-primary">Price Range</span>
              </div>
              <div className="space-y-3 pl-6">
                <div className="flex items-center space-x-3">
                  <input
                    type="range"
                    min="0"
                    max="500"
                    value={filters.priceRange?.[0] || 0}
                    onChange={(e) => onFilterChange('priceRange', [parseInt(e.target.value), filters.priceRange?.[1] || 500])}
                    className="flex-1 h-2 bg-surface rounded-lg appearance-none cursor-pointer"
                  />
                </div>
                <div className="flex items-center justify-between text-sm text-text-secondary">
                  <span>${filters.priceRange?.[0] || 0}</span>
                  <span>${filters.priceRange?.[1] || 500}+</span>
                </div>
              </div>
            </div>
          </div>

          {/* Apply Button (Mobile) */}
          <div className="lg:hidden p-6 border-t border-border">
            <Button
              variant="primary"
              fullWidth
              onClick={onToggle}
              className="btn-flow"
            >
              Apply Filters
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default FilterSidebar;