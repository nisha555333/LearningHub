import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const SearchBar = ({ onSearch, onVoiceSearch, suggestions = [] }) => {
  const [query, setQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [selectedSuggestion, setSelectedSuggestion] = useState(-1);
  const inputRef = useRef(null);
  const suggestionsRef = useRef(null);

  const popularSearches = [
    "Web Development",
    "Data Science",
    "UX Design",
    "Digital Marketing",
    "Python Programming",
    "Machine Learning",
    "React Development",
    "Graphic Design"
  ];

  const smartSuggestions = [
    "Help me switch from marketing to UX design",
    "Best courses for career change to tech",
    "Learn programming with no experience",
    "Data analysis for beginners",
    "Advanced JavaScript techniques",
    "Project management certification"
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (suggestionsRef.current && !suggestionsRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    setShowSuggestions(value.length > 0);
    setSelectedSuggestion(-1);
  };

  const handleKeyDown = (e) => {
    if (!showSuggestions) return;

    const suggestionsList = query.length > 0 ? suggestions : [...smartSuggestions, ...popularSearches];

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedSuggestion(prev => 
          prev < suggestionsList.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedSuggestion(prev => prev > -1 ? prev - 1 : prev);
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedSuggestion >= 0) {
          const selectedQuery = suggestionsList[selectedSuggestion];
          setQuery(selectedQuery);
          onSearch(selectedQuery);
        } else {
          onSearch(query);
        }
        setShowSuggestions(false);
        break;
      case 'Escape':
        setShowSuggestions(false);
        setSelectedSuggestion(-1);
        break;
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion);
    onSearch(suggestion);
    setShowSuggestions(false);
    inputRef.current?.focus();
  };

  const handleVoiceSearch = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Voice search is not supported in your browser');
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    setIsListening(true);

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setQuery(transcript);
      onSearch(transcript);
      setIsListening(false);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
      setShowSuggestions(false);
    }
  };

  const filteredSuggestions = query.length > 0 
    ? suggestions.filter(s => s.toLowerCase().includes(query.toLowerCase()))
    : [];

  const displaySuggestions = query.length > 0 ? filteredSuggestions : [...smartSuggestions, ...popularSearches];

  return (
    <div className="relative w-full max-w-2xl mx-auto" ref={suggestionsRef}>
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative">
          <Icon 
            name="Search" 
            size={20} 
            className="absolute left-4 top-1/2 transform -translate-y-1/2 text-text-muted" 
          />
          <Input
            ref={inputRef}
            type="search"
            placeholder="Search courses or ask 'help me switch from marketing to UX design'..."
            value={query}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            onFocus={() => setShowSuggestions(true)}
            className="pl-12 pr-24 py-4 text-lg rounded-xl border-2 border-border focus:border-primary shadow-sm hover:shadow-md transition-all duration-200"
          />
          <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleVoiceSearch}
              disabled={isListening}
              className={`p-2 rounded-lg ${isListening ? 'text-error animate-pulse' : 'text-text-muted hover:text-primary'}`}
              iconName={isListening ? "MicOff" : "Mic"}
            />
            <Button
              type="submit"
              variant="primary"
              size="sm"
              className="px-4 py-2 rounded-lg btn-flow"
              disabled={!query.trim()}
            >
              Search
            </Button>
          </div>
        </div>
      </form>

      {/* Suggestions Dropdown */}
      {showSuggestions && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-background border border-border rounded-xl shadow-flow-lg z-50 max-h-96 overflow-y-auto">
          {displaySuggestions.length > 0 ? (
            <div className="py-2">
              {query.length === 0 && (
                <>
                  <div className="px-4 py-2 border-b border-border">
                    <h4 className="text-sm font-medium text-text-primary mb-2 flex items-center space-x-2">
                      <Icon name="Lightbulb" size={16} className="text-accent" />
                      <span>Smart Suggestions</span>
                    </h4>
                    {smartSuggestions.map((suggestion, index) => (
                      <button
                        key={`smart-${index}`}
                        onClick={() => handleSuggestionClick(suggestion)}
                        className={`w-full text-left px-2 py-2 rounded-lg text-sm transition-colors duration-200 ${
                          selectedSuggestion === index 
                            ? 'bg-primary-50 text-primary' :'text-text-secondary hover:bg-surface hover:text-text-primary'
                        }`}
                      >
                        <Icon name="MessageSquare" size={14} className="inline mr-2" />
                        {suggestion}
                      </button>
                    ))}
                  </div>
                  <div className="px-4 py-2">
                    <h4 className="text-sm font-medium text-text-primary mb-2 flex items-center space-x-2">
                      <Icon name="TrendingUp" size={16} className="text-primary" />
                      <span>Popular Searches</span>
                    </h4>
                    {popularSearches.map((search, index) => (
                      <button
                        key={`popular-${index}`}
                        onClick={() => handleSuggestionClick(search)}
                        className={`w-full text-left px-2 py-2 rounded-lg text-sm transition-colors duration-200 ${
                          selectedSuggestion === smartSuggestions.length + index 
                            ? 'bg-primary-50 text-primary' :'text-text-secondary hover:bg-surface hover:text-text-primary'
                        }`}
                      >
                        <Icon name="Search" size={14} className="inline mr-2" />
                        {search}
                      </button>
                    ))}
                  </div>
                </>
              )}

              {query.length > 0 && filteredSuggestions.map((suggestion, index) => (
                <button
                  key={`filtered-${index}`}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className={`w-full text-left px-4 py-3 text-sm transition-colors duration-200 flex items-center space-x-3 ${
                    selectedSuggestion === index 
                      ? 'bg-primary-50 text-primary' :'text-text-secondary hover:bg-surface hover:text-text-primary'
                  }`}
                >
                  <Icon name="Search" size={14} />
                  <span>{suggestion}</span>
                </button>
              ))}

              {query.length > 0 && filteredSuggestions.length === 0 && (
                <div className="px-4 py-8 text-center">
                  <Icon name="SearchX" size={32} className="text-text-muted mx-auto mb-2" />
                  <p className="text-text-muted">No suggestions found</p>
                  <p className="text-sm text-text-muted mt-1">Try a different search term</p>
                </div>
              )}
            </div>
          ) : (
            <div className="px-4 py-8 text-center">
              <Icon name="Search" size={32} className="text-text-muted mx-auto mb-2" />
              <p className="text-text-muted">Start typing to see suggestions</p>
            </div>
          )}
        </div>
      )}

      {/* Voice Search Indicator */}
      {isListening && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-error-50 border border-error-200 rounded-xl p-4 text-center">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-3 h-3 bg-error rounded-full animate-pulse"></div>
            <span className="text-error font-medium">Listening...</span>
          </div>
          <p className="text-sm text-error-600 mt-1">Speak your search query</p>
        </div>
      )}
    </div>
  );
};

export default SearchBar;