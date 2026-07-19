import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ResourcesHero from './sections/Hero';
import TopResources from './sections/TopResources';
import CategorySelector from './sections/CategorySelector';
import LevelSelector from './sections/LevelSelector';
import Recommendations from './sections/Recommendations';
import Ratings from './sections/Ratings';
import Collections from './sections/Collections';
import AIResourceFinder from './sections/AIResourceFinder';
import Trending from './sections/Trending';
import Roadmaps from './sections/Roadmaps';
import { stats } from './resourcesData';

const ResourcesHub = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedPath, setSelectedPath] = useState(null);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      <div className="mx-auto w-full max-w-7xl px-6 py-10 md:px-12 lg:px-16">
        <ResourcesHero stats={stats} onSearch={(q) => console.log('search', q)} />

        <div className="mt-10 grid gap-10">
          <TopResources onStart={(id) => console.log('start', id)} />

          <CategorySelector onSelect={setSelectedCategory} selected={selectedCategory} />

          {selectedCategory && (
            <LevelSelector selectedCategory={selectedCategory} onSelectPath={setSelectedPath} />
          )}

          <Recommendations category={selectedCategory} path={selectedPath} />

          <Ratings />

          <Collections />

          <AIResourceFinder />

          <Trending />

          <Roadmaps />
        </div>
      </div>
    </motion.div>
  );
};

export default ResourcesHub;
