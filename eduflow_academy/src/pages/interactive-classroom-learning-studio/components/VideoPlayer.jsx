import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const VideoPlayer = ({ 
  videoUrl, 
  title, 
  duration, 
  currentTime, 
  onTimeUpdate, 
  onProgress,
  isPlaying,
  onPlayPause,
  playbackSpeed,
  onSpeedChange,
  quality,
  onQualityChange,
  subtitles,
  showSubtitles,
  onSubtitleToggle
}) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isTheaterMode, setIsTheaterMode] = useState(false);
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const controlsTimeoutRef = useRef(null);

  const speedOptions = [0.5, 0.75, 1, 1.25, 1.5, 2];
  const qualityOptions = ['360p', '480p', '720p', '1080p'];

  useEffect(() => {
    const handleMouseMove = () => {
      setShowControls(true);
      clearTimeout(controlsTimeoutRef.current);
      controlsTimeoutRef.current = setTimeout(() => {
        if (isPlaying) setShowControls(false);
      }, 3000);
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
      return () => {
        container.removeEventListener('mousemove', handleMouseMove);
        clearTimeout(controlsTimeoutRef.current);
      };
    }
  }, [isPlaying]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSeek = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    const newTime = percent * duration;
    onTimeUpdate(newTime);
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    setIsMuted(newVolume === 0);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const toggleTheaterMode = () => {
    setIsTheaterMode(!isTheaterMode);
  };

  return (
    <div 
      ref={containerRef}
      className={`relative bg-secondary-900 rounded-lg overflow-hidden transition-all duration-300 ${
        isTheaterMode ? 'fixed inset-0 z-50 rounded-none' : 'aspect-video'
      }`}
    >
      {/* Video Element */}
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        src={videoUrl}
        poster="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=450&fit=crop"
      />

      {/* Subtitles Overlay */}
      {showSubtitles && subtitles && (
        <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 bg-secondary-900/90 text-white px-4 py-2 rounded-lg text-center max-w-2xl">
          <p className="text-sm leading-relaxed">{subtitles}</p>
        </div>
      )}

      {/* Controls Overlay */}
      <div 
        className={`absolute inset-0 bg-gradient-to-t from-secondary-900/80 via-transparent to-transparent transition-opacity duration-300 ${
          showControls ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* Top Controls */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <h3 className="text-white font-semibold text-lg truncate max-w-md">{title}</h3>
            <div className="bg-primary-600 text-white px-2 py-1 rounded text-xs font-medium">
              LIVE
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleTheaterMode}
              className="text-white hover:bg-white/20"
            >
              <Icon name={isTheaterMode ? "Minimize2" : "Maximize2"} size={18} />
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleFullscreen}
              className="text-white hover:bg-white/20"
            >
              <Icon name={isFullscreen ? "Minimize" : "Maximize"} size={18} />
            </Button>
          </div>
        </div>

        {/* Center Play Button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <Button
            variant="ghost"
            size="lg"
            onClick={onPlayPause}
            className="text-white hover:bg-white/20 w-16 h-16 rounded-full"
          >
            <Icon name={isPlaying ? "Pause" : "Play"} size={32} />
          </Button>
        </div>

        {/* Bottom Controls */}
        <div className="absolute bottom-0 left-0 right-0 p-4 space-y-3">
          {/* Progress Bar */}
          <div className="relative">
            <div 
              className="w-full h-2 bg-white/20 rounded-full cursor-pointer"
              onClick={handleSeek}
            >
              <div 
                className="h-full bg-primary-500 rounded-full relative"
                style={{ width: `${(currentTime / duration) * 100}%` }}
              >
                <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-primary-500 rounded-full shadow-lg"></div>
              </div>
            </div>
          </div>

          {/* Control Buttons */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={onPlayPause}
                className="text-white hover:bg-white/20"
              >
                <Icon name={isPlaying ? "Pause" : "Play"} size={20} />
              </Button>

              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={toggleMute}
                  className="text-white hover:bg-white/20"
                >
                  <Icon name={isMuted ? "VolumeX" : "Volume2"} size={18} />
                </Button>
                
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  className="w-20 h-1 bg-white/20 rounded-lg appearance-none slider"
                />
              </div>

              <span className="text-white text-sm font-medium">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>
            </div>

            <div className="flex items-center space-x-2">
              {/* Playback Speed */}
              <div className="relative group">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-white/20"
                >
                  <span className="text-sm font-medium">{playbackSpeed}x</span>
                </Button>
                
                <div className="absolute bottom-full right-0 mb-2 bg-secondary-800 rounded-lg p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none group-hover:pointer-events-auto">
                  <div className="space-y-1">
                    {speedOptions.map(speed => (
                      <button
                        key={speed}
                        onClick={() => onSpeedChange(speed)}
                        className={`block w-full text-left px-3 py-1 rounded text-sm transition-colors duration-200 ${
                          speed === playbackSpeed 
                            ? 'bg-primary-600 text-white' :'text-white hover:bg-white/10'
                        }`}
                      >
                        {speed}x
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quality Settings */}
              <div className="relative group">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-white/20"
                >
                  <Icon name="Settings" size={18} />
                </Button>
                
                <div className="absolute bottom-full right-0 mb-2 bg-secondary-800 rounded-lg p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none group-hover:pointer-events-auto">
                  <div className="space-y-1 min-w-24">
                    {qualityOptions.map(q => (
                      <button
                        key={q}
                        onClick={() => onQualityChange(q)}
                        className={`block w-full text-left px-3 py-1 rounded text-sm transition-colors duration-200 ${
                          q === quality 
                            ? 'bg-primary-600 text-white' :'text-white hover:bg-white/10'
                        }`}
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Subtitles */}
              <Button
                variant="ghost"
                size="sm"
                onClick={onSubtitleToggle}
                className={`text-white hover:bg-white/20 ${showSubtitles ? 'bg-white/20' : ''}`}
              >
                <Icon name="Subtitles" size={18} />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Loading Overlay */}
      <div className="absolute inset-0 flex items-center justify-center bg-secondary-900/50 opacity-0 pointer-events-none">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    </div>
  );
};

export default VideoPlayer;