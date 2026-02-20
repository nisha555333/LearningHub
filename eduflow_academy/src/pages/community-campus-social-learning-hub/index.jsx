import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import CommunityHeader from './components/CommunityHeader';
import CommunityNavigation from './components/CommunityNavigation';
import CommunityFeed from './components/CommunityFeed';
import CommunitySidebar from './components/CommunitySidebar';
import CreatePostModal from './components/CreatePostModal';

const CommunityCampusSocialLearningHub = () => {
  const [activeTab, setActiveTab] = useState('feed');
  const [searchValue, setSearchValue] = useState('');
  const [isCreatePostModalOpen, setIsCreatePostModalOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'Community Campus - EduFlow Academy';
  }, []);

  const handleSearchChange = (value) => {
    setSearchValue(value);
    // Implement search functionality
    console.log('Search:', value);
  };

  const handleCreatePost = () => {
    setIsCreatePostModalOpen(true);
  };

  const handlePostSubmit = (postData) => {
    // Handle post submission
    console.log('New post:', postData);
    // In a real app, this would make an API call
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    // Implement tab-specific content loading
    console.log('Active tab:', tabId);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'feed':
        return <CommunityFeed />;
      case 'discussions':
        return (
          <div className="bg-background border border-border rounded-lg p-8 text-center">
            <h3 className="text-lg font-semibold text-text-primary mb-2">Discussions</h3>
            <p className="text-text-secondary">Browse topic-based conversations and join the discussion.</p>
          </div>
        );
      case 'study-groups':
        return (
          <div className="bg-background border border-border rounded-lg p-8 text-center">
            <h3 className="text-lg font-semibold text-text-primary mb-2">Study Groups</h3>
            <p className="text-text-secondary">Find and join collaborative learning groups.</p>
          </div>
        );
      case 'mentorship':
        return (
          <div className="bg-background border border-border rounded-lg p-8 text-center">
            <h3 className="text-lg font-semibold text-text-primary mb-2">Mentorship</h3>
            <p className="text-text-secondary">Connect with mentors and mentees for guided learning.</p>
          </div>
        );
      case 'projects':
        return (
          <div className="bg-background border border-border rounded-lg p-8 text-center">
            <h3 className="text-lg font-semibold text-text-primary mb-2">Projects</h3>
            <p className="text-text-secondary">Collaborate on projects and build your portfolio.</p>
          </div>
        );
      case 'events':
        return (
          <div className="bg-background border border-border rounded-lg p-8 text-center">
            <h3 className="text-lg font-semibold text-text-primary mb-2">Events</h3>
            <p className="text-text-secondary">Join live sessions, webinars, and community meetups.</p>
          </div>
        );
      case 'resources':
        return (
          <div className="bg-background border border-border rounded-lg p-8 text-center">
            <h3 className="text-lg font-semibold text-text-primary mb-2">Resources</h3>
            <p className="text-text-secondary">Access shared learning materials and study guides.</p>
          </div>
        );
      default:
        return <CommunityFeed />;
    }
  };

  return (
    <div className="min-h-screen bg-background-secondary">
      <Header />
      
      <div className="pt-16 lg:pt-20">
        <CommunityHeader
          searchValue={searchValue}
          onSearchChange={handleSearchChange}
          onCreatePost={handleCreatePost}
        />
        
        <CommunityNavigation
          activeTab={activeTab}
          onTabChange={handleTabChange}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-3">
              {renderTabContent()}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-32">
                <CommunitySidebar />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Create Post Modal */}
      <CreatePostModal
        isOpen={isCreatePostModalOpen}
        onClose={() => setIsCreatePostModalOpen(false)}
        onSubmit={handlePostSubmit}
      />
    </div>
  );
};

export default CommunityCampusSocialLearningHub;