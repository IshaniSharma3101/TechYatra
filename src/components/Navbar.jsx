import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

const Navbar = ({
  activePage,
  onHomeClick,
  onCompaniesClick,
  onResourcesClick,
  onRoadmapsClick,
  onAIMentorClick,
  onDashboardClick,
  onLoginClick,
  onSignupClick,
  onLogoutClick,
  isAuthenticated
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (section) => {
    setMobileMenuOpen(false);
    
    if (activePage !== 'home') {
      onHomeClick();
    }
    
    if (activePage === 'home') {
      if (section === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (section === 'blogs') {
        document.getElementById('blogs')?.scrollIntoView({ behavior: 'smooth' });
      } else if (section === 'about') {
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'AI Mentor', id: 'ai-mentor', onClick: () => { setMobileMenuOpen(false); onAIMentorClick && onAIMentorClick(); } },
    { name: 'Blogs', id: 'blogs' },
    { name: 'About Us', id: 'about' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/90 backdrop-blur-md border-b border-ui-border shadow-sm' : 'bg-transparent'
        }`}
      >
        <div className="mx-auto w-full max-w-7xl px-6 md:px-12 lg:px-16 h-20 flex items-center justify-between">
          {/* Logo */}
          <div onClick={() => handleNavClick('home')} className="flex-shrink-0 z-50 cursor-pointer">
            <Logo />
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-4">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => item.onClick ? item.onClick() : handleNavClick(item.id)}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors rounded-full ${
                    isActive ? 'text-text-primary font-semibold' : 'text-text-secondary hover:text-text-primary hover:bg-slate-50'
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>

          {/* Right Actions - Desktop */}
          <div className="hidden lg:flex items-center gap-4">
            {!isAuthenticated ? (
              <>
                <button
                  onClick={() => { setMobileMenuOpen(false); onLoginClick(); }}
                  className="px-6 py-2.5 text-sm font-semibold text-text-primary border border-ui-border rounded-full hover:bg-slate-50 transition-colors"
                >
                  Login
                </button>
                <button
                  onClick={() => { setMobileMenuOpen(false); onSignupClick(); }}
                  className="px-6 py-2.5 text-sm font-semibold text-white bg-primary rounded-full hover:bg-primary-dark transition-colors shadow-sm"
                >
                  Get Started
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => { setMobileMenuOpen(false); onDashboardClick(); }}
                  className="px-6 py-2.5 text-sm font-semibold text-text-primary border border-ui-border rounded-full hover:bg-slate-50 transition-colors"
                >
                  Dashboard
                </button>
                <button
                  onClick={() => { setMobileMenuOpen(false); onLogoutClick(); }}
                  className="px-6 py-2.5 text-sm font-semibold text-white bg-red-600 rounded-full hover:bg-red-700 transition-colors shadow-sm"
                >
                  Logout
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 -mr-2 text-text-primary z-50 focus:outline-none rounded-full hover:bg-slate-100"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-white/95 backdrop-blur-xl lg:hidden pt-24 px-6 pb-6 overflow-y-auto"
          >
            <div className="flex flex-col gap-6 items-center text-center mt-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => item.onClick ? item.onClick() : handleNavClick(item.id)}
                  className={`text-2xl font-semibold tracking-tight ${
                    activePage === item.id ? 'text-primary' : 'text-text-primary'
                  }`}
                >
                  {item.name}
                </button>
              ))}

              <div className="w-full h-px bg-ui-border my-4" />

              <div className="flex flex-col w-full gap-4">
                {!isAuthenticated ? (
                  <>
                    <button
                      onClick={() => { setMobileMenuOpen(false); onLoginClick(); }}
                      className="w-full py-4 text-lg font-semibold text-text-primary bg-slate-50 border border-ui-border rounded-full"
                    >
                      Login
                    </button>
                    <button
                      onClick={() => { setMobileMenuOpen(false); onSignupClick(); }}
                      className="w-full py-4 text-lg font-semibold text-white bg-primary rounded-full shadow-sm"
                    >
                      Get Started
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => { setMobileMenuOpen(false); onDashboardClick(); }}
                      className="w-full py-4 text-lg font-semibold text-text-primary bg-slate-50 border border-ui-border rounded-full"
                    >
                      Dashboard
                    </button>
                    <button
                      onClick={() => { setMobileMenuOpen(false); onLogoutClick(); }}
                      className="w-full py-4 text-lg font-semibold text-white bg-red-600 rounded-full shadow-sm"
                    >
                      Logout
                    </button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
