import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2 } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { useNavigate } from 'react-router-dom';

export default function Cart() {
  const { cart, isCartOpen, toggleCart, removeFromCart } = useCartStore();
  const navigate = useNavigate();
  
  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  // Function to handle the transition to the Logistics mission
  const handleCheckout = () => {
    toggleCart(); // Close the drawer
    window.scrollTo(0, 0); // Reset scroll position for the checkout page
    navigate('/checkout'); // Push to checkout route
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop - High-end Blur */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleCart}
            className="fixed inset-0 bg-black/90 backdrop-blur-md z-[200]"
          />

          {/* Sidebar - Precision Slide */}
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-0 top-0 h-full w-full md:w-[480px] bg-[#050505] border-l border-white/5 z-[201] p-8 md:p-12 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-12">
              <div>
                <h2 className="text-3xl font-black uppercase tracking-tighter italic">Your Arsenal</h2>
                <p className="text-[10px] font-mono text-white/30 uppercase tracking-[0.3em] mt-1">Ready for Deployment ({cart.length})</p>
              </div>
              <button 
                onClick={toggleCart} 
                className="hover:rotate-90 hover:text-brand-red transition-all duration-300"
              >
                <X size={32} />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto space-y-8 pr-4 custom-scrollbar">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center opacity-20 italic">
                  <p className="tracking-widest uppercase text-xs">Arsenal Empty // No Gear Detected</p>
                </div>
              ) : (
                cart.map((item, index) => (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    // Unique key using ID and Size
                    key={`${item.id}-${item.selectedSize}-${index}`} 
                    className="flex gap-6 group"
                  >
                    <div className="w-24 h-24 bg-[#0A0A0A] border border-white/5 overflow-hidden">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" 
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-center">
                      <div className="flex justify-between items-start">
                        <h3 className="font-bold text-sm uppercase tracking-wider">{item.name}</h3>
                        <button 
                          // FIXED: Passing both ID and Size to identify the specific item
                          onClick={() => removeFromCart(item.id, item.selectedSize)} 
                          className="text-white/20 hover:text-brand-red transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <p className="text-brand-red font-black mt-1 text-lg">${item.price}</p>
                      <div className="flex items-center gap-2 mt-3">
                         <span className="text-[9px] font-mono px-2 py-1 bg-white/5 uppercase text-white/40">
                           Qty: {item.quantity}
                         </span>
                         {/* ADDED: Size indicator so the user knows which variation this is */}
                         <span className="text-[9px] font-mono px-2 py-1 bg-brand-red/10 uppercase text-brand-red">
                           Size: {item.selectedSize || 'N/A'}
                         </span>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer / Summary */}
            <div className="mt-auto pt-10 border-t border-white/5">
              <div className="space-y-2 mb-8">
                <div className="flex justify-between items-center text-white/40">
                  <span className="text-[10px] uppercase tracking-widest font-mono">Logistics Status:</span>
                  <span className="text-[10px] uppercase tracking-widest font-mono text-green-500">Ready</span>
                </div>
                <div className="flex justify-between items-end">
                  <span className="font-mono text-xs uppercase opacity-40">Total Arsenal Value</span>
                  <span className="text-4xl font-black text-brand-red italic">${total}</span>
                </div>
              </div>
              
              <button 
                onClick={handleCheckout}
                disabled={cart.length === 0}
                className="w-full bg-white text-black py-6 font-black uppercase tracking-[0.3em] text-xs hover:bg-brand-red hover:text-white transition-all duration-500 disabled:opacity-20 disabled:cursor-not-allowed group flex items-center justify-center gap-2"
              >
                Secure Checkout 
                <motion.span animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
                  →
                </motion.span>
              </button>
              <p className="text-[8px] text-center text-white/20 font-mono mt-4 uppercase tracking-[0.2em]">
                Encrypted Transaction Protocol v4.0
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}