import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const CreatePostModal = ({ isOpen, onClose, onSubmit }) => {
  const [postData, setPostData] = useState({
    type: 'discussion',
    title: '',
    content: '',
    category: '',
    tags: [],
    attachments: []
  });
  const [currentTag, setCurrentTag] = useState('');

  const postTypes = [
    { id: 'discussion', name: 'Discussion', icon: 'MessageSquare', description: 'Start a conversation' },
    { id: 'question', name: 'Question', icon: 'HelpCircle', description: 'Ask for help' },
    { id: 'project', name: 'Project', icon: 'FolderOpen', description: 'Share a project' },
    { id: 'achievement', name: 'Achievement', icon: 'Award', description: 'Celebrate success' },
    { id: 'resource', name: 'Resource', icon: 'BookOpen', description: 'Share learning materials' }
  ];

  const categories = [
    'Web Development',
    'Data Science',
    'Machine Learning',
    'Mobile Development',
    'UI/UX Design',
    'DevOps',
    'Cybersecurity',
    'Game Development',
    'Blockchain',
    'General'
  ];

  const handleInputChange = (field, value) => {
    setPostData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAddTag = () => {
    if (currentTag.trim() && !postData.tags.includes(currentTag.trim())) {
      setPostData(prev => ({
        ...prev,
        tags: [...prev.tags, currentTag.trim()]
      }));
      setCurrentTag('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setPostData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (postData.title.trim() && postData.content.trim()) {
      onSubmit(postData);
      setPostData({
        type: 'discussion',
        title: '',
        content: '',
        category: '',
        tags: [],
        attachments: []
      });
      setCurrentTag('');
      onClose();
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAddTag();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-secondary/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-background rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-text-primary">Create New Post</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface transition-colors duration-200"
          >
            <Icon name="X" size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Post Type Selection */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-3">Post Type</label>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
              {postTypes.map((type) => (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => handleInputChange('type', type.id)}
                  className={`p-3 rounded-lg border text-left transition-all duration-200 ${
                    postData.type === type.id
                      ? 'border-primary bg-primary-50 text-primary' :'border-border hover:border-primary-300 hover:bg-surface'
                  }`}
                >
                  <div className="flex items-center space-x-2 mb-1">
                    <Icon name={type.icon} size={18} />
                    <span className="font-medium text-sm">{type.name}</span>
                  </div>
                  <p className="text-xs opacity-75">{type.description}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">Title *</label>
            <Input
              type="text"
              placeholder="What's your post about?"
              value={postData.title}
              onChange={(e) => handleInputChange('title', e.target.value)}
              className="w-full"
              required
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">Category</label>
            <select
              value={postData.category}
              onChange={(e) => handleInputChange('category', e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-border bg-background text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
            >
              <option value="">Select a category</option>
              {categories.map((category) => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          {/* Content */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">Content *</label>
            <textarea
              placeholder="Share your thoughts, ask questions, or provide details..."
              value={postData.content}
              onChange={(e) => handleInputChange('content', e.target.value)}
              rows={6}
              className="w-full px-4 py-3 rounded-lg border border-border bg-background text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 resize-vertical"
              required
            />
          </div>

          {/* Tags */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">Tags</label>
            <div className="flex flex-wrap gap-2 mb-2">
              {postData.tags.map((tag, index) => (
                <span
                  key={index}
                  className="inline-flex items-center space-x-1 px-3 py-1 bg-primary-50 text-primary rounded-full text-sm"
                >
                  <span>#{tag}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(tag)}
                    className="text-primary hover:text-primary-700 transition-colors duration-200"
                  >
                    <Icon name="X" size={14} />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex space-x-2">
              <Input
                type="text"
                placeholder="Add tags (press Enter)"
                value={currentTag}
                onChange={(e) => setCurrentTag(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1"
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleAddTag}
                disabled={!currentTag.trim()}
              >
                Add
              </Button>
            </div>
          </div>

          {/* Attachments */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">Attachments</label>
            <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary-300 transition-colors duration-200">
              <Icon name="Upload" size={24} className="text-text-muted mx-auto mb-2" />
              <p className="text-sm text-text-secondary mb-2">Drag and drop files here, or click to browse</p>
              <Button type="button" variant="outline" size="sm">
                Choose Files
              </Button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-border">
            <div className="flex items-center space-x-4">
              <button
                type="button"
                className="flex items-center space-x-2 text-sm text-text-muted hover:text-primary transition-colors duration-200"
              >
                <Icon name="Image" size={18} />
                <span>Add Image</span>
              </button>
              <button
                type="button"
                className="flex items-center space-x-2 text-sm text-text-muted hover:text-primary transition-colors duration-200"
              >
                <Icon name="Link" size={18} />
                <span>Add Link</span>
              </button>
              <button
                type="button"
                className="flex items-center space-x-2 text-sm text-text-muted hover:text-primary transition-colors duration-200"
              >
                <Icon name="Code" size={18} />
                <span>Code Block</span>
              </button>
            </div>
            <div className="flex items-center space-x-3">
              <Button type="button" variant="ghost" onClick={onClose}>
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                disabled={!postData.title.trim() || !postData.content.trim()}
                className="btn-flow"
              >
                Publish Post
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePostModal;