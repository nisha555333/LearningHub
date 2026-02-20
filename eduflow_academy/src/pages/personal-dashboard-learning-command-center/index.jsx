import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import DashboardHeader from './components/DashboardHeader';
import QuickStatsGrid from './components/QuickStatsGrid';
import CurrentCoursesWidget from './components/CurrentCoursesWidget';
import LearningProgressChart from './components/LearningProgressChart';
import UpcomingDeadlines from './components/UpcomingDeadlines';
import AchievementGallery from './components/AchievementGallery';
import LearningCalendar from './components/LearningCalendar';
import RecommendationsWidget from './components/RecommendationsWidget';
import NotificationCenter from './components/NotificationCenter';

const PersonalDashboard = () => {
  const navigate = useNavigate();
  const [timeframe, setTimeframe] = useState('1month');
  const [isLoading, setIsLoading] = useState(true);

  // Mock user data
  const userData = {
    name: "Alex Johnson",
    email: "alex.johnson@email.com",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    memberSince: "2023-01-15",
    subscription: "Premium"
  };

  // Mock dashboard stats
  const dashboardStats = {
    activeCourses: 4,
    completedCourses: 12,
    certificates: 8,
    learningHours: 156,
    currentStreak: 7,
    totalPoints: 2450
  };

  // Mock current courses
  const currentCourses = [
    {
      id: 1,
      title: "Advanced React Development",
      instructor: "Sarah Chen",
      thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=300&h=200&fit=crop",
      progress: 75,
      nextLesson: "Lesson 8: Context API"
    },
    {
      id: 2,
      title: "UI/UX Design Fundamentals",
      instructor: "Michael Rodriguez",
      thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=300&h=200&fit=crop",
      progress: 45,
      nextLesson: "Lesson 5: Color Theory"
    },
    {
      id: 3,
      title: "Data Science with Python",
      instructor: "Dr. Emily Watson",
      thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=200&fit=crop",
      progress: 30,
      nextLesson: "Lesson 3: Data Visualization"
    },
    {
      id: 4,
      title: "Digital Marketing Strategy",
      instructor: "James Thompson",
      thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&h=200&fit=crop",
      progress: 60,
      nextLesson: "Lesson 7: Social Media Marketing"
    }
  ];

  // Mock learning progress data
  const learningProgressData = [
    { date: 'Mon', hours: 2.5 },
    { date: 'Tue', hours: 3.2 },
    { date: 'Wed', hours: 1.8 },
    { date: 'Thu', hours: 4.1 },
    { date: 'Fri', hours: 2.9 },
    { date: 'Sat', hours: 3.5 },
    { date: 'Sun', hours: 2.2 }
  ];

  // Mock upcoming deadlines
  const upcomingDeadlines = [
    {
      id: 1,
      title: "React Project Submission",
      course: "Advanced React Development",
      dueDate: "2024-01-25",
      priority: "high",
      progress: 85
    },
    {
      id: 2,
      title: "Design Portfolio Review",
      course: "UI/UX Design Fundamentals",
      dueDate: "2024-01-28",
      priority: "medium",
      progress: 60
    },
    {
      id: 3,
      title: "Data Analysis Assignment",
      course: "Data Science with Python",
      dueDate: "2024-02-02",
      priority: "low",
      progress: 25
    }
  ];

  // Mock achievements data
  const achievementsData = {
    stats: {
      totalBadges: 24,
      certificates: 8,
      completedCourses: 12,
      learningStreak: 7
    },
    certificates: [
      {
        id: 1,
        title: "React Developer Certification",
        issuer: "EduFlow Academy",
        completedDate: "2024-01-15",
        duration: "40 hours",
        thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=300&h=200&fit=crop"
      },
      {
        id: 2,
        title: "UX Design Professional",
        issuer: "Design Institute",
        completedDate: "2024-01-10",
        duration: "60 hours",
        thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=300&h=200&fit=crop"
      }
    ]
  };

  // Mock recent badges
  const recentBadges = [
    {
      id: 1,
      name: "Code Master",
      description: "Completed 10 coding challenges",
      icon: "Code",
      tier: "gold"
    },
    {
      id: 2,
      name: "Quick Learner",
      description: "Finished course in record time",
      icon: "Zap",
      tier: "silver"
    },
    {
      id: 3,
      name: "Community Helper",
      description: "Helped 5 fellow learners",
      icon: "Heart",
      tier: "bronze"
    },
    {
      id: 4,
      name: "Streak Champion",
      description: "7-day learning streak",
      icon: "Flame",
      tier: "platinum"
    }
  ];

  // Mock calendar events
  const calendarEvents = [
    {
      id: 1,
      title: "React Workshop",
      date: "2024-01-22",
      time: "10:00 AM",
      duration: "2 hours",
      type: "course"
    },
    {
      id: 2,
      title: "Assignment Due",
      date: "2024-01-25",
      time: "11:59 PM",
      type: "assignment"
    },
    {
      id: 3,
      title: "Study Group Meeting",
      date: "2024-01-24",
      time: "7:00 PM",
      duration: "1 hour",
      type: "community"
    }
  ];

  // Mock recommendations
  const recommendations = [
    {
      id: 1,
      title: "Advanced JavaScript Concepts",
      instructor: "John Smith",
      thumbnail: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=300&h=200&fit=crop",
      type: "skill-gap",
      reason: "Based on your React progress, this course will help you master advanced JavaScript concepts essential for senior development roles.",
      rating: 4.8,
      reviews: 1240,
      duration: "25 hours",
      students: "15.2k",
      matchScore: 92
    },
    {
      id: 2,
      title: "Node.js Backend Development",
      instructor: "Maria Garcia",
      thumbnail: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=300&h=200&fit=crop",
      type: "career-path",
      reason: "Complete your full-stack journey with this comprehensive Node.js course, perfect for your React background.",
      rating: 4.9,
      reviews: 890,
      duration: "35 hours",
      students: "12.8k",
      matchScore: 88
    },
    {
      id: 3,
      title: "Design Systems in Figma",
      instructor: "Alex Kim",
      thumbnail: "https://images.unsplash.com/photo-1609921212029-bb5a28e60960?w=300&h=200&fit=crop",
      type: "trending",
      reason: "Trending among developers learning design. Enhance your UI/UX skills with systematic design approaches.",
      rating: 4.7,
      reviews: 650,
      duration: "20 hours",
      students: "8.5k",
      matchScore: 85
    }
  ];

  // Mock notifications
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "New course available",
      message: "Advanced TypeScript course is now available in your recommended courses.",
      type: "course",
      timestamp: new Date(Date.now() - 300000),
      read: false,
      actionUrl: "/courses/typescript-advanced",
      actionText: "View Course"
    },
    {
      id: 2,
      title: "Achievement unlocked!",
      message: "Congratulations! You've earned the 'Code Master' badge for completing 10 coding challenges.",
      type: "achievement",
      timestamp: new Date(Date.now() - 3600000),
      read: false
    },
    {
      id: 3,
      title: "Assignment reminder",
      message: "Your React project submission is due in 2 days. Don't forget to submit your work!",
      type: "deadline",
      timestamp: new Date(Date.now() - 7200000),
      read: true
    },
    {
      id: 4,
      title: "Community discussion",
      message: "Sarah Chen replied to your question in the React Development forum.",
      type: "community",
      timestamp: new Date(Date.now() - 86400000),
      read: true,
      actionUrl: "/community/discussions/react-hooks",
      actionText: "View Discussion"
    }
  ]);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleTimeframeChange = (newTimeframe) => {
    setTimeframe(newTimeframe);
  };

  const handleEventClick = (event) => {
    console.log('Event clicked:', event);
  };

  const handleAddEvent = () => {
    console.log('Add event clicked');
  };

  const handleRecommendationDismiss = (id) => {
    console.log('Dismiss recommendation:', id);
  };

  const handleViewCourse = (course) => {
    navigate('/course-catalog-discovery-engine');
  };

  const handleMarkAsRead = (id) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id 
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, read: true }))
    );
  };

  const handleDeleteNotification = (id) => {
    setNotifications(prev => 
      prev.filter(notification => notification.id !== id)
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-text-secondary">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Sidebar />
      
      <main className="lg:ml-64 pt-16 lg:pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Dashboard Header */}
          <div className="mb-8">
            <DashboardHeader
              user={userData}
              currentStreak={dashboardStats.currentStreak}
              totalPoints={dashboardStats.totalPoints}
            />
          </div>

          {/* Quick Stats */}
          <div className="mb-8">
            <QuickStatsGrid stats={dashboardStats} />
          </div>

          {/* Main Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Current Courses - Takes 2 columns on large screens */}
            <div className="lg:col-span-2">
              <CurrentCoursesWidget courses={currentCourses} />
            </div>

            {/* Upcoming Deadlines */}
            <div className="lg:col-span-1">
              <UpcomingDeadlines deadlines={upcomingDeadlines} />
            </div>
          </div>

          {/* Learning Progress Chart */}
          <div className="mb-8">
            <LearningProgressChart
              data={learningProgressData}
              timeframe={timeframe}
              onTimeframeChange={handleTimeframeChange}
            />
          </div>

          {/* Secondary Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Achievement Gallery */}
            <div>
              <AchievementGallery
                achievements={achievementsData}
                recentBadges={recentBadges}
              />
            </div>

            {/* Learning Calendar */}
            <div>
              <LearningCalendar
                events={calendarEvents}
                onEventClick={handleEventClick}
                onAddEvent={handleAddEvent}
              />
            </div>
          </div>

          {/* Recommendations and Notifications */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Recommendations */}
            <div>
              <RecommendationsWidget
                recommendations={recommendations}
                onDismiss={handleRecommendationDismiss}
                onViewCourse={handleViewCourse}
              />
            </div>

            {/* Notification Center */}
            <div>
              <NotificationCenter
                notifications={notifications}
                onMarkAsRead={handleMarkAsRead}
                onMarkAllAsRead={handleMarkAllAsRead}
                onDeleteNotification={handleDeleteNotification}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PersonalDashboard;