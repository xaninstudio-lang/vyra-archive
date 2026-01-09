import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export default function TheLab() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [emailInput, setEmailInput] = useState('');
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  // OWNER: Update this list to grant access to specific users
  const authorizedEmails = ['serika@vyra.com', 'admin@vyra.com'];

  const handleVerify = (e) => {
    e.preventDefault();
    if (authorizedEmails.includes(emailInput.toLowerCase())) {
      setIsAuthorized(true);
      setStatusMsg("ACCESS GRANTED.");
      // Small delay to let the user see the success message before the UI updates
    } else {
      setStatusMsg("PENDING VERIFICATION. ACCESS DENIED.");
      setEmailInput('');
    }
  };

  // This ensures if the user is authorized, we update the selected project view immediately
  const activeProject = selectedProject ? {
    ...selectedProject,
    isLocked: selectedProject.id !== 'PROJECT A-01' && !isAuthorized
  } : null;

  const projects = [
    {
      id: 'PROJECT A-01',
      name: 'VANTAGE_SHELL',
      status: 'IN TEST',
      statusColor: 'text-[#FF0000]',
      isLocked: false, // ALWAYS PUBLIC
      desc: 'Material Stress Testing: Compression wear tested under extended training cycles.',
      objective: 'Improve mobility without compromising compression.',
      observations: ['Fabric response: Stable', 'Fit behavior: Zero-drag', 'Wear fatigue: 400hrs+'],
      decision: 'Refine',
      img: '/serika-lab-testing.jpg'
    },
    {
      id: 'PROJECT S-02',
      name: 'NEURAL_KICKS',
      status: 'REFINING',
      statusColor: 'text-yellow-500',
      isLocked: !isAuthorized,
      desc: 'Fit Calibration: Reducing seam drag during compound movements.',
      objective: 'Normalize foot-to-ground feedback latency.',
      observations: ['Sensor drift: 0.02ms', 'Sole friction: Optimized', 'Arch support: High'],
      decision: 'Proceed',
      img: '/journal-serika-1.jpg'
    },
    {
      id: 'PROJECT R-03',
      name: 'RECOVERY_CORE',
      status: 'APPROVED',
      statusColor: 'text-green-500',
      isLocked: !isAuthorized,
      desc: 'Recovery Optimization: Post-training comfort without loss of structure.',
      objective: 'Accelerated thermal regulation post-exertion.',
      observations: ['Heat dissipation: 12% faster', 'Structure: Rigid', 'Comfort: High'],
      decision: 'Proceed to Production',
      img: '/journal-serika-2.jpg'
    }
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-brand-red font-sans">
      <div className="pt-40 pb-20 px-6 md:px-12 max-w-7xl mx-auto">
        
        <section className="max-w-2xl mb-32">
          <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter mb-8 uppercase text-white">THE LAB</h1>
          <div className="space-y-6 text-xl font-bold italic uppercase tracking-tighter text-white/40 leading-tight">
            <p>Most brands release products first and fix them later. <span className="text-white/80">We do the opposite.</span></p>
            <p>The Lab exists to test ideas under pressure before they are allowed to represent VYRA.</p>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-white/5 border border-white/5">
          {projects.map((project) => (
            <div 
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="bg-[#050505] p-10 text-left hover:bg-[#080808] transition-all group relative cursor-pointer min-h-[420px] flex flex-col justify-between"
            >
              {(project.id !== 'PROJECT A-01' && !isAuthorized) && (
                <div className="absolute top-0 right-0 p-4">
                  <span className="text-[8px] font-mono tracking-[0.3em] text-brand-red bg-brand-red/10 px-2 py-1 uppercase border border-brand-red/20">
                    LOCKED
                  </span>
                </div>
              )}
              
              <div>
                <div className="flex justify-between items-start mb-12">
                  <span className="text-[9px] font-mono tracking-widest text-white/20 uppercase">{project.id}</span>
                  <span className={`text-[9px] font-mono tracking-widest uppercase ${project.statusColor}`}>
                    {project.status}
                  </span>
                </div>
                <h3 className="text-2xl font-black italic tracking-tighter mb-4 group-hover:text-brand-red transition-colors uppercase">
                  {project.name}
                </h3>
                <p className={`text-[11px] uppercase tracking-widest leading-loose transition-all duration-700 ${(project.id !== 'PROJECT A-01' && !isAuthorized) ? 'blur-[5px] opacity-20' : 'text-white/40'}`}>
                  {project.desc}
                </p>
              </div>

              <div className="mt-12 flex items-center gap-3">
                <span className="text-[9px] font-mono tracking-widest text-brand-red uppercase">
                  {(project.id !== 'PROJECT A-01' && !isAuthorized) ? 'Restricted' : 'Access_Data //'}
                </span>
                <div className="h-[1px] w-8 bg-brand-red/30 group-hover:w-12 transition-all" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[200] bg-[#050505] flex justify-end"
          >
            <div className="w-full lg:w-[60%] h-full border-l border-white/10 p-8 md:p-20 overflow-y-auto relative">
              <button onClick={() => {setSelectedProject(null); setStatusMsg('');}} className="absolute top-10 right-10 text-white/20 hover:text-white transition-colors">
                <X size={32} strokeWidth={1} />
              </button>

              <div className="max-w-xl">
                <span className="text-brand-red font-mono text-[10px] tracking-[0.5em] uppercase mb-4 block">Archive_Entry</span>
                <h2 className="text-6xl font-black italic uppercase tracking-tighter mb-20">{selectedProject.name}</h2>

                {/* LOGIC CHECK: Show content if it's the public project OR if the user is authorized */}
                {(selectedProject.id === 'PROJECT A-01' || isAuthorized) ? (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-16">
                    <div>
                      <h4 className="text-[10px] font-mono tracking-[0.5em] text-white/20 uppercase mb-4">Objective</h4>
                      <p className="text-xl uppercase tracking-tight leading-relaxed font-bold">{selectedProject.objective}</p>
                    </div>
                    <div className="aspect-video bg-[#0A0A0A] border border-white/5 overflow-hidden">
                       <img src={selectedProject.img} alt="Laboratory Testing" className="w-full h-full object-cover grayscale opacity-30" />
                    </div>
                    <div className="border-l border-brand-red pl-8">
                       <h4 className="text-[10px] font-mono tracking-[0.5em] text-white/20 uppercase mb-6 italic">Observations</h4>
                       <ul className="space-y-4 text-[10px] uppercase tracking-[0.2em] text-white/60 font-mono">
                         {selectedProject.observations.map((obs, i) => <li key={i}>// {obs}</li>)}
                       </ul>
                    </div>
                    <div>
                      <h4 className="text-[10px] font-mono tracking-[0.5em] text-white/20 uppercase mb-4">Decision</h4>
                      <p className={`text-2xl font-black italic uppercase tracking-tighter ${selectedProject.statusColor}`}>{selectedProject.decision}</p>
                    </div>
                  </motion.div>
                ) : (
                  <div className="flex flex-col items-start pt-20">
                    <div className="space-y-6 mb-12">
                      <p className="text-2xl font-black italic uppercase tracking-tighter text-white/40 leading-tight">
                        This section is restricted. <br />
                        Join the Disciplined to continue.
                      </p>
                      <p className="text-[10px] font-mono tracking-[0.4em] text-white/10 uppercase">
                        Not everything we build is released. <br />
                        Access is earned.
                      </p>
                    </div>
                    
                    <form onSubmit={handleVerify} className="w-full space-y-8">
                      <input 
                        type="email" 
                        required
                        value={emailInput}
                        onChange={(e) => setEmailInput(e.target.value)}
                        placeholder="IDENTIFICATION@EMAIL.COM"
                        className="w-full bg-transparent border-b border-white/10 py-4 font-mono text-[10px] outline-none focus:border-brand-red transition-all uppercase placeholder:text-white/10"
                      />
                      <button className="text-[10px] font-bold tracking-[0.5em] uppercase border border-brand-red text-brand-red px-10 py-4 hover:bg-brand-red hover:text-white transition-all duration-500">
                        Request Access
                      </button>
                      {statusMsg && (
                        <p className="text-[9px] font-mono text-brand-red uppercase tracking-widest mt-4">
                          {statusMsg}
                        </p>
                      )}
                    </form>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}