import React from 'react';
import { motion } from 'framer-motion';

export default function Motion() {
  const clips = [
    { id: 1, title: "Kinetic_Fabric", size: "h-[600px]", src: "/item-1.jpg" },
    { id: 2, title: "Neural_Response", size: "h-[400px]", src: "/item-2.jpg" },
    { id: 3, title: "Aero_Dynamics", size: "h-[500px]", src: "/item-3.jpg" },
    { id: 4, title: "Liquid_Carbon", size: "h-[450px]", src: "/item-1.jpg" },
  ];

  return (
    <div className="min-h-screen bg-[#050505] pt-32 pb-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-brand-red font-mono text-[10px] tracking-[0.5em] uppercase"
          >
            Visual_Study // 004
          </motion.span>
          <h1 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter mt-4">
            MOTION <span className="text-white/10">STUDIES.</span>
          </h1>
        </div>

        {/* Masonry-Style Experimental Gallery */}
        <div className="columns-1 md:columns-2 lg:columns-2 gap-8 space-y-8">
          {clips.map((clip, i) => (
            <motion.div
              key={clip.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className={`relative group bg-[#0A0A0A] border border-white/5 overflow-hidden ${clip.size}`}
            >
              <img 
                src={clip.src} 
                alt={clip.title}
                className="w-full h-full object-cover grayscale opacity-30 group-hover:opacity-60 group-hover:scale-105 transition-all duration-1000 ease-out"
              />
              
              {/* Technical Overlay */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="flex justify-between items-end border-t border-white/10 pt-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <span className="font-mono text-[10px] tracking-widest text-white/40 uppercase">
                    {clip.title}
                  </span>
                  <span className="font-mono text-[9px] text-brand-red uppercase animate-pulse">
                    Live_Feed
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Textual Context */}
        <div className="mt-32 max-w-2xl">
          <p className="text-white/20 text-xs font-mono uppercase tracking-[0.3em] leading-relaxed">
            The way a garment moves is as critical as the protection it provides. 
            These studies track the intersection of kinetic energy and high-performance textiles.
          </p>
        </div>
      </div>
    </div>
  );
}