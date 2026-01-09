import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Activity, Shield, FlaskConical, Repeat } from 'lucide-react';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2, duration: 1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="bg-[#050505] text-white pt-40 pb-32 px-6 md:px-12 selection:bg-brand-red selection:text-white"
    >
      <div className="max-w-5xl mx-auto">
        
        {/* 1. Opening Statement */}
        <motion.section variants={itemVariants} className="text-center mb-48">
          <h1 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter mb-8 leading-none">
            DISCIPLINE IS <br />THE DIFFERENCE.
          </h1>
          <div className="max-w-md mx-auto space-y-2 opacity-40">
            <p className="text-[10px] font-mono tracking-[0.4em] uppercase">VYRA is not built for everyone.</p>
            <p className="text-[10px] font-mono tracking-[0.4em] uppercase">It’s built for those who train when motivation is gone.</p>
          </div>
        </motion.section>

        {/* 2. Owner’s Presence (Serika) */}
        <motion.section variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-48">
          <div className="relative aspect-[3/4] bg-[#0A0A0A] border border-white/5 overflow-hidden">
            <img 
              src="/serika-about.jpg" 
              alt="Serika - Founder" 
              className="w-full h-full object-cover grayscale brightness-75 hover:scale-105 transition-transform duration-[2s]"
            />
          </div>
          <div className="space-y-8">
            <div>
              <span className="text-brand-red font-mono text-[9px] tracking-[0.5em] uppercase">Founder · Athlete · Designer</span>
              <h2 className="text-4xl font-black italic uppercase tracking-tighter mt-4">Serika</h2>
            </div>
            <div className="space-y-6 text-white/40 text-xs uppercase tracking-[0.2em] leading-loose">
              <p>I built VYRA because most sportswear talks about performance—but very little understands discipline.</p>
              <p>This brand is a reflection of how I train. Quiet. Focused. Relentless.</p>
              <p className="text-white">No noise. No shortcuts. No excuses.</p>
            </div>
          </div>
        </motion.section>

        {/* 3. Philosophy */}
        <motion.section variants={itemVariants} className="mb-48 border-l border-brand-red pl-12 py-4">
          <h3 className="text-[10px] font-mono tracking-[0.6em] uppercase text-white/20 mb-12">Our Philosophy</h3>
          <div className="space-y-8 text-2xl md:text-3xl font-bold italic uppercase tracking-tighter">
            <p>Training is not a trend.</p>
            <p className="text-white/20">Progress is not loud.</p>
            <p>Discipline is built in silence.</p>
            <p className="text-white/40 text-sm font-medium tracking-widest normal-case italic mt-12 max-w-lg">
              VYRA exists for people who don’t need motivation posters—only gear that keeps up with their standards.
            </p>
          </div>
        </motion.section>

        {/* 4. Why VYRA (Bullet Precision) */}
        <motion.section variants={itemVariants} className="mb-48">
          <h3 className="text-center text-[10px] font-mono tracking-[0.6em] uppercase text-white/20 mb-20">Why VYRA</h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Activity size={20} />, title: "Engineered Fit", desc: "Designed for movement, not posing." },
              { icon: <Shield size={20} />, title: "Minimal Design", desc: "No loud logos. No distractions." },
              { icon: <FlaskConical size={20} />, title: "Tested in Lab", desc: "Every piece starts as an experiment." },
              { icon: <Repeat size={20} />, title: "Built for Longevity", desc: "Survives the repetition." },
            ].map((point, i) => (
              <div key={i} className="group p-6 border border-white/5 bg-[#0A0A0A]/50 hover:border-brand-red/30 transition-all duration-500">
                <div className="text-white/20 group-hover:text-brand-red transition-colors mb-4">{point.icon}</div>
                <h4 className="text-[10px] font-black uppercase tracking-widest mb-2">{point.title}</h4>
                <p className="text-[9px] text-white/30 uppercase leading-relaxed">{point.desc}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* 5. The Lab Connection */}
        <motion.section variants={itemVariants} className="bg-[#0A0A0A] border border-white/5 p-12 md:p-20 text-center mb-48">
          <h3 className="text-brand-red font-mono text-[9px] tracking-[0.5em] uppercase mb-6 text-center">Born in The Lab</h3>
          <p className="text-white/40 text-xs uppercase tracking-[0.2em] leading-loose max-w-2xl mx-auto mb-10">
            Before a product reaches the Shop, it lives in The Lab. This is where materials are tested, silhouettes are refined, and nothing passes unless it earns its place.
          </p>
          <Link to="/the-lab" className="inline-block border border-brand-red text-brand-red px-8 py-3 text-[9px] font-bold uppercase tracking-[0.3em] hover:bg-brand-red hover:text-white transition-all duration-500">
            Enter The Lab
          </Link>
        </motion.section>

        {/* 6. Signature */}
        <motion.section variants={itemVariants} className="text-center mb-48">
          <blockquote className="text-4xl md:text-5xl font-black italic uppercase tracking-tighter mb-4">
            “Motivation fades. Discipline doesn’t.”
          </blockquote>
          <cite className="text-[10px] font-mono tracking-[0.4em] uppercase text-white/20 not-italic">
            — Serika, Founder of VYRA
          </cite>
        </motion.section>

        {/* 7. Closing Section */}
        <motion.section variants={itemVariants} className="text-center">
          <div className="max-w-md mx-auto mb-12">
            <p className="text-xs uppercase tracking-[0.2em] leading-loose text-white/40">
              VYRA isn’t about looking athletic. It’s about committing to the work—every day. <br />
              <span className="text-white">If that’s you, you already belong here.</span>
            </p>
          </div>
          <button className="bg-white text-black px-12 py-5 font-black uppercase tracking-[0.2em] text-[10px] hover:bg-brand-red hover:text-white transition-all duration-700">
            Join The Disciplined
          </button>
        </motion.section>

      </div>
    </motion.div>
  );
}