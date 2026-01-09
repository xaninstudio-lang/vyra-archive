import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Instagram, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/5 pt-24 pb-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-20">
          
          {/* LEFT: Branding & Newsletter */}
          <div className="space-y-10">
            <div>
              <img 
                src="/logo.png" 
                alt="VYRA Logo" 
                className="h-6 w-auto object-contain opacity-30 mb-8"
              />
              <h2 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter leading-none text-white">
                JOIN THE <br />
                <span className="text-brand-red">DISCIPLINED.</span>
              </h2>
              <p className="text-white/40 mt-6 text-sm uppercase tracking-[0.2em] leading-relaxed max-w-sm">
                NO SALES. NO SPAM. ONLY INTEL ON NEW DROPS AND PERFORMANCE TECH.
              </p>
            </div>

            <form className="relative max-w-md group" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="ENTER_EMAIL_ADDRESS" 
                className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-brand-red transition-all font-mono text-[10px] tracking-widest uppercase text-white placeholder:text-white/10"
              />
              <button className="absolute right-0 bottom-4 text-white/20 hover:text-brand-red transition-colors">
                <ArrowRight size={20} />
              </button>
            </form>
          </div>

          {/* RIGHT: Navigation */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-10 text-[10px] font-bold tracking-[0.3em] uppercase">
            <div className="space-y-6">
              <p className="text-white/20">Access</p>
              <ul className="space-y-4 text-white/40">
                <li className="hover:text-white cursor-pointer transition-colors">Experiments</li>
                <li className="hover:text-white cursor-pointer transition-colors">The Lab</li>
                <li className="hover:text-white cursor-pointer transition-colors">Archives</li>
              </ul>
            </div>
            <div className="space-y-6">
              <p className="text-white/20">Protocol</p>
              <ul className="space-y-4 text-white/40">
                <li className="hover:text-white cursor-pointer transition-colors">Shipping</li>
                <li className="hover:text-white cursor-pointer transition-colors">Returns</li>
                <li className="hover:text-white cursor-pointer transition-colors">Contact</li>
              </ul>
            </div>
            <div className="space-y-6 hidden md:block">
              <p className="text-white/20">Social</p>
              <div className="flex flex-col gap-4 text-white/40">
                <Instagram size={18} className="hover:text-brand-red cursor-pointer transition-colors" />
                <Twitter size={18} className="hover:text-brand-red cursor-pointer transition-colors" />
                <Youtube size={18} className="hover:text-brand-red cursor-pointer transition-colors" />
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM STRIP */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[9px] font-mono text-white/10 tracking-[0.5em]">
            © 2026 VYRA_LABS. PROJECT_XK.
          </p>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              <span className="text-[9px] font-mono text-white/20 tracking-widest uppercase">System_Live</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}