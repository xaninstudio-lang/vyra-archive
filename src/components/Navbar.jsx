import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Menu, X, User, Lock } from 'lucide-react'; // Added Lock icon
import { useCartStore } from '../store/useCartStore';
import { useAuth } from '../context/AuthContext'; // Import the Auth hook
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const { toggleCart, cart } = useCartStore();
  const { user, logout } = useAuth(); // Get user state and logout function
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleHomeTrigger = (e) => {
    e.preventDefault();
    if (window.location.pathname !== '/') {
      navigate('/');
      setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navLinks = [
    { name: 'Shop', path: '/shop' },
    { name: 'The Lab', path: '/the-lab' },
    { name: 'Journal', path: '/journal' },
    { name: 'About', path: '/about' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-[100] px-6 py-6 md:px-12 flex justify-between items-center transition-all duration-500 ${
        isScrolled ? 'bg-black/60 backdrop-blur-md border-b border-white/5 py-4' : 'bg-transparent'
      }`}>
        
        {/* XK LOGO TRIGGER */}
        <button onClick={handleHomeTrigger} className="flex items-center group outline-none">
          <img src="/logo.png" alt="XK" className="h-6 w-auto object-contain grayscale brightness-200 group-hover:grayscale-0 transition-all duration-500" />
          <span className="ml-3 text-xl font-black tracking-tighter text-white opacity-80 group-hover:opacity-100 transition-opacity uppercase">XK</span>
        </button>

        {/* DESKTOP NAV */}
        <div className="hidden md:flex gap-10">
          {navLinks.map((link) => (
            <Link key={link.name} to={link.path} className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 hover:text-white hover:translate-y-[-1px] transition-all duration-300">
              {link.name}
            </Link>
          ))}
        </div>

        {/* ACTIONS */}
        <div className="flex items-center gap-6">
          {/* AUTH STATUS BUTTON */}
          {user ? (
            <button 
              onClick={logout} 
              className="flex items-center gap-2 text-brand-red group p-1"
              title="Logout Credentials"
            >
              <User size={18} strokeWidth={1.5} className="group-hover:scale-110 transition-transform" />
              <span className="hidden md:block text-[8px] font-mono tracking-widest uppercase">ID_ACTIVE</span>
            </button>
          ) : (
            <Link to="/login" className="text-white/40 hover:text-white transition-colors p-1">
              <Lock size={16} strokeWidth={1.5} />
            </Link>
          )}

          <button onClick={toggleCart} className="relative group p-1">
            <ShoppingBag size={18} strokeWidth={1.5} className="text-white/40 group-hover:text-white transition-colors" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#FF0000] text-white text-[8px] font-black rounded-full flex items-center justify-center animate-pulse">
                {cartCount}
              </span>
            )}
          </button>
          
          <button className="md:hidden p-1 text-white/60 hover:text-white" onClick={() => setIsMobileMenuOpen(true)}>
            <Menu size={20} />
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[150] bg-[#050505] flex flex-col p-8">
            <div className="flex justify-end">
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-4 text-white/40 hover:text-white"><X size={24} /></button>
            </div>
            <div className="flex flex-col gap-6 mt-12">
              {navLinks.map((link) => (
                <Link key={link.name} to={link.path} onClick={() => setIsMobileMenuOpen(false)} className="text-4xl font-black italic uppercase tracking-tighter text-white/20 hover:text-white transition-all">
                  {link.name}
                </Link>
              ))}
              <div className="mt-8 pt-8 border-t border-white/5 space-y-4">
                {user && (
                   <button onClick={() => { logout(); setIsMobileMenuOpen(false); }} className="block text-[10px] text-brand-red uppercase tracking-[0.2em]">Logout Identity</button>
                )}
                <Link to="/faq" className="block text-[10px] text-white/20 uppercase tracking-[0.2em]">Size Guide</Link>
                <Link to="/contact" className="block text-[10px] text-white/20 uppercase tracking-[0.2em]">Contact</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}