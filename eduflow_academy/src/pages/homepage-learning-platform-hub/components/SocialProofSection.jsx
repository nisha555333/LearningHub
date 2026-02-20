import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const SocialProofSection = () => {
  const navigate = useNavigate();

  const stats = [
    {
      number: '500K+',
      label: 'Active Learners',
      icon: 'Users',
      color: 'primary'
    },
    {
      number: '95%',
      label: 'Completion Rate',
      icon: 'TrendingUp',
      color: 'success'
    },
    {
      number: '4.9/5',
      label: 'Average Rating',
      icon: 'Star',
      color: 'warning'
    },
    {
      number: '85%',
      label: 'Career Advancement',
      icon: 'Award',
      color: 'accent'
    }
  ];

  const partnerships = [
    {
      name: 'Google',
      logo: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      type: 'Technology Partner'
    },
    {
      name: 'Microsoft',
      logo: 'https://images.unsplash.com/photo-1633419461186-7d40a38105ec?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      type: 'Certification Partner'
    },
    {
      name: 'Amazon',
      logo: 'https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      type: 'Cloud Partner'
    },
    {
      name: 'Meta',
      logo: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      type: 'Industry Partner'
    },
    {
      name: 'Netflix',
      logo: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      type: 'Hiring Partner'
    },
    {
      name: 'Spotify',
      logo: 'https://images.unsplash.com/photo-1611339555312-e607c8352fd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      type: 'Hiring Partner'
    }
  ];

  const testimonials = [
    {
      id: 1,
      name: 'Alex Thompson',
      role: 'Software Engineer at Google',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
      content: 'EduFlow Academy transformed my career. The hands-on projects and mentorship helped me land my dream job at Google.',
      rating: 5,
      course: 'Full-Stack Development'
    },
    {
      id: 2,
      name: 'Sarah Chen',
      role: 'Data Scientist at Netflix',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
      content: 'The data science program is incredibly comprehensive. I went from marketing to data science in just 8 months.',
      rating: 5,
      course: 'Data Science & ML'
    },
    {
      id: 3,
      name: 'Marcus Johnson',
      role: 'UX Designer at Airbnb',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
      content: 'The UX program gave me the skills and portfolio I needed to break into design. The community support was amazing.',
      rating: 5,
      course: 'UX/UI Design'
    }
  ];

  const mediaFeatures = [
    {
      outlet: 'TechCrunch',
      headline: 'EduFlow Academy Revolutionizes Online Learning',
      date: '2024',
      logo: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80'
    },
    {
      outlet: 'Forbes',
      headline: 'Top 10 EdTech Platforms Transforming Careers',
      date: '2024',
      logo: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80'
    },
    {
      outlet: 'Wired',
      headline: 'The Future of Professional Development',
      date: '2024',
      logo: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80'
    }
  ];

  const handleJoinCommunity = () => {
    navigate('/community-campus-social-learning-hub');
  };

  const handleStartLearning = () => {
    navigate('/course-catalog-discovery-engine');
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-4">
            Trusted by Learners Worldwide
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto mb-12">
            Join a global community of learners who are transforming their careers with EduFlow Academy
          </p>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className={`w-16 h-16 bg-${stat.color}-100 rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                  <Icon name={stat.icon} size={32} className={`text-${stat.color}-600`} />
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-text-secondary font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Partnerships Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-text-primary mb-4">
              Trusted by Industry Leaders
            </h3>
            <p className="text-text-secondary">
              Our partnerships ensure you learn the most relevant skills for today's job market
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {partnerships.map((partner, index) => (
              <div key={index} className="text-center group">
                <div className="bg-surface rounded-xl p-6 hover:shadow-md transition-all duration-200 group-hover:bg-white">
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    className="w-12 h-12 mx-auto mb-3 object-contain grayscale group-hover:grayscale-0 transition-all duration-200"
                  />
                  <p className="font-semibold text-text-primary text-sm mb-1">
                    {partner.name}
                  </p>
                  <p className="text-xs text-text-muted">
                    {partner.type}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-text-primary mb-4">
              What Our Learners Say
            </h3>
            <p className="text-text-secondary">
              Real stories from real people who transformed their careers
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-surface rounded-2xl p-6 hover:shadow-md transition-shadow duration-200">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Icon key={i} name="Star" size={16} className="text-warning-500 fill-current" />
                  ))}
                </div>
                
                <blockquote className="text-text-primary mb-6 italic">
                  "{testimonial.content}"
                </blockquote>
                
                <div className="flex items-center space-x-3">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-text-primary">{testimonial.name}</p>
                    <p className="text-sm text-text-secondary">{testimonial.role}</p>
                    <p className="text-xs text-primary">{testimonial.course}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Media Coverage */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-text-primary mb-4">
              Featured In
            </h3>
            <p className="text-text-secondary">
              Recognized by leading publications for innovation in education
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {mediaFeatures.map((feature, index) => (
              <div key={index} className="bg-white border border-border rounded-xl p-6 hover:shadow-md transition-shadow duration-200">
                <div className="flex items-center space-x-3 mb-4">
                  <Image
                    src={feature.logo}
                    alt={feature.outlet}
                    className="w-8 h-8 object-contain"
                  />
                  <div>
                    <p className="font-semibold text-text-primary">{feature.outlet}</p>
                    <p className="text-xs text-text-muted">{feature.date}</p>
                  </div>
                </div>
                <h4 className="font-medium text-text-primary hover:text-primary transition-colors cursor-pointer">
                  {feature.headline}
                </h4>
              </div>
            ))}
          </div>
        </div>

        {/* Recognition Badges */}
        <div className="bg-gradient-flow rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">
            Award-Winning Learning Platform
          </h3>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto">
            Recognized for excellence in online education, innovation in learning technology, and outstanding learner outcomes
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Icon name="Award" size={24} className="text-white" />
              </div>
              <p className="font-semibold">Best EdTech Platform</p>
              <p className="text-sm text-white/80">2024</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Icon name="Trophy" size={24} className="text-white" />
              </div>
              <p className="font-semibold">Innovation Award</p>
              <p className="text-sm text-white/80">2024</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Icon name="Users" size={24} className="text-white" />
              </div>
              <p className="font-semibold">Learner Choice</p>
              <p className="text-sm text-white/80">2024</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Icon name="Star" size={24} className="text-white" />
              </div>
              <p className="font-semibold">5-Star Rating</p>
              <p className="text-sm text-white/80">Consistent</p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="secondary"
              size="lg"
              onClick={handleStartLearning}
              className="bg-white/20 hover:bg-white/30 text-white border-white/30"
              iconName="ArrowRight"
              iconPosition="right"
            >
              Start Learning Today
            </Button>
            <Button
              variant="ghost"
              size="lg"
              onClick={handleJoinCommunity}
              className="text-white border-white/30 hover:bg-white/10"
            >
              Join Our Community
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProofSection;