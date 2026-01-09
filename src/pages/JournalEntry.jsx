import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import { journalEntries } from '../data/journalData';

export default function JournalEntry() {
  const { id } = useParams();
  const entry = journalEntries.find(e => e.id === id);
  
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  if (!entry) return <div className="min-h-screen bg-[#050505] flex items-center justify-center font-mono text-[10px] tracking-[0.5em] uppercase">Entry_Not_Found</div>;

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-40 pb-32 px-6 selection:bg-brand-red">
      <motion.div className="fixed top-0 left-0 right-0 h-[2px] bg-brand-red z-[110] origin-left" style={{ scaleX }} />

      <article className="max-w-2xl mx-auto">
        <header className="mb-20">
          <span className="text-brand-red font-mono text-[9px] tracking-[0.5em] uppercase mb-4 block">
            {entry.category} · {entry.date}
          </span>
          <h1 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter leading-none mb-12">
            {entry.title}
          </h1>
          <p className="text-xl md:text-2xl font-medium tracking-tight uppercase leading-relaxed text-white">
            {entry.hook}
          </p>
        </header>

        <div className="space-y-12 text-white/50 text-base uppercase tracking-widest leading-loose">
          {entry.content.map((para, i) => (
            <React.Fragment key={i}>
              <p>{para}</p>
              {/* Placement rule: Image appears after first paragraph */}
              {i === 0 && (
                <div className="my-16 border border-white/5 bg-[#0A0A0A] aspect-video overflow-hidden">
                  <img src={entry.image} alt="Serika" className="w-full h-full object-cover grayscale opacity-40" />
                </div>
              )}
            </React.Fragment>
          ))}
          
          <blockquote className="text-3xl md:text-4xl font-light italic uppercase tracking-tighter text-white py-12 border-y border-brand-red/20 my-16">
            “{entry.quote}”
          </blockquote>

          <p className="text-white mt-20 pt-12 border-t border-white/5 italic">
            Do the work. Close the journal.
          </p>
        </div>
      </article>
    </div>
  );
}