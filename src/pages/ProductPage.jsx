import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '../store/useCartStore';
import { products } from '../data/products'; 
import { ChevronLeft, Plus, Minus, ShieldCheck, Zap, Crosshair } from 'lucide-react';

// --- ZOOM COMPONENT (COLOR PRESERVED) ---
const ZoomImage = ({ src, alt }) => {
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });
  const [showZoom, setShowZoom] = useState(false);
  const containerRef = useRef(null);

  const handleMouseMove = (e) => {
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const x = ((e.pageX - left - window.scrollX) / width) * 100;
    const y = ((e.pageY - top - window.scrollY) / height) * 100;
    setZoomPos({ x, y });
  };

  return (
    <div 
      ref={containerRef}
      onMouseEnter={() => setShowZoom(true)}
      onMouseLeave={() => setShowZoom(false)}
      onMouseMove={handleMouseMove}
      className="relative w-full h-full overflow-hidden cursor-crosshair bg-[#080808]"
    >
      <img 
        src={src} 
        alt={alt} 
        className={`w-full h-full object-cover transition-opacity duration-700 ${showZoom ? 'opacity-0' : 'opacity-100'}`} 
      />
      {showZoom && (
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `url(${src})`,
            backgroundPosition: `${zoomPos.x}% ${zoomPos.y}%`,
            backgroundSize: '250%',
          }}
        />
      )}
    </div>
  );
};

export default function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCartStore();

  const product = products.find((p) => p.id.toString() === id);

  const [activeImg, setActiveImg] = useState(0);
  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);

  // Reset image view when switching products via related section
  useEffect(() => {
    setActiveImg(0);
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) return <div className="min-h-screen bg-black flex items-center justify-center text-white font-mono uppercase">Unit_Not_Found</div>;

  const displayImages = product.images && product.images.length > 0 
    ? product.images 
    : [product.image]; 

  // Logic for Related Intel (Same category, excluding current product)
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart({
      ...product,
      image: displayImages[activeImg],
      selectedSize,
      quantity
    });
  };

  return (
    <div className="min-h-screen bg-[#050505] pt-32 pb-20 px-6 md:px-12 text-white selection:bg-brand-red">
      <div className="max-w-6xl mx-auto">
        
        <button 
          onClick={() => navigate('/shop')}
          className="flex items-center gap-2 text-[10px] font-mono tracking-widest text-white/20 hover:text-white mb-12 transition-colors uppercase"
        >
          <ChevronLeft size={14} /> Back to Collection
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* LEFT: IMAGE SYSTEM */}
          <div className="flex flex-col gap-6">
            <div className="aspect-square bg-[#080808] border border-white/5 overflow-hidden relative">
              <ZoomImage src={displayImages[activeImg]} alt={product.name} />
            </div>
            
            {displayImages.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {displayImages.map((img, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setActiveImg(idx)}
                    className={`aspect-square border transition-all duration-500 overflow-hidden ${
                      activeImg === idx ? 'border-brand-red opacity-100' : 'border-white/5 opacity-40 hover:opacity-100'
                    }`}
                  >
                    <img src={img} className="w-full h-full object-cover" alt={`View ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT: DETAILS */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-2">
                <span className="text-brand-red font-mono text-[9px] tracking-[0.4em] uppercase">
                {product.category} // Spec_0{product.id}
                </span>
                {product.stock < 5 && (
                    <span className="text-[8px] font-bold text-brand-red animate-pulse uppercase tracking-widest">
                        Low_Inventory
                    </span>
                )}
            </div>

            <h1 className="text-5xl font-black italic uppercase tracking-tighter mb-4 leading-tight">
              {product.name}
            </h1>
            <p className="text-2xl font-bold text-white/30 italic mb-8">${product.price}</p>
            
            <p className="text-white/50 text-[11px] leading-loose tracking-wide mb-12 max-w-sm uppercase">
              {product.description || "Reinforced technical garment. Designed for high-velocity deployment and extreme durability."}
            </p>

            <div className="space-y-12">
              {/* SIZE SELECTION */}
              <div>
                <h4 className="text-[9px] font-mono tracking-widest text-white/20 uppercase mb-4 italic">Size_Spec</h4>
                <div className="flex gap-2">
                  {['S', 'M', 'L', 'XL'].map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-10 h-10 flex items-center justify-center font-mono text-[10px] border transition-all ${
                        selectedSize === size ? 'bg-white text-black border-white' : 'border-white/5 text-white/20 hover:border-white/60'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* QUANTITY */}
              <div>
                <h4 className="text-[9px] font-mono tracking-widest text-white/20 uppercase mb-4 italic">Quantity</h4>
                <div className="flex items-center border border-white/5 w-fit">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-2 hover:text-brand-red text-white/20 transition-colors"><Minus size={12} /></button>
                  <span className="w-10 text-center font-mono text-xs">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-2 hover:text-brand-red text-white/20 transition-colors"><Plus size={12} /></button>
                </div>
              </div>
            </div>

            {/* TECHNICAL GRID */}
            <div className="grid grid-cols-3 gap-px bg-white/5 border border-white/5 mt-16">
              <div className="bg-[#050505] p-6 text-center">
                <Zap size={14} className="text-brand-red mx-auto mb-2 opacity-50" />
                <p className="text-[7px] font-mono text-white/20 uppercase tracking-widest mb-1">Response</p>
                <p className="text-[9px] font-bold uppercase tracking-widest">{product.specs?.response || 'Active'}</p>
              </div>
              <div className="bg-[#050505] p-6 text-center">
                <ShieldCheck size={14} className="text-brand-red mx-auto mb-2 opacity-50" />
                <p className="text-[7px] font-mono text-white/20 uppercase tracking-widest mb-1">Grade</p>
                <p className="text-[9px] font-bold uppercase tracking-widest">{product.specs?.durability || 'Elite'}</p>
              </div>
              <div className="bg-[#050505] p-6 text-center">
                <Crosshair size={14} className="text-brand-red mx-auto mb-2 opacity-50" />
                <p className="text-[7px] font-mono text-white/20 uppercase tracking-widest mb-1">Fit</p>
                <p className="text-[9px] font-bold uppercase tracking-widest">{product.specs?.weight || 'Precision'}</p>
              </div>
            </div>

            <button 
              onClick={handleAddToCart}
              className="mt-12 w-full bg-brand-red text-white py-5 font-black uppercase tracking-[0.4em] text-[10px] hover:bg-white hover:text-black transition-all duration-500"
            >
              Add to Arsenal
            </button>
          </div>
        </div>

        {/* RELATED INTEL SECTION */}
        {relatedProducts.length > 0 && (
          <div className="mt-40 border-t border-white/5 pt-20">
            <div className="flex flex-col mb-12">
              <span className="text-brand-red font-mono text-[9px] tracking-[0.4em] uppercase opacity-60">System_Recommendation</span>
              <h3 className="text-3xl font-black uppercase tracking-tighter mt-1 italic">Related Intel</h3>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map((item) => (
                <Link 
                  key={item.id} 
                  to={`/product/${item.id}`}
                  className="group flex flex-col"
                >
                  <div className="aspect-[3/4] bg-[#0A0A0A] border border-white/5 overflow-hidden mb-4">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                    />
                  </div>
                  <div className="flex justify-between items-start">
                    <h4 className="text-[10px] font-bold uppercase tracking-tight group-hover:text-brand-red transition-colors">{item.name}</h4>
                    <span className="text-[10px] font-black italic text-white/30">${item.price}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}