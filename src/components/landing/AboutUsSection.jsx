import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Heart, Mail, Phone, MapPin } from 'lucide-react';
import Logo from '../Logo';

const AboutUsSection = () => {
  return (
    <section className="py-24 relative bg-background-alt border-t border-ui-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-text-primary mb-6 tracking-tight"
          >
            About <span className="text-primary">TechYatra</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-text-secondary"
          >
            TechYatra is an educational platform built to help students navigate their journey from learning fundamentals to securing their dream job.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {[
            {
              title: "Our Mission",
              icon: <Target className="w-8 h-8" />,
              desc: "Make placement preparation simple, structured and accessible for every student.",
              color: "bg-blue-100 text-blue-600",
              borderColor: "border-blue-200"
            },
            {
              title: "Our Vision",
              icon: <Eye className="w-8 h-8" />,
              desc: "To be the guiding light for millions of students starting their tech careers globally.",
              color: "bg-emerald-100 text-emerald-600",
              borderColor: "border-emerald-200"
            },
            {
              title: "Our Values",
              icon: <Heart className="w-8 h-8" />,
              desc: "Student-first approach, quality content, transparency, and continuous innovation.",
              color: "bg-rose-100 text-rose-600",
              borderColor: "border-rose-200"
            }
          ].map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 rounded-3xl text-center border border-ui-border shadow-card hover:shadow-soft transition-all duration-300 hover:-translate-y-2"
            >
              <div className={`mx-auto w-16 h-16 rounded-2xl flex items-center justify-center mb-6 border ${card.borderColor} ${card.color}`}>
                {card.icon}
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-4">{card.title}</h3>
              <p className="text-text-secondary leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Small Contact Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto bg-white p-8 md:p-10 rounded-[2rem] border border-ui-border shadow-soft flex flex-col sm:flex-row items-center gap-8 text-center sm:text-left"
        >
          <div className="flex-shrink-0">
            <div className="bg-background-alt p-6 rounded-3xl border border-ui-border">
              <Logo />
            </div>
          </div>
          
          <div className="flex flex-col gap-4">
            <h3 className="text-2xl font-bold text-text-primary">Get In Touch</h3>
            
            <div className="space-y-3 text-text-secondary font-medium">
              <a href="mailto:contact@techyatra.com" className="flex items-center gap-3 hover:text-primary transition-colors justify-center sm:justify-start">
                <Mail className="w-5 h-5 text-primary" />
                contact@techyatra.com
              </a>
              <a href="tel:+919876543210" className="flex items-center gap-3 hover:text-primary transition-colors justify-center sm:justify-start">
                <Phone className="w-5 h-5 text-primary" />
                +91 88751xxxxx
              </a>
              <div className="flex items-center gap-3 justify-center sm:justify-start">
                <MapPin className="w-5 h-5 text-primary" />
               Jaipur, India
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default AboutUsSection;
