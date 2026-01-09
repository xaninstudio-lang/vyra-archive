import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle2, Package, MessageSquare, ArrowRight } from 'lucide-react';

export default function Success() {
  // We generate a fake "Deployment ID" for that elite feel
  const deploymentId = `VYRA-${Math.random().toString(36).toUpperCase().substring(2, 10)}`;

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center px-6 pt-20">
      <div className="max-w-2xl w-full">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-[#0A0A0A] border border-white/5 p-8 md:p-16 text-center relative overflow-hidden"
        >
          {/* Scanning Line Effect */}
          <motion.div 
            animate={{ top: ['0%', '100%', '0%'] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="absolute left-0 w-full h-[1px] bg-brand-red/30 z-0"
          />

          <div className="relative z-10">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 12, delay: 0.2 }}
              className="w-20 h-20 bg-brand-red rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_50px_rgba(255,0,0,0.3)]"
            >
              <CheckCircle2 size={40} className="text-white" />
            </motion.div>

            <h1 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter mb-4 text-white">
              DEPLOYMENT <br /> SYNCHRONIZED<span className="text-brand-red">.</span>
            </h1>
            
            <p className="text-white/40 font-mono text-xs uppercase tracking-[0.4em] mb-12">
              ID: {deploymentId} // STATUS: AWAITING_VERIFICATION
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
              <div className="bg-black/50 p-6 border border-white/5 text-left">
                <Package className="text-brand-red mb-3" size={20} />
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/30">Next Step</h4>
                <p className="text-sm font-bold uppercase mt-1 text-white">Manual Verification</p>
              </div>
              <div className="bg-black/50 p-6 border border-white/5 text-left">
                <MessageSquare className="text-brand-red mb-3" size={20} />
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/30">WhatsApp</h4>
                <p className="text-sm font-bold uppercase mt-1 text-white">Direct Line Open</p>
              </div>
            </div>

            <div className="bg-brand-red/5 border border-brand-red/20 p-4 mb-12">
               <p className="text-[9px] font-mono text-brand-red uppercase tracking-widest leading-relaxed">
                 ORDER LOGGED. WE ARE VERIFYING YOUR TRANSACTION ID NOW. YOU WILL RECEIVE A CONFIRMATION VIA WHATSAPP SHORTLY.
               </p>
            </div>

            <div className="flex flex-col gap-4">
              <Link 
                to="/shop" 
                className="w-full bg-white text-black py-5 font-black uppercase tracking-[0.2em] text-xs hover:bg-brand-red hover:text-white transition-all duration-300"
              >
                Return to HQ
              </Link>
              <button className="text-[10px] font-mono text-white/20 hover:text-white transition-colors uppercase tracking-[0.2em]">
                View Secure Receipt
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}