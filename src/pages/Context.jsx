import React from 'react';
import { motion } from 'framer-motion';

export default function Context() {
  return (
    <div className="min-h-screen bg-[#050505] pt-40 pb-20 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-32"
        >
          <span className="text-brand-red font-mono text-[10px] tracking-[0.5em] uppercase mb-4 block">
            Protocol_000 // Philosophy
          </span>
          <h1 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter leading-none text-white">
            THE <br />
            <span className="text-white/10">CONTEXT.</span>
          </h1>
        </motion.div>

        {/* Text Grid - Sculpted & Calm */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-[10px] font-mono text-brand-red uppercase tracking-[0.3em]">Origin</p>
            <p className="text-white/40 text-sm leading-relaxed uppercase tracking-wider">
              Project XK emerged from a need for total restraint. In an industry of noise, 
              we chose silence. In a world of flash, we chose performance.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="space-y-6"
          >
            <p className="text-[10px] font-mono text-brand-red uppercase tracking-[0.3em]">Vision</p>
            <p className="text-white/40 text-sm leading-relaxed uppercase tracking-wider">
              The goal is not to be seen. The goal is to be capable. We design for the 
              1% who understand that true power doesn't need to shout.
            </p>
          </motion.div>
        </div>

        {/* Centerpiece Image - Minimal & Experimental */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="mt-40 aspect-video bg-[#0A0A0A] border border-white/5 relative overflow-hidden group"
        >
          <img 
            src="/item-3.jpg" 
            alt="Context Visual" 
            className="w-full h-full object-cover grayscale opacity-20 group-hover:opacity-40 transition-opacity duration-1000"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-[8px] font-mono text-white/10 tracking-[1em] uppercase">
              Beyond_Visual_Interface
            </span>
          </div>
        </motion.div>

        {/* Footer Note */}
        <div className="mt-40 text-center">
          <p className="text-white/10 text-[9px] font-mono tracking-[0.8em] uppercase">
            End of Briefing // XK_2026
          </p>
        </div>
      </div>
    </div>
  );
}