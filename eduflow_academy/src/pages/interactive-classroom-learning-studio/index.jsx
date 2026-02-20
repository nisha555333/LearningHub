import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Header from '../../components/ui/Header';

// Import all components
import VideoPlayer from './components/VideoPlayer';
import InteractiveTranscript from './components/InteractiveTranscript';
import NoteTakingPanel from './components/NoteTakingPanel';
import CourseOutline from './components/CourseOutline';
import ProgressTracker from './components/ProgressTracker';
import InteractiveQuiz from './components/InteractiveQuiz';
import StudyGroupPanel from './components/StudyGroupPanel';

const InteractiveClassroomLearningStudio = () => {
  const navigate = useNavigate();
  
  // Video state
  const [currentTime, setCurrentTime] = useState(45);
  const [duration, setDuration] = useState(900); // 15 minutes
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [quality, setQuality] = useState('720p');
  const [showSubtitles, setShowSubtitles] = useState(true);
  
  // Panel visibility states
  const [showTranscript, setShowTranscript] = useState(true);
  const [showNotes, setShowNotes] = useState(true);
  const [showOutline, setShowOutline] = useState(true);
  const [showProgress, setShowProgress] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [showStudyGroup, setShowStudyGroup] = useState(false);
  
  // Learning state
  const [completionPercentage, setCompletionPercentage] = useState(35);
  const [streakCount, setStreakCount] = useState(5);
  const [transcriptSearch, setTranscriptSearch] = useState('');
  const [isTheaterMode, setIsTheaterMode] = useState(false);

  // Mock current lesson data
  const currentLesson = {
    id: 2,
    title: "Compound Components Deep Dive",
    description: "Learn how to build flexible and reusable compound components in React",
    instructor: "Dr. Sarah Chen",
    duration: 900,
    videoUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4"
  };

  // Mock subtitles
  const currentSubtitles = "Compound components allow for flexible API design by sharing state implicitly between related components, making the interface more intuitive and composable.";

  // Update completion percentage based on current time
  useEffect(() => {
    const newPercentage = (currentTime / duration) * 100;
    setCompletionPercentage(newPercentage);
  }, [currentTime, duration]);

  // Handle video controls
  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleTimeUpdate = (newTime) => {
    setCurrentTime(newTime);
  };

  const handleSpeedChange = (speed) => {
    setPlaybackSpeed(speed);
  };

  const handleQualityChange = (newQuality) => {
    setQuality(newQuality);
  };

  const handleSubtitleToggle = () => {
    setShowSubtitles(!showSubtitles);
  };

  // Handle transcript interactions
  const handleTranscriptSeek = (time) => {
    setCurrentTime(time);
  };

  const handleTranscriptSearch = (query) => {
    setTranscriptSearch(query);
  };

  // Handle note taking
  const handleSaveNote = (note) => {
    console.log('Note saved:', note);
  };

  // Handle course navigation
  const handleLessonSelect = (lessonId) => {
    console.log('Navigate to lesson:', lessonId);
  };

  // Handle quiz
  const handleQuizComplete = (results) => {
    console.log('Quiz completed:', results);
    setShowQuiz(false);
  };

  // Handle study group
  const handleSyncRequest = (time) => {
    setCurrentTime(time);
  };

  // Handle milestone celebrations
  const handleMilestoneReached = (milestone) => {
    console.log('Milestone reached:', milestone);
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      
      switch (e.key) {
        case ' ':
          e.preventDefault();
          handlePlayPause();
          break;
        case 'ArrowLeft':
          e.preventDefault();
          setCurrentTime(Math.max(0, currentTime - 10));
          break;
        case 'ArrowRight':
          e.preventDefault();
          setCurrentTime(Math.min(duration, currentTime + 10));
          break;
        case 'f':
          e.preventDefault();
          setIsTheaterMode(!isTheaterMode);
          break;
        case 't':
          e.preventDefault();
          setShowTranscript(!showTranscript);
          break;
        case 'n':
          e.preventDefault();
          setShowNotes(!showNotes);
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentTime, duration, isPlaying, isTheaterMode, showTranscript, showNotes]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="pt-16 lg:pt-20">
        <div className={`transition-all duration-300 ${
          isTheaterMode ? 'fixed inset-0 z-40 bg-secondary-900' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6'
        }`}>
          {/* Theater Mode Header */}
          {isTheaterMode && (
            <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsTheaterMode(false)}
                  className="text-white hover:bg-white/20"
                >
                  <Icon name="X" size={20} />
                </Button>
                <h1 className="text-white font-semibold">{currentLesson.title}</h1>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowQuiz(true)}
                  className="text-white hover:bg-white/20"
                >
                  <Icon name="HelpCircle" size={18} />
                  Quiz
                </Button>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowStudyGroup(true)}
                  className="text-white hover:bg-white/20"
                >
                  <Icon name="Users" size={18} />
                  Study Group
                </Button>
              </div>
            </div>
          )}

          <div className={`grid gap-6 ${
            isTheaterMode 
              ? 'grid-cols-1 h-full' :'grid-cols-1 lg:grid-cols-4 xl:grid-cols-5'
          }`}>
            {/* Main Content Area */}
            <div className={`space-y-6 ${
              isTheaterMode ? 'col-span-1 h-full' : 'lg:col-span-3 xl:col-span-4'
            }`}>
              {/* Lesson Header */}
              {!isTheaterMode && (
                <div className="bg-background border border-border rounded-lg p-6 shadow-flow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => navigate('/course-catalog-discovery-engine')}
                          className="text-text-secondary hover:text-primary"
                        >
                          <Icon name="ArrowLeft" size={16} />
                          Back to Course
                        </Button>
                      </div>
                      
                      <h1 className="text-2xl lg:text-3xl font-bold text-text-primary mb-2">
                        {currentLesson.title}
                      </h1>
                      <p className="text-text-secondary mb-4">{currentLesson.description}</p>
                      
                      <div className="flex items-center space-x-6 text-sm text-text-muted">
                        <div className="flex items-center space-x-2">
                          <Icon name="User" size={16} />
                          <span>{currentLesson.instructor}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Icon name="Clock" size={16} />
                          <span>{Math.floor(duration / 60)} minutes</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Icon name="BarChart3" size={16} />
                          <span>{Math.round(completionPercentage)}% complete</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setIsTheaterMode(true)}
                      >
                        <Icon name="Maximize2" size={16} />
                        Theater Mode
                      </Button>
                      
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => setShowQuiz(true)}
                        className="btn-flow"
                      >
                        <Icon name="HelpCircle" size={16} />
                        Take Quiz
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* Video Player */}
              <div className={isTheaterMode ? 'h-full' : ''}>
                <VideoPlayer
                  videoUrl={currentLesson.videoUrl}
                  title={currentLesson.title}
                  duration={duration}
                  currentTime={currentTime}
                  onTimeUpdate={handleTimeUpdate}
                  onProgress={setCompletionPercentage}
                  isPlaying={isPlaying}
                  onPlayPause={handlePlayPause}
                  playbackSpeed={playbackSpeed}
                  onSpeedChange={handleSpeedChange}
                  quality={quality}
                  onQualityChange={handleQualityChange}
                  subtitles={currentSubtitles}
                  showSubtitles={showSubtitles}
                  onSubtitleToggle={handleSubtitleToggle}
                />
              </div>

              {/* Interactive Elements Bar */}
              {!isTheaterMode && (
                <div className="bg-background border border-border rounded-lg p-4 shadow-flow">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Button
                        variant={showTranscript ? "primary" : "outline"}
                        size="sm"
                        onClick={() => setShowTranscript(!showTranscript)}
                      >
                        <Icon name="FileText" size={16} />
                        Transcript
                      </Button>
                      
                      <Button
                        variant={showNotes ? "primary" : "outline"}
                        size="sm"
                        onClick={() => setShowNotes(!showNotes)}
                      >
                        <Icon name="PenTool" size={16} />
                        Notes
                      </Button>
                      
                      <Button
                        variant={showOutline ? "primary" : "outline"}
                        size="sm"
                        onClick={() => setShowOutline(!showOutline)}
                      >
                        <Icon name="List" size={16} />
                        Outline
                      </Button>
                      
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setShowStudyGroup(true)}
                      >
                        <Icon name="Users" size={16} />
                        Study Group
                      </Button>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowProgress(!showProgress)}
                        className="text-text-secondary hover:text-primary"
                      >
                        <Icon name="BarChart3" size={16} />
                        Progress
                      </Button>
                      
                      <div className="w-px h-6 bg-border"></div>
                      
                      <span className="text-sm text-text-muted">
                        Shortcuts: Space (play/pause), ← → (seek), T (transcript), N (notes)
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            {!isTheaterMode && (
              <div className="lg:col-span-1 space-y-6">
                {/* Progress Tracker */}
                {showProgress && (
                  <ProgressTracker
                    currentTime={currentTime}
                    duration={duration}
                    completionPercentage={completionPercentage}
                    streakCount={streakCount}
                    onMilestoneReached={handleMilestoneReached}
                  />
                )}

                {/* Course Outline */}
                <CourseOutline
                  currentLessonId={currentLesson.id}
                  onLessonSelect={handleLessonSelect}
                  isVisible={showOutline}
                  onToggleVisibility={() => setShowOutline(!showOutline)}
                />
              </div>
            )}
          </div>

          {/* Bottom Panels */}
          {!isTheaterMode && (
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Interactive Transcript */}
              {showTranscript && (
                <div className="h-96">
                  <InteractiveTranscript
                    currentTime={currentTime}
                    onSeekTo={handleTranscriptSeek}
                    searchQuery={transcriptSearch}
                    onSearchChange={handleTranscriptSearch}
                    isVisible={showTranscript}
                    onToggleVisibility={() => setShowTranscript(!showTranscript)}
                  />
                </div>
              )}

              {/* Note Taking Panel */}
              {showNotes && (
                <div className="h-96">
                  <NoteTakingPanel
                    currentTime={currentTime}
                    videoTitle={currentLesson.title}
                    onSaveNote={handleSaveNote}
                    isVisible={showNotes}
                    onToggleVisibility={() => setShowNotes(!showNotes)}
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Modals and Overlays */}
      <InteractiveQuiz
        isVisible={showQuiz}
        onQuizComplete={handleQuizComplete}
        onClose={() => setShowQuiz(false)}
      />

      <StudyGroupPanel
        isVisible={showStudyGroup}
        onToggleVisibility={() => setShowStudyGroup(!showStudyGroup)}
        currentTime={currentTime}
        onSyncRequest={handleSyncRequest}
      />

      {/* Floating Action Button for Mobile */}
      <div className="lg:hidden fixed bottom-6 right-6 z-30">
        <div className="flex flex-col space-y-3">
          <Button
            variant="primary"
            size="sm"
            onClick={() => setShowProgress(!showProgress)}
            className="rounded-full w-12 h-12 shadow-flow-lg"
          >
            <Icon name="BarChart3" size={20} />
          </Button>
          
          <Button
            variant="primary"
            size="sm"
            onClick={() => setShowStudyGroup(true)}
            className="rounded-full w-12 h-12 shadow-flow-lg"
          >
            <Icon name="Users" size={20} />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default InteractiveClassroomLearningStudio;