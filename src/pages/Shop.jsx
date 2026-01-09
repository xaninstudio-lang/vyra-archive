import React, { useState } from 'react';
import { products } from '../data/products';
import { useCartStore } from '../store/useCartStore';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp, ChevronDown, X, Zap, Shield, Maximize2 } from 'lucide-react';

export default function Shop() {
  const addToCart = useCartStore((state) => state.addToCart);
  
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortOrder, setSortOrder] = useState(null);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  let processedProducts = activeCategory === 'All' 
    ? [...products] 
    : products.filter(p => p.category === activeCategory);

  if (sortOrder === 'asc') {
    processedProducts.sort((a, b) => a.price - b.price);
  } else if (sortOrder === 'desc') {
    processedProducts.sort((a, b) => b.price - a.price);
  }

  const categories = ['All', 'Upper', 'Lower', 'Footwear'];

  const handleQuickAdd = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  const openQuickView = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    setQuickViewProduct(product);
  };

  return (
    <div className="pt-32 pb-20 px-6 md:px-12 bg-[#050505] min-h-screen relative">
      
      {/* QUICK VIEW MODAL */}
      <AnimatePresence>
        {quickViewProduct && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setQuickViewProduct(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-5xl bg-[#0A0A0A] border border-white/10 grid grid-cols-1 md:grid-cols-2 overflow-hidden shadow-[0_0_100px_rgba(0,0,0,1)]"
            >
              <button 
                onClick={() => setQuickViewProduct(null)}
                className="absolute top-6 right-6 z-50 text-white/40 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>

              {/* LEFT: IMAGE */}
              <div className="aspect-square bg-black border-r border-white/5">
                <img 
                  src={quickViewProduct.image} 
                  className="w-full h-full object-cover grayscale" 
                  alt={quickViewProduct.name} 
                />
              </div>

              {/* RIGHT: QUICK INFO */}
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <span className="text-brand-red font-mono text-[9px] tracking-[0.4em] uppercase mb-2">Technical_Preview</span>
                <h2 className="text-4xl font-black italic uppercase tracking-tighter mb-4 text-white">
                  {quickViewProduct.name}
                </h2>
                <p className="text-xl font-bold text-white/30 italic mb-6">${quickViewProduct.price}</p>
                <p className="text-white/50 text-xs leading-relaxed mb-10 font-medium">
                  {quickViewProduct.description || "Experimental gear designed for high-velocity environments."}
                </p>

                <div className="flex gap-4 mb-10">
                  <div className="space-y-1">
                    <p className="text-[8px] font-mono text-white/20 uppercase tracking-widest">Latency</p>
                    <p className="text-[10px] font-bold uppercase text-white">Zero</p>
                  </div>
                  <div className="w-px h-8 bg-white/10" />
                  <div className="space-y-1">
                    <p className="text-[8px] font-mono text-white/20 uppercase tracking-widest">Grade</p>
                    <p className="text-[10px] font-bold uppercase text-white">Elite</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button 
                    onClick={() => { addToCart(quickViewProduct); setQuickViewProduct(null); }}
                    className="flex-1 bg-white text-black py-4 font-black uppercase tracking-[0.2em] text-[10px] hover:bg-brand-red hover:text-white transition-all duration-300"
                  >
                    Add to Arsenal
                  </button>
                  <Link 
                    to={`/product/${quickViewProduct.id}`}
                    className="flex-1 border border-white/10 text-white py-4 font-black uppercase tracking-[0.2em] text-[10px] text-center hover:bg-white/5 transition-all"
                  >
                    View Full Intel
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-10 gap-6 border-b border-white/5 pb-8 text-white">
        <div>
          <span className="text-brand-red font-mono text-[9px] tracking-[0.4em] uppercase opacity-60">Inventory_Log</span>
          <h2 className="text-4xl font-black uppercase tracking-tighter mt-1 italic">The Collection</h2>
        </div>

        <div className="flex flex-wrap items-center gap-8">
          <div className="flex gap-5 border-r border-white/10 pr-8">
            {categories.map((cat) => (
              <button 
                key={cat} 
                onClick={() => setActiveCategory(cat)}
                className={`text-[9px] font-bold uppercase tracking-widest transition-all duration-300 ${
                  activeCategory === cat ? 'text-brand-red' : 'text-white/40 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[8px] font-mono text-white/20 uppercase tracking-widest">Sort Price:</span>
            <button onClick={() => setSortOrder('asc')} className={`p-2 border transition-all ${sortOrder === 'asc' ? 'border-brand-red text-brand-red' : 'border-white/5 text-white/40 hover:text-white'}`}>
              <ChevronUp size={14} />
            </button>
            <button onClick={() => setSortOrder('desc')} className={`p-2 border transition-all ${sortOrder === 'desc' ? 'border-brand-red text-brand-red' : 'border-white/5 text-white/40 hover:text-white'}`}>
              <ChevronDown size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10">
        <AnimatePresence mode='popLayout'>
          {processedProducts.map((product) => (
            <motion.div 
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              key={product.id} 
              className="group relative"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#0A0A0A] mb-4 border border-white/5">
                <Link to={`/product/${product.id}`} className="block w-full h-full">
                  <img src={product.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" alt={product.name} />
                </Link>
                
                {/* ACTIONS OVERLAY */}
                <div className="absolute bottom-0 left-0 w-full flex flex-col translate-y-full group-hover:translate-y-0 transition-all duration-300 z-30">
                  <button 
                    onClick={(e) => openQuickView(e, product)}
                    className="w-full bg-black/80 backdrop-blur-md text-white py-3 font-black uppercase tracking-[0.1em] text-[10px] hover:bg-white hover:text-black transition-all border-t border-white/10 flex items-center justify-center gap-2"
                  >
                    <Maximize2 size={12} /> Quick Intel
                  </button>
                  <button 
                    onClick={(e) => handleQuickAdd(e, product)}
                    className="w-full bg-white text-black py-3 font-black uppercase tracking-[0.1em] text-[10px] hover:bg-brand-red hover:text-white transition-all"
                  >
                    + Add to Arsenal
                  </button>
                </div>
              </div>

              <Link to={`/product/${product.id}`} className="block px-1">
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-xs uppercase tracking-tight group-hover:text-brand-red transition-colors text-white">{product.name}</h3>
                    <span className="font-black text-xs text-white italic">${product.price}</span>
                  </div>
                  <p className="text-white/30 text-[9px] font-medium uppercase tracking-widest">{product.category} // V.01</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}