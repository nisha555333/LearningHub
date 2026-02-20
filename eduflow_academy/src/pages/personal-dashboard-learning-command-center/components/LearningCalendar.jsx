import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LearningCalendar = ({ events, onEventClick, onAddEvent }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const navigateMonth = (direction) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(currentDate.getMonth() + direction);
    setCurrentDate(newDate);
  };

  const isToday = (day) => {
    const today = new Date();
    return (
      day === today.getDate() &&
      currentDate.getMonth() === today.getMonth() &&
      currentDate.getFullYear() === today.getFullYear()
    );
  };

  const isSelected = (day) => {
    return (
      day === selectedDate.getDate() &&
      currentDate.getMonth() === selectedDate.getMonth() &&
      currentDate.getFullYear() === selectedDate.getFullYear()
    );
  };

  const hasEvents = (day) => {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return events.some(event => event.date === dateStr);
  };

  const getEventsForDay = (day) => {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return events.filter(event => event.date === dateStr);
  };

  const renderCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentDate);
    const firstDay = getFirstDayOfMonth(currentDate);
    const days = [];

    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="h-10"></div>);
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dayEvents = getEventsForDay(day);
      days.push(
        <button
          key={day}
          onClick={() => setSelectedDate(new Date(currentDate.getFullYear(), currentDate.getMonth(), day))}
          className={`
            h-10 w-10 rounded-lg text-sm font-medium transition-all duration-200 relative
            ${isToday(day) 
              ? 'bg-primary text-white shadow-sm' 
              : isSelected(day)
                ? 'bg-primary-100 text-primary' :'text-text-primary hover:bg-surface'
            }
            ${hasEvents(day) ? 'ring-2 ring-accent ring-opacity-50' : ''}
          `}
        >
          {day}
          {hasEvents(day) && (
            <div className="absolute bottom-0.5 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-accent rounded-full"></div>
          )}
        </button>
      );
    }

    return days;
  };

  const selectedDateEvents = getEventsForDay(selectedDate.getDate());

  return (
    <div className="bg-background rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
            <Icon name="Calendar" size={20} className="text-blue-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-text-primary">Learning Calendar</h2>
            <p className="text-sm text-text-secondary">Schedule and track your study sessions</p>
          </div>
        </div>
        
        <Button variant="primary" size="sm" iconName="Plus" onClick={onAddEvent}>
          Add Event
        </Button>
      </div>
      
      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => navigateMonth(-1)}
          className="p-2 rounded-lg text-text-secondary hover:text-primary hover:bg-surface transition-all duration-200"
        >
          <Icon name="ChevronLeft" size={20} />
        </button>
        
        <h3 className="text-lg font-semibold text-text-primary">
          {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
        </h3>
        
        <button
          onClick={() => navigateMonth(1)}
          className="p-2 rounded-lg text-text-secondary hover:text-primary hover:bg-surface transition-all duration-200"
        >
          <Icon name="ChevronRight" size={20} />
        </button>
      </div>
      
      {/* Calendar Grid */}
      <div className="mb-6">
        {/* Day headers */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div key={day} className="h-8 flex items-center justify-center text-xs font-medium text-text-secondary">
              {day}
            </div>
          ))}
        </div>
        
        {/* Calendar days */}
        <div className="grid grid-cols-7 gap-1">
          {renderCalendarDays()}
        </div>
      </div>
      
      {/* Selected Date Events */}
      <div>
        <h4 className="text-lg font-semibold text-text-primary mb-4">
          {selectedDate.toLocaleDateString('en-US', { 
            weekday: 'long', 
            month: 'long', 
            day: 'numeric' 
          })}
        </h4>
        
        {selectedDateEvents.length > 0 ? (
          <div className="space-y-3">
            {selectedDateEvents.map((event) => (
              <div
                key={event.id}
                onClick={() => onEventClick(event)}
                className="flex items-center space-x-3 p-3 bg-surface rounded-lg hover:bg-surface-secondary transition-colors duration-200 cursor-pointer group"
              >
                <div className={`w-3 h-3 rounded-full ${
                  event.type === 'course' ? 'bg-blue-500' :
                  event.type === 'assignment' ? 'bg-orange-500' :
                  event.type === 'exam'? 'bg-red-500' : 'bg-green-500'
                }`}></div>
                
                <div className="flex-1 min-w-0">
                  <h5 className="font-medium text-text-primary truncate group-hover:text-primary transition-colors duration-200">
                    {event.title}
                  </h5>
                  <div className="flex items-center space-x-4 mt-1">
                    <div className="flex items-center space-x-1">
                      <Icon name="Clock" size={14} className="text-text-muted" />
                      <span className="text-xs text-text-secondary">{event.time}</span>
                    </div>
                    {event.duration && (
                      <div className="flex items-center space-x-1">
                        <Icon name="Timer" size={14} className="text-text-muted" />
                        <span className="text-xs text-text-secondary">{event.duration}</span>
                      </div>
                    )}
                  </div>
                </div>
                
                <Icon name="ChevronRight" size={16} className="text-text-muted group-hover:text-primary transition-colors duration-200" />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-6">
            <Icon name="Calendar" size={32} className="text-text-muted mx-auto mb-2" />
            <p className="text-text-secondary">No events scheduled for this day</p>
            <Button variant="ghost" size="sm" className="mt-2" onClick={onAddEvent}>
              Add Event
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LearningCalendar;