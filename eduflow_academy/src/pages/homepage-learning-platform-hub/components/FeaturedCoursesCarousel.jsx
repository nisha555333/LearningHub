import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const FeaturedCoursesCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const navigate = useNavigate();

  const featuredCourses = [
    {
      id: 1,
      title: 'Full-Stack Web Development Bootcamp',
      instructor: {
        name: 'Dr. Sarah Mitchell',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
        title: 'Senior Software Engineer at Google',
        rating: 4.9
      },
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'Web Development',
      level: 'Beginner to Advanced',
      duration: '12 weeks',
      students: 15420,
      rating: 4.8,
      completionRate: 94,
      price: 299,
      originalPrice: 499,
      skills: ['React', 'Node.js', 'MongoDB', 'Express'],
      description: 'Master modern web development with hands-on projects and real-world applications. Build 5 complete projects including an e-commerce platform.',
      highlights: [
        '5 Real-world Projects',
        'Career Support Included',
        'Industry Mentorship',
        'Job Placement Assistance'
      ]
    },
    {
      id: 2,
      title: 'Data Science & Machine Learning Mastery',
      instructor: {
        name: 'Prof. Michael Chen',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
        title: 'Data Science Lead at Microsoft',
        rating: 4.9
      },
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'Data Science',
      level: 'Intermediate',
      duration: '16 weeks',
      students: 12890,
      rating: 4.9,
      completionRate: 91,
      price: 399,
      originalPrice: 699,
      skills: ['Python', 'TensorFlow', 'Pandas', 'Scikit-learn'],
      description: 'Transform data into insights with comprehensive machine learning training. Work with real datasets from Fortune 500 companies.',
      highlights: [
        'Real Industry Datasets',
        'ML Model Deployment',
        'Portfolio Projects',
        'Kaggle Competition Prep'
      ]
    },
    {
      id: 3,
      title: 'UX/UI Design Professional Certificate',
      instructor: {
        name: 'Elena Rodriguez',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
        title: 'Design Director at Airbnb',
        rating: 4.8
      },
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'Design',
      level: 'Beginner to Intermediate',
      duration: '10 weeks',
      students: 9876,
      rating: 4.7,
      completionRate: 96,
      price: 249,
      originalPrice: 399,
      skills: ['Figma', 'Adobe XD', 'Prototyping', 'User Research'],
      description: 'Create beautiful, user-centered designs that solve real problems. Build a professional portfolio with 3 complete case studies.',
      highlights: [
        '3 Portfolio Projects',
        'Design System Creation',
        'User Testing Methods',
        'Industry Tools Mastery'
      ]
    },
    {
      id: 4,
      title: 'Digital Marketing & Growth Hacking',
      instructor: {
        name: 'James Wilson',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
        title: 'Growth Marketing at Spotify',
        rating: 4.8
      },
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'Marketing',
      level: 'All Levels',
      duration: '8 weeks',
      students: 11234,
      rating: 4.6,
      completionRate: 89,
      price: 199,
      originalPrice: 349,
      skills: ['SEO', 'Google Ads', 'Social Media', 'Analytics'],
      description: 'Master digital marketing strategies that drive real business growth. Learn from actual campaigns with $1M+ budgets.',
      highlights: [
        'Real Campaign Analysis',
        'Growth Hacking Tactics',
        'ROI Optimization',
        'Multi-Channel Strategy'
      ]
    }
  ];

  const coursesPerSlide = 3;
  const totalSlides = Math.ceil(featuredCourses.length / coursesPerSlide);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 5000);

    return () => clearInterval(timer);
  }, [isAutoPlaying, totalSlides]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
    setIsAutoPlaying(false);
  };

  const handleCourseClick = (courseId) => {
    navigate('/course-catalog-discovery-engine');
  };

  const handleViewAllCourses = () => {
    navigate('/course-catalog-discovery-engine');
  };

  const getCurrentCourses = () => {
    const startIndex = currentSlide * coursesPerSlide;
    return featuredCourses.slice(startIndex, startIndex + coursesPerSlide);
  };

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
              Featured Courses
            </h2>
            <p className="text-xl text-text-secondary">
              Hand-picked courses from industry experts with proven results
            </p>
          </div>
          
          <div className="hidden lg:flex items-center space-x-4">
            <Button
              variant="ghost"
              onClick={prevSlide}
              className="w-12 h-12 rounded-full border border-border hover:border-primary"
              iconName="ChevronLeft"
            />
            <Button
              variant="ghost"
              onClick={nextSlide}
              className="w-12 h-12 rounded-full border border-border hover:border-primary"
              iconName="ChevronRight"
            />
          </div>
        </div>

        {/* Courses Grid */}
        <div className="relative overflow-hidden">
          <div 
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {Array.from({ length: totalSlides }).map((_, slideIndex) => (
              <div key={slideIndex} className="w-full flex-shrink-0">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {featuredCourses
                    .slice(slideIndex * coursesPerSlide, (slideIndex + 1) * coursesPerSlide)
                    .map((course) => (
                      <div
                        key={course.id}
                        className="bg-white rounded-2xl shadow-flow hover:shadow-flow-lg transition-all duration-300 overflow-hidden cursor-pointer group"
                        onClick={() => handleCourseClick(course.id)}
                      >
                        {/* Course Image */}
                        <div className="relative overflow-hidden">
                          <Image
                            src={course.image}
                            alt={course.title}
                            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute top-4 left-4">
                            <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                              {course.category}
                            </span>
                          </div>
                          <div className="absolute top-4 right-4">
                            <div className="bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center space-x-1">
                              <Icon name="Star" size={14} className="text-warning-500 fill-current" />
                              <span className="text-sm font-medium">{course.rating}</span>
                            </div>
                          </div>
                          {course.originalPrice > course.price && (
                            <div className="absolute bottom-4 left-4">
                              <span className="bg-accent text-white px-2 py-1 rounded text-sm font-medium">
                                {Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)}% OFF
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Course Content */}
                        <div className="p-6 space-y-4">
                          <div>
                            <h3 className="text-xl font-bold text-text-primary mb-2 group-hover:text-primary transition-colors">
                              {course.title}
                            </h3>
                            <p className="text-text-secondary text-sm line-clamp-2">
                              {course.description}
                            </p>
                          </div>

                          {/* Instructor */}
                          <div className="flex items-center space-x-3">
                            <Image
                              src={course.instructor.avatar}
                              alt={course.instructor.name}
                              className="w-10 h-10 rounded-full object-cover"
                            />
                            <div>
                              <p className="font-medium text-text-primary text-sm">
                                {course.instructor.name}
                              </p>
                              <p className="text-text-muted text-xs">
                                {course.instructor.title}
                              </p>
                            </div>
                          </div>

                          {/* Skills */}
                          <div className="flex flex-wrap gap-2">
                            {course.skills.slice(0, 3).map((skill) => (
                              <span
                                key={skill}
                                className="bg-surface text-text-secondary px-2 py-1 rounded text-xs"
                              >
                                {skill}
                              </span>
                            ))}
                            {course.skills.length > 3 && (
                              <span className="text-text-muted text-xs">
                                +{course.skills.length - 3} more
                              </span>
                            )}
                          </div>

                          {/* Course Stats */}
                          <div className="flex items-center justify-between text-sm text-text-muted">
                            <div className="flex items-center space-x-4">
                              <span className="flex items-center space-x-1">
                                <Icon name="Users" size={14} />
                                <span>{course.students.toLocaleString()}</span>
                              </span>
                              <span className="flex items-center space-x-1">
                                <Icon name="Clock" size={14} />
                                <span>{course.duration}</span>
                              </span>
                            </div>
                            <span className="text-success-600 font-medium">
                              {course.completionRate}% completion
                            </span>
                          </div>

                          {/* Pricing */}
                          <div className="flex items-center justify-between pt-4 border-t border-border">
                            <div className="flex items-center space-x-2">
                              <span className="text-2xl font-bold text-primary">
                                ${course.price}
                              </span>
                              {course.originalPrice > course.price && (
                                <span className="text-text-muted line-through">
                                  ${course.originalPrice}
                                </span>
                              )}
                            </div>
                            <Button
                              variant="primary"
                              size="sm"
                              className="btn-flow"
                              iconName="ArrowRight"
                              iconPosition="right"
                            >
                              Enroll Now
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="flex lg:hidden items-center justify-center space-x-4 mt-8">
          <Button
            variant="ghost"
            onClick={prevSlide}
            className="w-10 h-10 rounded-full border border-border"
            iconName="ChevronLeft"
          />
          <div className="flex space-x-2">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-200 ${
                  index === currentSlide ? 'bg-primary' : 'bg-border'
                }`}
              />
            ))}
          </div>
          <Button
            variant="ghost"
            onClick={nextSlide}
            className="w-10 h-10 rounded-full border border-border"
            iconName="ChevronRight"
          />
        </div>

        {/* View All Courses CTA */}
        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            onClick={handleViewAllCourses}
            className="btn-flow"
            iconName="ArrowRight"
            iconPosition="right"
          >
            View All Courses
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCoursesCarousel;