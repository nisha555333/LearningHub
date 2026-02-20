import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const NoteTakingPanel = ({ 
  currentTime, 
  videoTitle, 
  onSaveNote, 
  isVisible, 
  onToggleVisibility 
}) => {
  const [notes, setNotes] = useState([]);
  const [currentNote, setCurrentNote] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('timestamp');
  const textareaRef = useRef(null);

  // Mock existing notes
  const mockNotes = [
    {
      id: 1,
      content: "Compound components allow for flexible API design by sharing state implicitly between related components.",
      timestamp: 45,
      tags: ['react', 'patterns', 'api-design'],
      createdAt: new Date(Date.now() - 300000),
      isBookmarked: true
    },
    {
      id: 2,
      content: "Key benefit: Users can compose interfaces naturally without passing dozens of props to a single component.",
      timestamp: 78,
      tags: ['react', 'benefits', 'props'],
      createdAt: new Date(Date.now() - 180000),
      isBookmarked: false
    },
    {
      id: 3,
      content: "React Router is a great example - Route, Link, and Switch components work together seamlessly.",
      timestamp: 95,
      tags: ['react-router', 'example', 'real-world'],
      createdAt: new Date(Date.now() - 120000),
      isBookmarked: true
    }
  ];

  const availableTags = [
    'react', 'patterns', 'api-design', 'benefits', 'props', 
    'react-router', 'example', 'real-world', 'important', 'review'
  ];

  useEffect(() => {
    setNotes(mockNotes);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSaveNote = () => {
    if (!currentNote.trim()) return;

    const newNote = {
      id: Date.now(),
      content: currentNote.trim(),
      timestamp: currentTime,
      tags: selectedTags,
      createdAt: new Date(),
      isBookmarked: false
    };

    setNotes(prev => [newNote, ...prev]);
    setCurrentNote('');
    setSelectedTags([]);
    onSaveNote?.(newNote);
  };

  const handleDeleteNote = (noteId) => {
    setNotes(prev => prev.filter(note => note.id !== noteId));
  };

  const handleToggleBookmark = (noteId) => {
    setNotes(prev => prev.map(note => 
      note.id === noteId 
        ? { ...note, isBookmarked: !note.isBookmarked }
        : note
    ));
  };

  const handleTagToggle = (tag) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  const filteredNotes = notes
    .filter(note => 
      note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    )
    .sort((a, b) => {
      switch (sortBy) {
        case 'timestamp':
          return a.timestamp - b.timestamp;
        case 'recent':
          return b.createdAt - a.createdAt;
        case 'bookmarked':
          return b.isBookmarked - a.isBookmarked;
        default:
          return 0;
      }
    });

  if (!isVisible) return null;

  return (
    <div className="bg-background border border-border rounded-lg h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <Icon name="PenTool" size={20} className="text-primary" />
          <h3 className="font-semibold text-text-primary">Smart Notes</h3>
        </div>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggleVisibility}
          className="text-text-secondary hover:text-text-primary"
        >
          <Icon name="X" size={16} />
        </Button>
      </div>

      {/* Note Input */}
      <div className="p-4 border-b border-border space-y-3">
        <div className="relative">
          <textarea
            ref={textareaRef}
            value={currentNote}
            onChange={(e) => setCurrentNote(e.target.value)}
            placeholder="Take a note at this moment in the video..."
            className="w-full h-24 p-3 border border-border rounded-lg bg-background text-text-primary placeholder-text-muted resize-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
          <div className="absolute bottom-2 right-2 text-xs text-text-muted">
            @ {formatTime(currentTime)}
          </div>
        </div>

        {/* Tags */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-text-primary">Tags:</label>
          <div className="flex flex-wrap gap-2">
            {availableTags.map(tag => (
              <button
                key={tag}
                onClick={() => handleTagToggle(tag)}
                className={`px-2 py-1 rounded-full text-xs font-medium transition-colors duration-200 ${
                  selectedTags.includes(tag)
                    ? 'bg-primary text-white' :'bg-surface text-text-secondary hover:bg-primary-50 hover:text-primary'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={handleSaveNote}
          disabled={!currentNote.trim()}
          className="w-full"
        >
          <Icon name="Plus" size={16} />
          Save Note
        </Button>
      </div>

      {/* Search and Sort */}
      <div className="p-4 border-b border-border space-y-3">
        <Input
          type="search"
          placeholder="Search notes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full"
        />
        
        <div className="flex items-center justify-between">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="text-sm border border-border rounded-lg px-3 py-1 bg-background text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="timestamp">By Timestamp</option>
            <option value="recent">Most Recent</option>
            <option value="bookmarked">Bookmarked First</option>
          </select>
          
          <span className="text-xs text-text-muted">
            {filteredNotes.length} notes
          </span>
        </div>
      </div>

      {/* Notes List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {filteredNotes.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="FileText" size={48} className="text-text-muted mx-auto mb-4" />
            <p className="text-text-muted mb-2">No notes yet</p>
            <p className="text-sm text-text-muted">Start taking notes to build your knowledge base</p>
          </div>
        ) : (
          filteredNotes.map(note => (
            <div
              key={note.id}
              className="group bg-surface rounded-lg p-3 hover:shadow-sm transition-all duration-200 border border-transparent hover:border-border"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-mono text-primary bg-primary-50 px-2 py-1 rounded">
                    {formatTime(note.timestamp)}
                  </span>
                  {note.isBookmarked && (
                    <Icon name="Bookmark" size={12} className="text-accent fill-current" />
                  )}
                </div>
                
                <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <Button
                    variant="ghost"
                    size="xs"
                    onClick={() => handleToggleBookmark(note.id)}
                    className={note.isBookmarked ? 'text-accent' : 'text-text-muted'}
                  >
                    <Icon name="Bookmark" size={14} />
                  </Button>
                  
                  <Button
                    variant="ghost"
                    size="xs"
                    onClick={() => handleDeleteNote(note.id)}
                    className="text-error hover:text-error"
                  >
                    <Icon name="Trash2" size={14} />
                  </Button>
                </div>
              </div>

              <p className="text-sm text-text-primary leading-relaxed mb-3">
                {searchQuery ? (
                  note.content.split(new RegExp(`(${searchQuery})`, 'gi')).map((part, i) =>
                    part.toLowerCase() === searchQuery.toLowerCase() ? (
                      <mark key={i} className="bg-accent-200 text-accent-800 px-1 rounded">
                        {part}
                      </mark>
                    ) : part
                  )
                ) : (
                  note.content
                )}
              </p>

              {note.tags.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {note.tags.map(tag => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 bg-primary-50 text-primary text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Export Options */}
      <div className="p-4 border-t border-border">
        <Button
          variant="outline"
          size="sm"
          className="w-full"
        >
          <Icon name="Download" size={16} />
          Export Notes
        </Button>
      </div>
    </div>
  );
};

export default NoteTakingPanel;