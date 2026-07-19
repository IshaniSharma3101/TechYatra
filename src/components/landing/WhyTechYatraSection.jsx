import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle } from 'lucide-react';

const stats = [
  { label: "Career Paths", value: "10+" },
  { label: "Companies Covered", value: "50+" },
  { label: "Interview Questions", value: "500+" },
  { label: "Learning Resources", value: "1000+" }
];

const WhyTechYatraSection = () => {
  return (
    <section className="py-24 relative bg-background-alt border-y border-ui-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary-light border border-primary/20 mb-6 text-primary-dark text-sm font-bold tracking-wide"
          >
            Built By Students, For Students
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-text-primary mb-6 tracking-tight"
          >
            Why TechYatra?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-text-secondary"
          >
            Placement preparation is often confusing. We bridge the gap between confusion and clarity with structured learning.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          
          {/* The Problem */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-10 rounded-3xl border border-ui-border shadow-card relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-2 h-full bg-red-400"></div>
            <h3 className="text-2xl font-bold text-text-primary mb-8 flex items-center gap-3">
              <XCircle className="text-red-500 w-8 h-8" />
              The Problem
            </h3>
            <ul className="space-y-6">
              {["Don't know what to study", "Unsure of the right learning order", "Confused about company-specific patterns", "Lack of structured guidance"].map((item, i) => (
                <li key={i} className="flex items-start gap-4 text-text-secondary font-medium">
                  <div className="mt-1.5 w-2 h-2 rounded-full bg-red-400 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* The Solution */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-10 rounded-3xl border border-ui-border shadow-soft relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-2 h-full bg-status-completed"></div>
            <h3 className="text-2xl font-bold text-text-primary mb-8 flex items-center gap-3">
              <CheckCircle2 className="text-status-completed w-8 h-8" />
              The TechYatra Solution
            </h3>
            <ul className="space-y-6">
              {[
                "Clear, structured roadmaps", 
                "Targeted company-specific preparation", 
                "Instant AI guidance and doubt solving", 
                "Comprehensive progress tracking"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4 text-text-primary font-medium">
                  <CheckCircle2 className="w-5 h-5 text-status-completed shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-8 bg-white rounded-3xl border border-ui-border shadow-card hover:shadow-soft transition-shadow"
            >
              <div className="text-4xl font-extrabold text-primary mb-3">
                {stat.value}
              </div>
              <div className="text-sm text-text-secondary font-bold uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyTechYatraSection;
