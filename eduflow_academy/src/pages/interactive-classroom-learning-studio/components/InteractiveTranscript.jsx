import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const InteractiveTranscript = ({ 
  transcript, 
  currentTime, 
  onSeekTo, 
  searchQuery, 
  onSearchChange,
  isVisible,
  onToggleVisibility 
}) => {
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const [autoScroll, setAutoScroll] = useState(true);
  const transcriptRef = useRef(null);
  const activeItemRef = useRef(null);

  // Mock transcript data with timestamps
  const mockTranscript = [
    {
      id: 1,
      startTime: 0,
      endTime: 15,
      speaker: "Dr. Sarah Chen",
      text: "Welcome to Advanced React Patterns. In this lesson, we\'ll explore compound components and how they can make your React applications more flexible and maintainable."
    },
    {
      id: 2,
      startTime: 15,
      endTime: 35,
      speaker: "Dr. Sarah Chen",
      text: "Let's start by understanding what compound components are. Think of them as components that work together to form a complete interface, much like HTML form elements."
    },
    {
      id: 3,
      startTime: 35,
      endTime: 55,
      speaker: "Dr. Sarah Chen",
      text: "The beauty of compound components lies in their flexibility. They allow users to compose interfaces in ways that feel natural and intuitive."
    },
    {
      id: 4,
      startTime: 55,
      endTime: 75,
      speaker: "Dr. Sarah Chen",
      text: "Here's a practical example. Instead of passing dozens of props to a single component, we can create multiple components that share state implicitly."
    },
    {
      id: 5,
      startTime: 75,
      endTime: 95,
      speaker: "Dr. Sarah Chen",
      text: "This pattern is used extensively in popular libraries like React Router, where Route, Link, and Switch components work together seamlessly."
    },
    {
      id: 6,
      startTime: 95,
      endTime: 115,
      speaker: "Dr. Sarah Chen",
      text: "Now, let\'s implement our first compound component. We\'ll create a Modal system that demonstrates these principles in action."
    }
  ];

  const transcriptData = transcript || mockTranscript;

  // Find current active transcript item
  useEffect(() => {
    const activeIndex = transcriptData.findIndex(
      item => currentTime >= item.startTime && currentTime < item.endTime
    );
    setHighlightedIndex(activeIndex);
  }, [currentTime, transcriptData]);

  // Auto-scroll to active item
  useEffect(() => {
    if (autoScroll && highlightedIndex >= 0 && activeItemRef.current) {
      activeItemRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
    }
  }, [highlightedIndex, autoScroll]);

  const handleSeek = (startTime) => {
    onSeekTo(startTime);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const filteredTranscript = transcriptData.filter(item =>
    item.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.speaker.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!isVisible) return null;

  return (
    <div className="bg-background border border-border rounded-lg h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <Icon name="FileText" size={20} className="text-primary" />
          <h3 className="font-semibold text-text-primary">Interactive Transcript</h3>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setAutoScroll(!autoScroll)}
            className={autoScroll ? 'text-primary' : 'text-text-secondary'}
          >
            <Icon name="Navigation" size={16} />
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggleVisibility}
            className="text-text-secondary hover:text-text-primary"
          >
            <Icon name="X" size={16} />
          </Button>
        </div>
      </div>

      {/* Search */}
      <div className="p-4 border-b border-border">
        <div className="relative">
          <Icon 
            name="Search" 
            size={16} 
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-muted" 
          />
          <input
            type="text"
            placeholder="Search transcript..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-border rounded-lg bg-background text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
      </div>

      {/* Transcript Content */}
      <div 
        ref={transcriptRef}
        className="flex-1 overflow-y-auto p-4 space-y-4"
      >
        {filteredTranscript.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="Search" size={48} className="text-text-muted mx-auto mb-4" />
            <p className="text-text-muted">No results found for "{searchQuery}"</p>
          </div>
        ) : (
          filteredTranscript.map((item, index) => (
            <div
              key={item.id}
              ref={highlightedIndex === transcriptData.indexOf(item) ? activeItemRef : null}
              className={`group cursor-pointer p-3 rounded-lg transition-all duration-200 ${
                highlightedIndex === transcriptData.indexOf(item)
                  ? 'bg-primary-50 border border-primary-200 shadow-sm'
                  : 'hover:bg-surface border border-transparent'
              }`}
              onClick={() => handleSeek(item.startTime)}
            >
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${
                    highlightedIndex === transcriptData.indexOf(item)
                      ? 'bg-primary text-white' :'bg-surface text-text-muted group-hover:bg-primary-100 group-hover:text-primary'
                  }`}>
                    <Icon name="Play" size={12} />
                  </div>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-primary">
                      {item.speaker}
                    </span>
                    <span className={`text-xs font-mono ${
                      highlightedIndex === transcriptData.indexOf(item)
                        ? 'text-primary' :'text-text-muted'
                    }`}>
                      {formatTime(item.startTime)}
                    </span>
                  </div>
                  
                  <p className={`text-sm leading-relaxed ${
                    highlightedIndex === transcriptData.indexOf(item)
                      ? 'text-text-primary font-medium' :'text-text-secondary'
                  }`}>
                    {searchQuery ? (
                      item.text.split(new RegExp(`(${searchQuery})`, 'gi')).map((part, i) =>
                        part.toLowerCase() === searchQuery.toLowerCase() ? (
                          <mark key={i} className="bg-accent-200 text-accent-800 px-1 rounded">
                            {part}
                          </mark>
                        ) : part
                      )
                    ) : (
                      item.text
                    )}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer Stats */}
      <div className="p-4 border-t border-border bg-surface">
        <div className="flex items-center justify-between text-xs text-text-muted">
          <span>{filteredTranscript.length} segments</span>
          <span>Auto-scroll: {autoScroll ? 'On' : 'Off'}</span>
        </div>
      </div>
    </div>
  );
};

export default InteractiveTranscript;