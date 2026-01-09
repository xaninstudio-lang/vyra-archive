import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Journal() {
  const [activeFilter, setActiveFilter] = useState('ALL');

  const categories = ['ALL', 'MINDSET', 'TRAINING', 'THE LAB', 'CULTURE'];

  const entries = [
    { id: 1, title: "DISCIPLINE IS NOT A MOOD", excerpt: "Motivation fails. Systems don’t.", category: "MINDSET", date: "04.02" },
    { id: 2, title: "TRAIN WHEN YOU DON’T WANT TO", excerpt: "Discipline begins where motivation ends.", category: "MINDSET", date: "04.01" },
    { id: 3, title: "WHY WE TEST EVERYTHING", excerpt: "Failure in the lab prevents failure in the field.", category: "THE LAB", date: "03.28" },
    { id: 4, title: "CONSISTENCY IS BORING. THAT’S WHY IT WORKS.", excerpt: "The 1% is found in the repetitive mundane.", category: "MINDSET", date: "03.25" },
    { id: 5, title: "GEAR SHOULD NEVER DISTRACT YOU", excerpt: "Eliminating the noise of movement.", category: "CULTURE", date: "03.20" },
    { id: 6, title: "WHAT WE MEAN BY ELITE", excerpt: "High standards are a choice, not a gift.", category: "CULTURE", date: "03.15" },
  ];

  const filteredEntries = activeFilter === 'ALL' 
    ? entries 
    : entries.filter(e => e.category === activeFilter);

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-40 pb-20 px-6 md:px-12 selection:bg-brand-red">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <header className="mb-24">
          <h1 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter mb-4">JOURNAL</h1>
          <p className="text-[10px] font-mono tracking-[0.4em] uppercase text-white/40">Notes on discipline, training, and control.</p>
        </header>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-8 mb-20 border-b border-white/5 pb-8">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`text-[9px] font-bold uppercase tracking-[0.3em] transition-colors ${
                activeFilter === cat ? 'text-brand-red' : 'text-white/20 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Entry List */}
        <div className="space-y-1">
          {filteredEntries.map((entry) => (
            <motion.div
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              key={entry.id}
              className="group border-b border-white/5 py-12"
            >
              <Link to={`/journal/${entry.id}`} className="block">
                <div className="flex justify-between items-start mb-4">
                   <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter group-hover:text-brand-red transition-all duration-500">
                    {entry.title}
                  </h2>
                </div>
                <p className="text-white/40 text-sm uppercase tracking-widest mb-6 max-w-xl line-clamp-2">
                  {entry.excerpt}
                </p>
                <div className="flex gap-4 items-center">
                  <span className="text-[9px] font-mono text-brand-red tracking-widest uppercase">{entry.category}</span>
                  <span className="w-4 h-[1px] bg-white/10" />
                  <span className="text-[9px] font-mono text-white/20 tracking-widest uppercase">{entry.date}</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}