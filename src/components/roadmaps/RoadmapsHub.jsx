import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Hero from './sections/Hero';
import MyActiveJourneys from './sections/MyActiveJourneys';
import JourneyView from './sections/JourneyView';
import TopicDetailsPanel from './sections/TopicDetailsPanel';
import Analytics from './sections/Analytics';
import Achievements from './sections/Achievements';
import AIRoadmapCoach from './sections/AIRoadmapCoach';
import RoadmapGenerator from './sections/RoadmapGenerator';
import Collections from './sections/Collections';
import FeaturedResources from './sections/FeaturedResources';
import { destinations } from './roadmapsData';

const RoadmapsHub = () => {
  const [selectedDestination, setSelectedDestination] = useState('amazon-sde');
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [view, setView] = useState('destinations'); // 'destinations' | 'journey'

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-white text-slate-900">
      <div className="mx-auto w-full max-w-7xl px-6 py-10 md:px-12 lg:px-16">
        <div className="grid gap-10">
          {view === 'destinations' ? (
            <>
              <Hero destinations={destinations} onSelectDestination={(d) => { setSelectedDestination(d.id); setView('journey'); }} />
              <MyActiveJourneys onContinue={(id) => { setSelectedDestination(id); setView('journey'); }} />
              <Analytics />
              <Achievements />
              <AIRoadmapCoach />
              <RoadmapGenerator />
              <Collections />
            </>
          ) : (
            <>
              <button onClick={() => setView('destinations')} className="text-sm font-semibold text-purple-600 hover:text-purple-700">← Back to Destinations</button>
              <JourneyView roadmapId={selectedDestination} onSelectTopic={setSelectedTopic} />
              <FeaturedResources />
            </>
          )}
        </div>
      </div>

      {selectedTopic && <TopicDetailsPanel topic={selectedTopic} onClose={() => setSelectedTopic(null)} />}
    </motion.div>
  );
};

export default RoadmapsHub;
