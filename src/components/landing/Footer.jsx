import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import Logo from '../Logo';

const Footer = ({ onNavigate }) => {
  return (
    <footer className="bg-white border-t border-ui-border pt-16 pb-8 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="mb-6">
              <Logo />
            </div>
            <p className="text-text-secondary max-w-xs mb-6 font-medium leading-relaxed">
              Your Journey to Placements Starts Here. Master DSA, prepare company-wise, and accelerate your career.
            </p>
            <div className="flex items-center gap-4 text-text-secondary">
              <a href="#" className="hover:text-primary hover:bg-primary-light transition-colors p-2 rounded-xl bg-background border border-ui-border shadow-sm">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-primary hover:bg-primary-light transition-colors p-2 rounded-xl bg-background border border-ui-border shadow-sm">
                <Github className="w-5 h-5" />
              </a>
              <a href="mailto:hello@techyatra.com" className="hover:text-primary hover:bg-primary-light transition-colors p-2 rounded-xl bg-background border border-ui-border shadow-sm">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-text-primary font-bold mb-6 text-lg">Quick Links</h4>
            <ul className="space-y-4 font-medium">
              <li>
                <button onClick={() => onNavigate('home')} className="text-text-secondary hover:text-primary transition-colors">Home</button>
              </li>
              <li>
                <button onClick={() => onNavigate('blogs')} className="text-text-secondary hover:text-primary transition-colors">Blogs</button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="text-text-secondary hover:text-primary transition-colors">About Us</button>
              </li>
            </ul>
          </div>

          {/* Legal / Contact */}
          <div>
            <h4 className="text-text-primary font-bold mb-6 text-lg">Contact</h4>
            <ul className="space-y-4 text-text-secondary font-medium">
              <li>contact@techyatra.com</li>
              <li>+91 98765 43210</li>
              <li>Bangalore, India</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-ui-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-text-secondary text-sm font-medium">
            © 2026 TechYatra. All rights reserved.
          </p>
          <p className="text-text-secondary text-sm font-medium">
            Crafted with ❤️ by <span className="text-primary font-bold">Chirayu Vaishnav</span>
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
