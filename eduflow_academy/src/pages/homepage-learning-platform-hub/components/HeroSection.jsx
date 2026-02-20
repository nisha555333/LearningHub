import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  const heroSlides = [
    {
      title: "Learning That Flows With You",
      subtitle: "Transform your career with personalized learning paths designed for real-world success",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      cta: "Start Learning Free",
      stats: "Join 500K+ learners worldwide"
    },
    {
      title: "Master Skills That Matter",
      subtitle: "Learn from industry experts and apply knowledge immediately in your current role",
      image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200",
      cta: "Explore Courses",
      stats: "95% completion rate"
    },
    {
      title: "Build Your Future Today",
      subtitle: "Connect with a community of learners and accelerate your professional growth",
      image: "https://images.pixabay.com/photo/2017/07/31/11/21/people-2557396_1280.jpg",
      cta: "Join Community",
      stats: "Average 40% salary increase"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const handleGetStarted = () => {
    navigate('/course-catalog-discovery-engine');
  };

  const handleJoinCommunity = () => {
    navigate('/community-campus-social-learning-hub');
  };

  return (
    <section className="relative bg-gradient-hero min-h-screen flex items-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-white rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-white rounded-full blur-2xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-white space-y-8 animate-reveal-up">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-sm font-medium">
                <Icon name="Sparkles" size={16} className="text-accent-300" />
                <span>New: AI-Powered Learning Paths</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                {heroSlides[currentSlide].title}
              </h1>
              
              <p className="text-xl lg:text-2xl text-white/90 leading-relaxed max-w-2xl">
                {heroSlides[currentSlide].subtitle}
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="secondary"
                size="lg"
                onClick={handleGetStarted}
                className="bg-white text-primary hover:bg-white/90 shadow-lg hover:shadow-xl transition-all duration-300 btn-flow"
                iconName="ArrowRight"
                iconPosition="right"
              >
                {heroSlides[currentSlide].cta}
              </Button>
              
              <Button
                variant="ghost"
                size="lg"
                onClick={handleJoinCommunity}
                className="text-white border-white/30 hover:bg-white/10 hover:border-white/50"
                iconName="Play"
                iconPosition="left"
              >
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="flex items-center space-x-6 text-white/80">
              <div className="flex items-center space-x-2">
                <Icon name="Users" size={20} />
                <span className="font-medium">{heroSlides[currentSlide].stats}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Star" size={20} className="text-accent-300" />
                <span className="font-medium">4.9/5 Rating</span>
              </div>
            </div>

            {/* Slide Indicators */}
            <div className="flex space-x-2">
              {heroSlides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide ? 'bg-white' : 'bg-white/30'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative animate-reveal-up delay-200">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={heroSlides[currentSlide].image}
                alt="Learning experience"
                className="w-full h-96 lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
            </div>

            {/* Floating Cards */}
            <div className="absolute -top-4 -left-4 bg-white rounded-lg p-4 shadow-lg animate-pulse-gentle">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-success-100 rounded-full flex items-center justify-center">
                  <Icon name="TrendingUp" size={20} className="text-success-600" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-text-primary">Career Growth</p>
                  <p className="text-xs text-text-secondary">+40% avg increase</p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 -right-4 bg-white rounded-lg p-4 shadow-lg animate-pulse-gentle delay-500">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                  <Icon name="Award" size={20} className="text-primary-600" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-text-primary">Certified</p>
                  <p className="text-xs text-text-secondary">Industry recognized</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60 animate-bounce">
        <Icon name="ChevronDown" size={24} />
      </div>
    </section>
  );
};

export default HeroSection;