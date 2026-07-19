import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, BookOpen, Code, FolderGit2, Database, MessageSquare, Bot, Trophy, Check, Sparkles } from 'lucide-react';

const milestones = [
  { id: 1, label: "Start Learning", icon: <BookOpen className="w-5 h-5" />, x: 20, toast: "Start Learning Unlocked" },
  { id: 2, label: "DSA", icon: <Code className="w-5 h-5" />, x: 60, toast: "DSA Unlocked" },
  { id: 3, label: "Projects", icon: <FolderGit2 className="w-5 h-5" />, x: 90, toast: "Projects Reached" },
  { id: 4, label: "Core Subjects", icon: <Database className="w-5 h-5" />, x: 60, toast: "Core Subjects Unlocked" },
  { id: 5, label: "Interview Prep", icon: <MessageSquare className="w-5 h-5" />, x: 20, toast: "Interview Prep Reached" },
  { id: 6, label: "AI Mentor", icon: <Bot className="w-5 h-5" />, x: 50, toast: "AI Mentor Unlocked" },
  { id: 7, label: "Dream Placement", icon: <Trophy className="w-5 h-5" />, x: 80, toast: "Dream Placement Reached!" },
];

const HeroSection = ({ onStart, onExplore }) => {
  const [activeNodeId, setActiveNodeId] = useState(3);
  const [toastMessage, setToastMessage] = useState(null);
  const [rippleNodeId, setRippleNodeId] = useState(null);

  const progressPercentage = Math.round(((activeNodeId - 1) / (milestones.length - 1)) * 100);
  const progressRatio = (activeNodeId - 1) / (milestones.length - 1);

  // Smooth pan/scroll offset to bring selected milestone into focus smoothly
  const panOffset = activeNodeId <= 2 ? 0 : activeNodeId <= 4 ? -18 : -36;

  const handleNodeClick = (node) => {
    setActiveNodeId(node.id);
    setRippleNodeId(node.id);
    setToastMessage(node.toast);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-background">
      
      {/* Soft background decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-background-alt -z-10 rounded-l-[100px]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="pt-4"
          >
            <h1 className="text-5xl md:text-6xl font-extrabold text-text-primary leading-tight mb-8 tracking-tight">
              Your Journey to <br/>
              <span className="text-primary">Placements</span> <br/>
              Starts Here
            </h1>
            
            <p className="text-lg text-text-secondary mb-8 max-w-xl leading-relaxed">
              Follow a proven, step-by-step path from learning fundamentals to securing your dream job. Organized, clear, and perfectly tailored for you.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center mt-4">
              <button 
                onClick={onStart}
                className="w-full sm:w-auto px-10 py-4 rounded-2xl bg-primary hover:bg-primary-dark text-white font-semibold transition-all duration-300 shadow-soft hover:-translate-y-1 flex items-center justify-center gap-2 text-lg"
              >
                Start Journey <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </motion.div>

          {/* Right Visuals - Interactive Winding Path */}
          <div className="relative flex flex-col justify-between py-2">
            
            {/* Overall Journey Progress Indicator */}
            <div className="flex items-center justify-between bg-white/90 backdrop-blur-md px-5 py-3 rounded-2xl border border-ui-border shadow-sm mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm font-semibold text-text-primary">Journey Progress</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-28 sm:w-36 h-2.5 bg-ui-border/50 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-primary rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercentage}%` }}
                    transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
                  />
                </div>
                <span className="text-xs font-bold text-primary">{progressPercentage}%</span>
              </div>
            </div>

            {/* Desktop & Large Tablet Interactive Winding SVG Roadmap */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, y: panOffset }}
              transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
              className="relative h-[560px] hidden lg:flex flex-col justify-between py-8 pl-10 overflow-visible"
            >
              {/* SVG Path connecting the nodes */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
                {/* Full Background Path */}
                <path 
                  d="M 60,60 Q 150,60 180,120 T 260,200 T 200,280 T 100,360 T 150,440 T 240,520" 
                  fill="none" 
                  stroke="#E3EEF8" 
                  strokeWidth="12" 
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Animated Progress Fill Path */}
                <motion.path 
                  d="M 60,60 Q 150,60 180,120 T 260,200 T 200,280 T 100,360 T 150,440 T 240,520" 
                  fill="none" 
                  stroke="#6FA8DC" 
                  strokeWidth="12" 
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: progressRatio }}
                  transition={{ duration: 0.75, ease: [0.4, 0, 0.2, 1] }}
                />
              </svg>

              {milestones.map((node, index) => {
                const isCompleted = node.id < activeNodeId;
                const isSelected = node.id === activeNodeId;
                const isPending = node.id > activeNodeId;

                let bgColor = "bg-white";
                let textColor = "text-text-secondary";
                let borderColor = "border-ui-border";
                let shadow = "shadow-sm";

                if (isCompleted) {
                  bgColor = "bg-status-completed";
                  textColor = "text-white";
                  borderColor = "border-transparent";
                } else if (isSelected) {
                  bgColor = "bg-status-progress";
                  textColor = "text-white";
                  borderColor = "border-transparent";
                  shadow = "shadow-soft";
                }

                return (
                  <motion.div 
                    key={node.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ 
                      opacity: isPending ? 0.55 : 1, 
                      scale: isSelected ? 1.15 : 1,
                      y: isSelected ? [0, -5, 0] : 0,
                    }}
                    transition={{ 
                      duration: 0.6,
                      y: { duration: 0.8, repeat: isSelected ? Infinity : 0, repeatDelay: 2 }
                    }}
                    onClick={() => handleNodeClick(node)}
                    className="relative z-10 flex items-center gap-4 cursor-pointer select-none group"
                    style={{ marginLeft: `${node.x}%`, transform: 'translateX(-50%)' }}
                  >
                    {/* Subtle Ripple Effect on click */}
                    {rippleNodeId === node.id && (
                      <motion.span
                        className="absolute w-14 h-14 rounded-full bg-primary/30 pointer-events-none"
                        initial={{ scale: 1, opacity: 0.8 }}
                        animate={{ scale: 1.85, opacity: 0 }}
                        transition={{ duration: 0.65, ease: "easeOut" }}
                      />
                    )}

                    <div className={`relative w-14 h-14 rounded-full flex items-center justify-center border-4 ${borderColor} ${bgColor} ${shadow} transition-transform duration-300 group-hover:scale-110`}>
                      {node.icon}
                      {isCompleted && (
                        <div className="absolute -top-1 -right-1 w-5 h-5 bg-status-completed border-2 border-white rounded-full flex items-center justify-center text-white">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                      )}
                    </div>

                    <div className={`bg-white px-4 py-2 rounded-xl border ${isSelected ? 'border-primary shadow-soft' : 'border-ui-border shadow-sm'} whitespace-nowrap transition-all duration-300`}>
                      <span className={`font-semibold text-sm ${isSelected ? 'text-primary font-bold' : 'text-text-primary'}`}>
                        {node.label}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Mobile / Tablet Responsive Interactive Journey Timeline (< lg) */}
            <div className="lg:hidden flex flex-col gap-3 py-4">
              {milestones.map((node) => {
                const isCompleted = node.id < activeNodeId;
                const isSelected = node.id === activeNodeId;
                const isPending = node.id > activeNodeId;

                return (
                  <motion.div
                    key={node.id}
                    onClick={() => handleNodeClick(node)}
                    whileTap={{ scale: 0.98 }}
                    className={`flex items-center justify-between p-3.5 rounded-xl border transition-all cursor-pointer ${
                      isSelected 
                        ? 'bg-white border-primary shadow-soft' 
                        : isCompleted 
                          ? 'bg-white/80 border-status-completed/30' 
                          : 'bg-white/50 border-ui-border opacity-65'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white ${
                        isCompleted ? 'bg-status-completed' : isSelected ? 'bg-status-progress' : 'bg-text-secondary/60'
                      }`}>
                        {isCompleted ? <Check className="w-5 h-5" /> : node.icon}
                      </div>
                      <span className={`font-semibold text-sm ${isSelected ? 'text-primary' : 'text-text-primary'}`}>
                        {node.label}
                      </span>
                    </div>
                    {isSelected && (
                      <span className="text-xs font-bold bg-primary/10 text-primary px-2.5 py-1 rounded-full">
                        Active
                      </span>
                    )}
                  </motion.div>
                );
              })}
            </div>

            {/* Subtle Milestone Toast Notification */}
            <AnimatePresence>
              {toastMessage && (
                <motion.div
                  key={toastMessage}
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => setToastMessage(null)}
                  className="absolute bottom-1 right-2 z-30 bg-text-primary text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-primary" />
                  <span>{toastMessage}</span>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
