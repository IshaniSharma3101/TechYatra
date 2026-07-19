import React from 'react';
import { Target, Map, Bot, BarChart2, Building2, ArrowRight, CheckCircle2, MessageSquare, Shield, Play } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-24 pt-12 pb-24 flex flex-col lg:flex-row items-center">
      
      {/* Left Content Column */}
      <div className="w-full lg:w-[55%] flex flex-col items-start z-10 relative">
        
        {/* Badge */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-6">
          <Target size={16} className="text-primary" />
          <span className="text-sm font-semibold text-primary">AI-Powered Placement OS</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-6xl font-heading font-extrabold text-dark leading-[1.15] tracking-tight mb-6">
          Your Placement<br />
          Journey<br />
          <span className="text-gradient">Planned by<br />TechYatra</span>
        </h1>

        {/* Subheading */}
        <p className="text-lg text-gray-600 mb-8 max-w-lg leading-relaxed">
          Track your progress, get personalized guidance, and crack your dream job with confidence.
        </p>

        {/* Feature Tags */}
        <div className="flex flex-wrap gap-4 mb-10 w-full max-w-lg">
          <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl shadow-sm border border-gray-100">
            <div className="bg-purple-100 p-1.5 rounded-lg"><Map size={16} className="text-purple-600" /></div>
            <span className="text-sm font-semibold text-gray-700">Personalized<br/><span className="font-normal text-xs text-gray-500">Roadmaps</span></span>
          </div>
          <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl shadow-sm border border-gray-100">
            <div className="bg-green-100 p-1.5 rounded-lg"><Bot size={16} className="text-green-600" /></div>
            <span className="text-sm font-semibold text-gray-700">AI Mentor<br/><span className="font-normal text-xs text-gray-500">24/7 Support</span></span>
          </div>
          <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl shadow-sm border border-gray-100">
            <div className="bg-orange-100 p-1.5 rounded-lg"><BarChart2 size={16} className="text-orange-600" /></div>
            <span className="text-sm font-semibold text-gray-700">Smart<br/><span className="font-normal text-xs text-gray-500">Tracker</span></span>
          </div>
          <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl shadow-sm border border-gray-100">
            <div className="bg-pink-100 p-1.5 rounded-lg"><Building2 size={16} className="text-pink-600" /></div>
            <span className="text-sm font-semibold text-gray-700">Company<br/><span className="font-normal text-xs text-gray-500">Preparation</span></span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-4 mb-12">
          <button className="bg-[#6b46c1] hover:bg-[#5536a3] text-white px-6 py-3.5 rounded-xl font-medium transition-all shadow-xl shadow-primary/30 flex items-center gap-2 text-base">
            Start Your Journey <ArrowRight size={18} />
          </button>
          <button className="bg-white hover:bg-gray-50 text-dark border border-gray-200 px-6 py-3.5 rounded-xl font-medium transition-all shadow-sm text-base">
            Explore Roadmaps
          </button>
        </div>

        {/* Social Proof */}
        <div className="flex items-center gap-4">
          <div className="flex -space-x-3">
            <img className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80" alt="Student" />
            <img className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80" alt="Student" />
            <img className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80" alt="Student" />
            <img className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80" alt="Student" />
          </div>
          <p className="text-sm text-gray-600 font-medium">
            <span className="text-primary font-bold text-base">Trusted</span> by <span className="text-primary font-bold text-base">50,000+</span> students<br/>
            <span className="text-gray-500 font-normal">and counting...</span>
          </p>
        </div>

      </div>

      {/* Right Content Column (Illustrations & Cards) */}
      <div className="w-full lg:w-[45%] h-[600px] relative mt-16 lg:mt-0">
        
        {/* Placeholder for the main illustration (Girl and Boy with laptops) */}
        {/* Using a nicely styled placeholder container so the user knows where to drop their image */}
        <div className="absolute inset-0 flex items-center justify-center">
            {/* Using an arbitrary image of students working to make it look decent, but styled to blend slightly */}
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Students learning" 
              className="w-full h-full object-cover rounded-3xl opacity-80 mix-blend-multiply filter blur-[2px] hidden" 
            />
            {/* Provide instruction text for the actual asset */}
            <div className="text-center p-8 border-2 border-dashed border-primary/30 rounded-3xl bg-primary/5 w-full h-[80%] flex flex-col items-center justify-center z-0">
               <span className="text-primary font-bold mb-2">Main Illustration Asset</span>
               <span className="text-sm text-gray-500">Replace this container with your transparent PNG of the students.</span>
            </div>
        </div>

        {/* Floating Card: Placement Readiness */}
        <div className="absolute top-0 right-[-20px] bg-white p-5 rounded-2xl shadow-xl shadow-primary/10 border border-gray-100 w-64 z-20 floating-card">
          <h4 className="font-semibold text-dark text-sm mb-4">Placement Readiness</h4>
          <div className="flex items-center gap-4">
            {/* Circular Progress */}
            <div className="relative w-16 h-16 flex-shrink-0">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path className="text-gray-100" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                <path className="text-blue-500" strokeWidth="3" strokeDasharray="72, 100" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-lg font-bold text-dark leading-none">72%</span>
                <span className="text-[9px] text-gray-500">Overall Score</span>
              </div>
            </div>
            {/* Mini bars */}
            <div className="flex-1 flex flex-col gap-2">
              <div className="flex justify-between items-center text-[10px] font-medium"><span className="text-gray-600">DSA</span><div className="flex items-center gap-1"><div className="w-8 h-1 rounded-full bg-green-500"></div><span className="text-dark">80%</span></div></div>
              <div className="flex justify-between items-center text-[10px] font-medium"><span className="text-gray-600">Core CS</span><div className="flex items-center gap-1"><div className="w-8 h-1 rounded-full bg-orange-400 w-6"></div><span className="text-dark">65%</span></div></div>
              <div className="flex justify-between items-center text-[10px] font-medium"><span className="text-gray-600">Aptitude</span><div className="flex items-center gap-1"><div className="w-8 h-1 rounded-full bg-blue-500 w-7"></div><span className="text-dark">70%</span></div></div>
              <div className="flex justify-between items-center text-[10px] font-medium"><span className="text-gray-600">Projects</span><div className="flex items-center gap-1"><div className="w-8 h-1 rounded-full bg-purple-500 w-[75%]"></div><span className="text-dark">75%</span></div></div>
            </div>
          </div>
        </div>

        {/* Floating Card: Today's Plan */}
        <div className="absolute top-32 left-[-10%] bg-white p-4 rounded-2xl shadow-xl shadow-primary/10 border border-gray-100 w-52 z-20 floating-card-delayed">
          <h4 className="font-semibold text-dark text-sm mb-3">Today's Plan</h4>
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-primary/20 flex items-center justify-center"><CheckCircle2 size={12} className="text-primary" /></div>
              <span className="text-xs text-gray-600 font-medium line-through decoration-gray-400">Solve 2 DSA Problems</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-primary/20 flex items-center justify-center"><CheckCircle2 size={12} className="text-primary" /></div>
              <span className="text-xs text-gray-600 font-medium line-through decoration-gray-400">Revise DBMS</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded border border-gray-200"></div>
              <span className="text-xs text-gray-600 font-medium">Aptitude Quiz</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded border border-gray-200"></div>
              <span className="text-xs text-gray-600 font-medium">Update Resume</span>
            </div>
          </div>
        </div>

        {/* Floating Card: AI Mentor Chat */}
        <div className="absolute bottom-24 left-10 bg-white p-4 rounded-2xl shadow-xl shadow-primary/10 border border-gray-100 w-64 z-30 floating-card">
          <h4 className="font-semibold text-dark text-sm mb-3 flex items-center gap-2">AI Mentor</h4>
          <div className="flex flex-col gap-3">
            <div className="flex justify-end">
              <div className="bg-primary/10 text-primary text-xs p-2 rounded-xl rounded-tr-sm max-w-[85%] font-medium">
                Which topic should I focus on today?
              </div>
            </div>
            <div className="flex items-end gap-2">
              <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                <Bot size={14} className="text-white" />
              </div>
              <div className="bg-gray-50 text-dark text-xs p-2.5 rounded-xl rounded-tl-sm border border-gray-100 flex-1 font-medium leading-relaxed">
                Focus on Graphs and DBMS today.<br/>You're doing great! 💪
              </div>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce"></div>
              <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
              <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
            </div>
          </div>
        </div>

        {/* Floating Card: Next Milestone */}
        <div className="absolute bottom-32 right-[-30px] bg-white p-4 rounded-2xl shadow-xl shadow-primary/10 border border-gray-100 w-56 z-20 floating-card-delayed">
           <h4 className="font-semibold text-dark text-sm mb-3">Next Milestone</h4>
           <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                 <Shield size={20} className="text-primary" />
              </div>
              <div className="flex-1">
                 <p className="text-xs font-semibold text-dark">Complete 150 DSA Problems</p>
                 <p className="text-[10px] text-right text-gray-500 font-medium mt-1">120 / 150</p>
              </div>
           </div>
           <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full w-[80%]"></div>
           </div>
        </div>
        
      </div>

      {/* Bottom Logos Banner */}
      <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 w-full max-w-5xl bg-white rounded-2xl shadow-lg border border-gray-100 p-6 z-40 hidden md:block">
        <p className="text-center text-sm text-gray-500 font-medium mb-4">Trusted by students aiming for</p>
        <div className="flex flex-wrap justify-center md:justify-between items-center gap-6 px-4">
          {/* Logo approximations since we don't have SVGs */}
          <div className="text-xl font-bold font-sans tracking-tighter"><span className="text-blue-500">G</span><span className="text-red-500">o</span><span className="text-yellow-500">o</span><span className="text-blue-500">g</span><span className="text-green-500">l</span><span className="text-red-500">e</span></div>
          <div className="flex items-center gap-1 font-semibold text-gray-600 text-lg">
            <div className="grid grid-cols-2 gap-0.5 w-4 h-4"><div className="bg-red-500"/><div className="bg-green-500"/><div className="bg-blue-500"/><div className="bg-yellow-500"/></div> Microsoft
          </div>
          <div className="font-bold text-lg font-sans tracking-tighter">amazon</div>
          <div className="flex items-center gap-1 font-bold text-lg text-red-600">
             <div className="w-5 h-5 bg-red-600 text-white flex items-center justify-center text-xs">A</div> Adobe
          </div>
          <div className="flex items-center gap-1 font-bold text-lg text-[#0052CC]">
             <Play size={16} fill="currentColor" className="transform -rotate-90" /> ATLASSIAN
          </div>
          <div className="font-bold text-lg text-red-600">ORACLE</div>
          <div className="font-bold text-sm leading-tight text-gray-800 flex items-center gap-1">
             <div className="w-4 h-4 bg-red-600 flex items-center justify-center text-[8px] text-white font-serif italic">ti</div>
             TEXAS<br/>INSTRUMENTS
          </div>
          <div className="font-bold text-xl text-[#013480] tracking-tighter">tcs</div>
          <div className="font-bold text-lg text-black">accenture</div>
        </div>
      </div>

    </section>
  );
};

export default Hero;
