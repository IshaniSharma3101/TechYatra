import React, { useRef } from 'react';
import HeroSection from './HeroSection';
import FeaturesSection from './FeaturesSection';
import WhyTechYatraSection from './WhyTechYatraSection';
import BlogsPreviewSection from './BlogsPreviewSection';
import AboutUsSection from './AboutUsSection';
import Footer from './Footer';

const LandingPage = ({ onStart, onExplore }) => {
  const heroRef = useRef(null);
  const blogsRef = useRef(null);
  const aboutRef = useRef(null);

  const handleNavigate = (section) => {
    if (section === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (section === 'blogs') {
      blogsRef.current?.scrollIntoView({ behavior: 'smooth' });
    } else if (section === 'about') {
      aboutRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen">
      <div className="relative z-10">
        <div ref={heroRef} id="home">
          <HeroSection onStart={onStart} onExplore={onExplore} />
        </div>
        
        <FeaturesSection />
        <WhyTechYatraSection />
        
        <div ref={blogsRef} id="blogs">
          <BlogsPreviewSection />
        </div>
        
        <div ref={aboutRef} id="about">
          <AboutUsSection />
        </div>
        
        <Footer onNavigate={handleNavigate} />
      </div>
    </div>
  );
};

export default LandingPage;
