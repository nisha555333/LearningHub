import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const StudyGroupPanel = ({ 
  isVisible, 
  onToggleVisibility, 
  currentTime, 
  onSyncRequest 
}) => {
  const [activeTab, setActiveTab] = useState('chat');
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [participants, setParticipants] = useState([]);
  const [isHost, setIsHost] = useState(true);
  const [syncEnabled, setSyncEnabled] = useState(false);
  const messagesEndRef = useRef(null);

  // Mock data
  const mockParticipants = [
    {
      id: 1,
      name: "You",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
      isHost: true,
      isOnline: true,
      currentTime: currentTime
    },
    {
      id: 2,
      name: "Sarah Chen",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face",
      isHost: false,
      isOnline: true,
      currentTime: currentTime - 15
    },
    {
      id: 3,
      name: "Mike Rodriguez",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
      isHost: false,
      isOnline: true,
      currentTime: currentTime + 8
    },
    {
      id: 4,
      name: "Emily Johnson",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face",
      isHost: false,
      isOnline: false,
      currentTime: currentTime - 45
    }
  ];

  const mockMessages = [
    {
      id: 1,
      senderId: 2,
      senderName: "Sarah Chen",
      content: "Hey everyone! Just joined the study session. What part are we on?",
      timestamp: new Date(Date.now() - 300000),
      type: "message"
    },
    {
      id: 2,
      senderId: 1,
      senderName: "You",
      content: "We\'re covering compound components. Just started the section on state sharing.",
      timestamp: new Date(Date.now() - 280000),
      type: "message"
    },
    {
      id: 3,
      senderId: 3,
      senderName: "Mike Rodriguez",
      content: "This is really helpful! I was struggling with this concept.",
      timestamp: new Date(Date.now() - 240000),
      type: "message"
    },
    {
      id: 4,
      senderId: 1,
      senderName: "You",
      content: "Let's sync up at the 2:30 mark for the quiz",
      timestamp: new Date(Date.now() - 180000),
      type: "sync-request",
      syncTime: 150
    },
    {
      id: 5,
      senderId: 2,
      senderName: "Sarah Chen",
      content: "Great idea! I'll pause here and wait for everyone.",
      timestamp: new Date(Date.now() - 120000),
      type: "message"
    }
  ];

  useEffect(() => {
    setParticipants(mockParticipants);
    setMessages(mockMessages);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSendMessage = () => {
    if (!message.trim()) return;

    const newMessage = {
      id: Date.now(),
      senderId: 1,
      senderName: "You",
      content: message.trim(),
      timestamp: new Date(),
      type: "message"
    };

    setMessages(prev => [...prev, newMessage]);
    setMessage('');
  };

  const handleSyncRequest = () => {
    const syncMessage = {
      id: Date.now(),
      senderId: 1,
      senderName: "You",
      content: `Let's sync at ${formatTime(currentTime)}`,
      timestamp: new Date(),
      type: "sync-request",
      syncTime: currentTime
    };

    setMessages(prev => [...prev, syncMessage]);
    onSyncRequest?.(currentTime);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const getParticipantStatus = (participant) => {
    if (!participant.isOnline) return 'offline';
    const timeDiff = Math.abs(participant.currentTime - currentTime);
    if (timeDiff <= 5) return 'synced';
    if (timeDiff <= 30) return 'close';
    return 'behind';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'synced': return 'text-success';
      case 'close': return 'text-warning';
      case 'behind': return 'text-error';
      case 'offline': return 'text-text-muted';
      default: return 'text-text-secondary';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'synced': return 'CheckCircle';
      case 'close': return 'Clock';
      case 'behind': return 'AlertCircle';
      case 'offline': return 'Wifi';
      default: return 'Circle';
    }
  };

  if (!isVisible) return null;

  return (
    <div className="bg-background border border-border rounded-lg h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <Icon name="Users" size={20} className="text-primary" />
          <h3 className="font-semibold text-text-primary">Study Group</h3>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-success rounded-full"></div>
            <span className="text-sm text-text-secondary">{participants.filter(p => p.isOnline).length} online</span>
          </div>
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

      {/* Tabs */}
      <div className="flex border-b border-border">
        <button
          onClick={() => setActiveTab('chat')}
          className={`flex-1 px-4 py-3 text-sm font-medium transition-colors duration-200 ${
            activeTab === 'chat' ?'text-primary border-b-2 border-primary bg-primary-50' :'text-text-secondary hover:text-text-primary'
          }`}
        >
          <div className="flex items-center justify-center space-x-2">
            <Icon name="MessageSquare" size={16} />
            <span>Chat</span>
          </div>
        </button>
        
        <button
          onClick={() => setActiveTab('participants')}
          className={`flex-1 px-4 py-3 text-sm font-medium transition-colors duration-200 ${
            activeTab === 'participants' ?'text-primary border-b-2 border-primary bg-primary-50' :'text-text-secondary hover:text-text-primary'
          }`}
        >
          <div className="flex items-center justify-center space-x-2">
            <Icon name="Users" size={16} />
            <span>Members</span>
          </div>
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        {activeTab === 'chat' ? (
          <div className="h-full flex flex-col">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map(msg => (
                <div
                  key={msg.id}
                  className={`flex ${msg.senderId === 1 ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-xs lg:max-w-md ${
                    msg.senderId === 1 ? 'order-2' : 'order-1'
                  }`}>
                    {msg.type === 'sync-request' ? (
                      <div className="bg-accent-50 border border-accent-200 rounded-lg p-3 text-center">
                        <Icon name="Users" size={20} className="text-accent mx-auto mb-2" />
                        <p className="text-sm font-medium text-accent mb-1">Sync Request</p>
                        <p className="text-xs text-text-secondary">{msg.content}</p>
                        {msg.senderId !== 1 && (
                          <Button
                            variant="outline"
                            size="xs"
                            className="mt-2 text-accent border-accent hover:bg-accent hover:text-white"
                            onClick={() => onSyncRequest?.(msg.syncTime)}
                          >
                            Join Sync
                          </Button>
                        )}
                      </div>
                    ) : (
                      <div className={`rounded-lg p-3 ${
                        msg.senderId === 1
                          ? 'bg-primary text-white' :'bg-surface text-text-primary'
                      }`}>
                        {msg.senderId !== 1 && (
                          <p className="text-xs font-medium mb-1 opacity-75">{msg.senderName}</p>
                        )}
                        <p className="text-sm">{msg.content}</p>
                        <p className={`text-xs mt-1 ${
                          msg.senderId === 1 ? 'text-white/70' : 'text-text-muted'
                        }`}>
                          {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    )}
                  </div>
                  
                  {msg.senderId !== 1 && (
                    <div className="w-8 h-8 rounded-full bg-surface flex items-center justify-center ml-3 order-2 flex-shrink-0">
                      <span className="text-xs font-medium text-text-primary">
                        {msg.senderName.charAt(0)}
                      </span>
                    </div>
                  )}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-border space-y-3">
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleSyncRequest}
                  className="text-accent border-accent hover:bg-accent hover:text-white"
                >
                  <Icon name="Users" size={16} />
                  Sync All
                </Button>
                
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="autoSync"
                    checked={syncEnabled}
                    onChange={(e) => setSyncEnabled(e.target.checked)}
                    className="rounded border-border text-primary focus:ring-primary"
                  />
                  <label htmlFor="autoSync" className="text-sm text-text-secondary">
                    Auto-sync
                  </label>
                </div>
              </div>
              
              <div className="flex items-end space-x-2">
                <div className="flex-1">
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type a message..."
                    className="w-full p-3 border border-border rounded-lg bg-background text-text-primary placeholder-text-muted resize-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    rows="2"
                  />
                </div>
                
                <Button
                  variant="primary"
                  size="sm"
                  onClick={handleSendMessage}
                  disabled={!message.trim()}
                  className="btn-flow"
                >
                  <Icon name="Send" size={16} />
                </Button>
              </div>
            </div>
          </div>
        ) : (
          // Participants Tab
          <div className="p-4 space-y-4">
            {participants.map(participant => (
              <div
                key={participant.id}
                className="flex items-center space-x-3 p-3 rounded-lg hover:bg-surface transition-colors duration-200"
              >
                <div className="relative">
                  <img
                    src={participant.avatar}
                    alt={participant.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-background ${
                    participant.isOnline ? 'bg-success' : 'bg-text-muted'
                  }`}></div>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <p className="font-medium text-text-primary truncate">{participant.name}</p>
                    {participant.isHost && (
                      <span className="px-2 py-0.5 bg-primary-100 text-primary text-xs rounded-full">
                        Host
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-2 mt-1">
                    <Icon 
                      name={getStatusIcon(getParticipantStatus(participant))} 
                      size={12} 
                      className={getStatusColor(getParticipantStatus(participant))}
                    />
                    <span className="text-xs text-text-muted">
                      {participant.isOnline 
                        ? `At ${formatTime(participant.currentTime)}`
                        : 'Offline'
                      }
                    </span>
                  </div>
                </div>

                {participant.isOnline && participant.id !== 1 && (
                  <Button
                    variant="ghost"
                    size="xs"
                    className="text-text-muted hover:text-primary"
                  >
                    <Icon name="MessageCircle" size={14} />
                  </Button>
                )}
              </div>
            ))}

            {/* Invite Section */}
            <div className="pt-4 border-t border-border">
              <Button
                variant="outline"
                size="sm"
                className="w-full"
              >
                <Icon name="UserPlus" size={16} />
                Invite Friends
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudyGroupPanel;