import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="bg-[#050505] min-h-screen text-white overflow-hidden">
      {/* 1. HERO SECTION: SCULPTED & CALM */}
      <section className="relative h-screen flex items-center px-6 md:px-12">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="z-10"
          >
            <span className="text-brand-red font-mono text-[10px] tracking-[0.5em] uppercase opacity-60 mb-6 block">
              Project_XK // Initializing
            </span>
            <h1 className="text-7xl md:text-9xl font-black italic uppercase tracking-tighter leading-[0.8] mb-8">
              UNYIELDING <br />
              <span className="text-white/20">DISCIPLINE.</span>
            </h1>
            <p className="max-w-md text-white/40 text-sm uppercase tracking-widest leading-relaxed mb-10">
              Technical gear for those who operate in the margins. No noise. Just performance.
            </p>
            <div className="flex gap-8 items-center">
              <Link to="/shop" className="bg-white text-black px-10 py-5 font-black uppercase tracking-[0.2em] text-[10px] hover:bg-brand-red hover:text-white transition-all duration-500">
                Explore Arsenal
              </Link>
              <Link to="/the-lab" className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 hover:text-white transition-all flex items-center gap-2 group">
                Access Lab <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>

          {/* BACKGROUND DECOR / IMAGE */}
          <motion.div 
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative hidden lg:block"
          >
            <div className="aspect-[4/5] bg-[#0A0A0A] border border-white/5 relative overflow-hidden">
              <img 
                src="/Gemini_Generated_Image_my30vpmy30vpmy30.png" 
                alt="Main Hero" 
                className="w-full h-full object-cover opacity-40 grayscale hover:opacity-60 transition-opacity duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
            </div>
            {/* Minimalist Graphic Element */}
            <div className="absolute -bottom-10 -right-10 w-64 h-64 border border-white/5 -z-10" />
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[1px] h-12 bg-gradient-to-b from-white/20 to-transparent"
        />
      </section>

      {/* 2. CONTEXT SECTION: MINIMAL PHILOSOPHY */}
      <section className="py-32 px-6 md:px-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8">
            <div className="space-y-4">
              <h3 className="text-brand-red font-mono text-[9px] tracking-widest uppercase italic">01 // Material</h3>
              <p className="text-lg font-bold uppercase tracking-tight italic">Carbon-Weave Integration</p>
              <p className="text-white/30 text-xs leading-relaxed uppercase tracking-wider">Every fiber is chosen for its structural integrity under high-intensity movement.</p>
            </div>
            <div className="space-y-4">
              <h3 className="text-brand-red font-mono text-[9px] tracking-widest uppercase italic">02 // Motion</h3>
              <p className="text-lg font-bold uppercase tracking-tight italic">Zero-Drag Architecture</p>
              <p className="text-white/30 text-xs leading-relaxed uppercase tracking-wider">Designed to disappear. The gear reacts to your body, not the other way around.</p>
            </div>
            <div className="space-y-4">
              <h3 className="text-brand-red font-mono text-[9px] tracking-widest uppercase italic">03 // Intent</h3>
              <p className="text-lg font-bold uppercase tracking-tight italic">The 1% Standard</p>
              <p className="text-white/30 text-xs leading-relaxed uppercase tracking-wider">We don't build for the masses. We build for the disciplined few who refuse to compromise.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}