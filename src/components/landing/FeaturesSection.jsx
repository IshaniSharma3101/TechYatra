import React from 'react';
import { motion } from 'framer-motion';
import { Map, Building2, Bot, LineChart, FileQuestion, Library } from 'lucide-react';

const features = [
  {
    title: "Personalized Roadmaps",
    description: "Structured learning paths for different career goals.",
    icon: <Map className="w-6 h-6" />,
    color: "bg-primary text-white"
  },
  {
    title: "Company-wise Preparation",
    description: "Prepare specifically for Amazon, OneBanc, TCS, Infosys and more.",
    icon: <Building2 className="w-6 h-6" />,
    color: "bg-primary-light text-primary-dark"
  },
  {
    title: "AI Mentor",
    description: "Instant guidance for interviews, DSA and career planning.",
    icon: <Bot className="w-6 h-6" />,
    color: "bg-blue-100 text-blue-600"
  },
  {
    title: "Progress Tracking",
    description: "Monitor your placement preparation journey seamlessly.",
    icon: <LineChart className="w-6 h-6" />,
    color: "bg-status-progress text-white"
  },
  {
    title: "Interview Questions",
    description: "Curated technical and HR questions from real experiences.",
    icon: <FileQuestion className="w-6 h-6" />,
    color: "bg-orange-100 text-orange-600"
  },
  {
    title: "Resource Hub",
    description: "High-quality learning resources consolidated in one place.",
    icon: <Library className="w-6 h-6" />,
    color: "bg-status-completed text-white"
  }
];

const FeaturesSection = () => {
  return (
    <section className="py-24 relative bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-text-primary mb-6 tracking-tight"
          >
            Everything You Need To <br />
            <span className="text-primary">Crack Placements</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-text-secondary"
          >
            We provide all the tools, resources, and guidance required to land your dream job, organized in a beautiful learning environment.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-3xl border border-ui-border shadow-card hover:shadow-soft transition-all duration-300 group"
            >
              <div className={`inline-flex p-4 rounded-2xl ${feature.color} mb-6`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-3">
                {feature.title}
              </h3>
              <p className="text-text-secondary leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FeaturesSection;
