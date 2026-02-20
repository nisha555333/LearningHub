import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import FilterSidebar from './components/FilterSidebar';
import SearchBar from './components/SearchBar';
import RecommendedSection from './components/RecommendedSection';
import LearningPathsSection from './components/LearningPathsSection';
import CourseCard from './components/CourseCard';
import ComparisonTool from './components/ComparisonTool';

const CourseCatalogDiscoveryEngine = () => {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [sortBy, setSortBy] = useState('popularity');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [comparisonCourses, setComparisonCourses] = useState([]);
  const [isComparisonVisible, setIsComparisonVisible] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  // Mock data
  const mockCourses = [
    {
      id: 1,
      title: "Complete Web Development Bootcamp 2024",
      description: "Learn HTML, CSS, JavaScript, React, Node.js, and MongoDB. Build 15+ projects and become a full-stack developer.",
      thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=250&fit=crop",
      instructor: {
        name: "Sarah Johnson",
        avatar: "https://randomuser.me/api/portraits/women/32.jpg",
        rating: 4.9
      },
      price: 89,
      duration: 65,
      level: "Beginner",
      rating: 4.8,
      reviewsCount: 12847,
      enrolledCount: 45623,
      lessonsCount: 156,
      certificateAvailable: true,
      skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB"],
      prerequisites: [],
      isPopular: true,
      recentActivity: "234 students enrolled this week"
    },
    {
      id: 2,
      title: "Data Science with Python Masterclass",
      description: "Master data analysis, machine learning, and visualization with Python. Work with real datasets and build ML models.",
      thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop",
      instructor: {
        name: "Dr. Michael Chen",
        avatar: "https://randomuser.me/api/portraits/men/45.jpg",
        rating: 4.7
      },
      price: 129,
      duration: 48,
      level: "Intermediate",
      rating: 4.6,
      reviewsCount: 8934,
      enrolledCount: 23456,
      lessonsCount: 89,
      certificateAvailable: true,
      skills: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Machine Learning"],
      prerequisites: ["Basic Python", "Statistics"],
      isPopular: false,
      recentActivity: "156 students enrolled this week"
    },
    {
      id: 3,
      title: "UX/UI Design Fundamentals",
      description: "Learn user experience design principles, create wireframes, prototypes, and design systems using Figma.",
      thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop",
      instructor: {
        name: "Emma Rodriguez",
        avatar: "https://randomuser.me/api/portraits/women/28.jpg",
        rating: 4.8
      },
      price: 0,
      duration: 32,
      level: "Beginner",
      rating: 4.7,
      reviewsCount: 5678,
      enrolledCount: 18934,
      lessonsCount: 67,
      certificateAvailable: true,
      skills: ["UX Design", "UI Design", "Figma", "Prototyping", "User Research"],
      prerequisites: [],
      isPopular: true,
      recentActivity: "89 students enrolled today"
    },
    {
      id: 4,
      title: "Digital Marketing Strategy 2024",
      description: "Complete digital marketing course covering SEO, social media, PPC, email marketing, and analytics.",
      thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop",
      instructor: {
        name: "James Wilson",
        avatar: "https://randomuser.me/api/portraits/men/35.jpg",
        rating: 4.5
      },
      price: 79,
      duration: 28,
      level: "Beginner",
      rating: 4.4,
      reviewsCount: 3456,
      enrolledCount: 12789,
      lessonsCount: 45,
      certificateAvailable: true,
      skills: ["SEO", "Social Media Marketing", "PPC", "Email Marketing", "Analytics"],
      prerequisites: [],
      isPopular: false,
      recentActivity: "67 students enrolled this week"
    },
    {
      id: 5,
      title: "Advanced React Development",
      description: "Deep dive into React hooks, context, performance optimization, testing, and advanced patterns.",
      thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop",
      instructor: {
        name: "Alex Thompson",
        avatar: "https://randomuser.me/api/portraits/men/29.jpg",
        rating: 4.9
      },
      price: 149,
      duration: 42,
      level: "Advanced",
      rating: 4.9,
      reviewsCount: 2345,
      enrolledCount: 8765,
      lessonsCount: 78,
      certificateAvailable: true,
      skills: ["React", "Redux", "Testing", "Performance", "TypeScript"],
      prerequisites: ["JavaScript", "Basic React"],
      isPopular: true,
      recentActivity: "45 students enrolled this week"
    },
    {
      id: 6,
      title: "Machine Learning with TensorFlow",
      description: "Build and deploy machine learning models using TensorFlow. Cover neural networks, deep learning, and AI applications.",
      thumbnail: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=250&fit=crop",
      instructor: {
        name: "Dr. Lisa Park",
        avatar: "https://randomuser.me/api/portraits/women/42.jpg",
        rating: 4.6
      },
      price: 199,
      duration: 56,
      level: "Advanced",
      rating: 4.5,
      reviewsCount: 1876,
      enrolledCount: 5432,
      lessonsCount: 98,
      certificateAvailable: true,
      skills: ["TensorFlow", "Neural Networks", "Deep Learning", "AI", "Python"],
      prerequisites: ["Python", "Mathematics", "Statistics"],
      isPopular: false,
      recentActivity: "23 students enrolled this week"
    }
  ];

  const mockRecommendations = [
    {
      id: 7,
      title: "JavaScript ES6+ Modern Development",
      thumbnail: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400&h=250&fit=crop",
      instructor: {
        name: "David Kim",
        avatar: "https://randomuser.me/api/portraits/men/33.jpg"
      },
      price: 69,
      duration: 24,
      rating: 4.7,
      enrolledCount: 15678,
      skills: ["JavaScript", "ES6+", "Async/Await", "Modules"],
      matchPercentage: 95,
      recommendationReason: {
        icon: "TrendingUp",
        text: "Based on your web development interest"
      },
      aiInsight: "Perfect next step after HTML/CSS basics. Builds foundation for React development."
    },
    {
      id: 8,
      title: "Python for Data Analysis",
      thumbnail: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=250&fit=crop",
      instructor: {
        name: "Maria Garcia",
        avatar: "https://randomuser.me/api/portraits/women/38.jpg"
      },
      price: 0,
      duration: 18,
      rating: 4.6,
      enrolledCount: 23456,
      skills: ["Python", "Pandas", "Data Analysis", "Visualization"],
      matchPercentage: 88,
      recommendationReason: {
        icon: "Brain",
        text: "Matches your learning goals"
      },
      aiInsight: "Great introduction to data science. Complements your technical background."
    },
    {
      id: 9,
      title: "Figma UI Design Mastery",
      thumbnail: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=400&h=250&fit=crop",
      instructor: {
        name: "Sophie Turner",
        avatar: "https://randomuser.me/api/portraits/women/25.jpg"
      },
      price: 49,
      duration: 16,
      rating: 4.8,
      enrolledCount: 9876,
      skills: ["Figma", "UI Design", "Prototyping", "Design Systems"],
      matchPercentage: 82,
      recommendationReason: {
        icon: "Users",
        text: "Popular among similar learners"
      },
      aiInsight: "Highly rated by developers transitioning to design. Practical and hands-on approach."
    }
  ];

  const mockLearningPaths = [
    {
      id: 1,
      title: "Full-Stack Web Developer",
      subtitle: "From Zero to Hero",
      icon: "Code",
      gradient: "from-blue-600 to-purple-600",
      coursesCount: 8,
      totalHours: 120,
      studentsCount: 45,
      level: "Beginner",
      rating: 4.8,
      reviewsCount: 2340,
      description: "Complete journey from HTML basics to deploying full-stack applications. Learn frontend, backend, databases, and deployment.",
      outcomes: [
        "Build responsive websites with HTML, CSS, and JavaScript",
        "Create dynamic web applications with React",
        "Develop REST APIs with Node.js and Express",
        "Work with databases (MongoDB, PostgreSQL)",
        "Deploy applications to cloud platforms",
        "Implement authentication and security"
      ],
      careerBranches: ["Frontend Developer", "Backend Developer", "Full-Stack Developer"],
      completionRate: 78,
      prerequisites: [],
      courses: [
        { title: "HTML & CSS Fundamentals", duration: "12 hours", lessons: 24 },
        { title: "JavaScript Essentials", duration: "18 hours", lessons: 36 },
        { title: "React Development", duration: "24 hours", lessons: 48 },
        { title: "Node.js & Express", duration: "20 hours", lessons: 40 },
        { title: "Database Design", duration: "16 hours", lessons: 32 },
        { title: "Full-Stack Project", duration: "30 hours", lessons: 60 }
      ],
      recentCompletions: [
        { name: "John Doe", avatar: "https://randomuser.me/api/portraits/men/1.jpg" },
        { name: "Jane Smith", avatar: "https://randomuser.me/api/portraits/women/1.jpg" },
        { name: "Mike Johnson", avatar: "https://randomuser.me/api/portraits/men/2.jpg" }
      ]
    },
    {
      id: 2,
      title: "Data Science Professional",
      subtitle: "Analytics to AI",
      icon: "BarChart3",
      gradient: "from-green-600 to-teal-600",
      coursesCount: 6,
      totalHours: 95,
      studentsCount: 28,
      level: "Intermediate",
      rating: 4.7,
      reviewsCount: 1876,
      description: "Master data analysis, machine learning, and AI. Work with real datasets and build predictive models.",
      outcomes: [
        "Analyze data with Python and R",
        "Create visualizations and dashboards",
        "Build machine learning models",
        "Work with big data technologies",
        "Deploy ML models to production",
        "Understand AI and deep learning"
      ],
      careerBranches: ["Data Analyst", "Data Scientist", "ML Engineer", "AI Researcher"],
      completionRate: 65,
      prerequisites: ["Basic Statistics", "Programming Fundamentals"],
      courses: [
        { title: "Python for Data Science", duration: "20 hours", lessons: 40 },
        { title: "Statistics & Probability", duration: "15 hours", lessons: 30 },
        { title: "Data Visualization", duration: "12 hours", lessons: 24 },
        { title: "Machine Learning", duration: "25 hours", lessons: 50 },
        { title: "Deep Learning", duration: "18 hours", lessons: 36 },
        { title: "ML Deployment", duration: "15 hours", lessons: 30 }
      ],
      recentCompletions: [
        { name: "Sarah Wilson", avatar: "https://randomuser.me/api/portraits/women/3.jpg" },
        { name: "David Lee", avatar: "https://randomuser.me/api/portraits/men/3.jpg" }
      ]
    },
    {
      id: 3,
      title: "UX/UI Design Expert",
      subtitle: "Design Thinking to Prototyping",
      icon: "Palette",
      gradient: "from-pink-600 to-rose-600",
      coursesCount: 5,
      totalHours: 68,
      studentsCount: 32,
      level: "Beginner",
      rating: 4.9,
      reviewsCount: 3245,
      description: "Learn user-centered design principles, create stunning interfaces, and build design systems.",
      outcomes: [
        "Conduct user research and testing",
        "Create wireframes and prototypes",
        "Design beautiful user interfaces",
        "Build comprehensive design systems",
        "Master design tools (Figma, Adobe XD)",
        "Understand accessibility principles"
      ],
      careerBranches: ["UX Designer", "UI Designer", "Product Designer", "Design Lead"],
      completionRate: 82,
      prerequisites: [],
      courses: [
        { title: "Design Thinking Fundamentals", duration: "10 hours", lessons: 20 },
        { title: "User Research Methods", duration: "12 hours", lessons: 24 },
        { title: "Wireframing & Prototyping", duration: "15 hours", lessons: 30 },
        { title: "Visual Design Principles", duration: "18 hours", lessons: 36 },
        { title: "Design Systems", duration: "13 hours", lessons: 26 }
      ],
      recentCompletions: [
        { name: "Emma Davis", avatar: "https://randomuser.me/api/portraits/women/4.jpg" },
        { name: "Alex Chen", avatar: "https://randomuser.me/api/portraits/men/4.jpg" },
        { name: "Lisa Brown", avatar: "https://randomuser.me/api/portraits/women/5.jpg" }
      ]
    }
  ];

  const sortOptions = [
    { value: 'popularity', label: 'Most Popular', icon: 'TrendingUp' },
    { value: 'newest', label: 'Newest First', icon: 'Clock' },
    { value: 'rating', label: 'Highest Rated', icon: 'Star' },
    { value: 'price-low', label: 'Price: Low to High', icon: 'ArrowUp' },
    { value: 'price-high', label: 'Price: High to Low', icon: 'ArrowDown' },
    { value: 'duration-short', label: 'Shortest Duration', icon: 'Zap' },
    { value: 'career', label: 'Best for Career', icon: 'Briefcase' }
  ];

  // Filter and sort courses
  const filteredAndSortedCourses = React.useMemo(() => {
    let filtered = mockCourses;

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(course =>
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase())) ||
        course.instructor.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply filters
    Object.entries(filters).forEach(([key, values]) => {
      if (values && values.length > 0) {
        switch (key) {
          case 'skillLevel':
            filtered = filtered.filter(course => values.includes(course.level.toLowerCase()));
            break;
          case 'timeCommitment':
            filtered = filtered.filter(course => {
              return values.some(range => {
                const [min, max] = range.split('-').map(v => v.replace('+', ''));
                if (max) {
                  return course.duration >= parseInt(min) && course.duration <= parseInt(max);
                } else {
                  return course.duration >= parseInt(min);
                }
              });
            });
            break;
          case 'rating':
            filtered = filtered.filter(course => {
              return values.some(rating => {
                const minRating = parseFloat(rating.replace('+', ''));
                return course.rating >= minRating;
              });
            });
            break;
          case 'priceRange':
            if (values.length === 2) {
              filtered = filtered.filter(course => 
                course.price >= values[0] && course.price <= values[1]
              );
            }
            break;
        }
      }
    });

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'popularity':
          return b.enrolledCount - a.enrolledCount;
        case 'newest':
          return b.id - a.id; // Assuming higher ID means newer
        case 'rating':
          return b.rating - a.rating;
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'duration-short':
          return a.duration - b.duration;
        case 'career':
          return b.rating * b.enrolledCount - a.rating * a.enrolledCount;
        default:
          return 0;
      }
    });

    return filtered;
  }, [mockCourses, searchQuery, filters, sortBy]);

  const handleFilterChange = (filterType, values) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: values
    }));
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setFilters({});
    setSearchQuery('');
    setCurrentPage(1);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const handleCompare = (course) => {
    if (comparisonCourses.find(c => c.id === course.id)) {
      setComparisonCourses(prev => prev.filter(c => c.id !== course.id));
    } else if (comparisonCourses.length < 3) {
      setComparisonCourses(prev => [...prev, course]);
    }
  };

  const handleRemoveFromComparison = (courseId) => {
    setComparisonCourses(prev => prev.filter(c => c.id !== courseId));
  };

  const handleClearComparison = () => {
    setComparisonCourses([]);
  };

  const handleCoursePreview = (course) => {
    // Mock preview functionality
    console.log('Preview course:', course.title);
  };

  const handleCourseClick = (course) => {
    navigate(`/course/${course.id}`);
  };

  const handlePathClick = (path) => {
    navigate(`/learning-path/${path.id}`);
  };

  // Pagination
  const coursesPerPage = 12;
  const totalPages = Math.ceil(filteredAndSortedCourses.length / coursesPerPage);
  const startIndex = (currentPage - 1) * coursesPerPage;
  const paginatedCourses = filteredAndSortedCourses.slice(startIndex, startIndex + coursesPerPage);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="pt-20 lg:pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="text-center py-12 lg:py-16">
            <h1 className="text-4xl lg:text-5xl font-bold text-text-primary mb-6">
              Discover Your Perfect
              <span className="text-gradient-flow block mt-2">Learning Journey</span>
            </h1>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto mb-8">
              AI-powered course discovery with intelligent filtering, personalized recommendations, 
              and structured learning paths designed for your success.
            </p>
            
            {/* Search Bar */}
            <div className="mb-8">
              <SearchBar
                onSearch={handleSearch}
                onVoiceSearch={handleSearch}
                suggestions={[
                  "Web Development Bootcamp",
                  "Data Science with Python",
                  "UX Design Fundamentals",
                  "Digital Marketing Strategy",
                  "Machine Learning Basics"
                ]}
              />
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">500+</p>
                <p className="text-sm text-text-muted">Expert Courses</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">50k+</p>
                <p className="text-sm text-text-muted">Active Learners</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">95%</p>
                <p className="text-sm text-text-muted">Success Rate</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">24/7</p>
                <p className="text-sm text-text-muted">Support</p>
              </div>
            </div>
          </div>

          {/* Recommended Section */}
          <RecommendedSection
            recommendations={mockRecommendations}
            onCourseClick={handleCourseClick}
          />

          {/* Learning Paths Section */}
          <LearningPathsSection
            learningPaths={mockLearningPaths}
            onPathClick={handlePathClick}
          />

          {/* Main Content */}
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filter Sidebar */}
            <div className="lg:w-80 flex-shrink-0">
              <FilterSidebar
                filters={filters}
                onFilterChange={handleFilterChange}
                onClearFilters={handleClearFilters}
                isOpen={isFilterOpen}
                onToggle={() => setIsFilterOpen(!isFilterOpen)}
              />
            </div>

            {/* Course Listing */}
            <div className="flex-1">
              {/* Controls Bar */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
                <div className="flex items-center space-x-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="Filter"
                    onClick={() => setIsFilterOpen(true)}
                    className="lg:hidden"
                  >
                    Filters
                  </Button>
                  <p className="text-text-secondary">
                    {filteredAndSortedCourses.length} courses found
                    {searchQuery && (
                      <span className="ml-2">
                        for "<span className="font-medium text-text-primary">{searchQuery}</span>"
                      </span>
                    )}
                  </p>
                </div>

                <div className="flex items-center space-x-4">
                  {/* Sort Dropdown */}
                  <div className="relative">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="appearance-none bg-background border border-border rounded-lg px-4 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      {sortOptions.map(option => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <Icon name="ChevronDown" size={16} className="absolute right-2 top-1/2 transform -translate-y-1/2 text-text-muted pointer-events-none" />
                  </div>

                  {/* View Mode Toggle */}
                  <div className="flex items-center bg-surface rounded-lg p-1">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 rounded-md transition-colors duration-200 ${
                        viewMode === 'grid' ?'bg-primary text-white' :'text-text-muted hover:text-text-primary'
                      }`}
                    >
                      <Icon name="Grid3X3" size={16} />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-2 rounded-md transition-colors duration-200 ${
                        viewMode === 'list' ?'bg-primary text-white' :'text-text-muted hover:text-text-primary'
                      }`}
                    >
                      <Icon name="List" size={16} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Course Grid/List */}
              {isLoading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                </div>
              ) : paginatedCourses.length > 0 ? (
                <div className={`
                  ${viewMode === 'grid' ?'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6' :'space-y-6'
                  }
                `}>
                  {paginatedCourses.map((course) => (
                    <CourseCard
                      key={course.id}
                      course={course}
                      onCompare={handleCompare}
                      isComparing={comparisonCourses.some(c => c.id === course.id)}
                      onPreview={handleCoursePreview}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Icon name="SearchX" size={64} className="text-text-muted mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-text-primary mb-2">No courses found</h3>
                  <p className="text-text-secondary mb-6">
                    Try adjusting your filters or search terms
                  </p>
                  <Button
                    variant="primary"
                    onClick={handleClearFilters}
                    iconName="RotateCcw"
                  >
                    Clear All Filters
                  </Button>
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center space-x-2 mt-12">
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="ChevronLeft"
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  >
                    Previous
                  </Button>
                  
                  {[...Array(totalPages)].map((_, index) => {
                    const page = index + 1;
                    if (
                      page === 1 ||
                      page === totalPages ||
                      (page >= currentPage - 1 && page <= currentPage + 1)
                    ) {
                      return (
                        <Button
                          key={page}
                          variant={currentPage === page ? "primary" : "ghost"}
                          size="sm"
                          onClick={() => setCurrentPage(page)}
                        >
                          {page}
                        </Button>
                      );
                    } else if (page === currentPage - 2 || page === currentPage + 2) {
                      return <span key={page} className="text-text-muted">...</span>;
                    }
                    return null;
                  })}
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="ChevronRight"
                    iconPosition="right"
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  >
                    Next
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Comparison Tool */}
      <ComparisonTool
        courses={comparisonCourses}
        onRemoveCourse={handleRemoveFromComparison}
        onClearAll={handleClearComparison}
        isVisible={comparisonCourses.length > 0 && isComparisonVisible}
        onToggle={() => setIsComparisonVisible(!isComparisonVisible)}
      />
    </div>
  );
};

export default CourseCatalogDiscoveryEngine;