import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useCartStore } from '../store/useCartStore';
import { useNavigate } from 'react-router-dom';
import { MessageCircle, ChevronLeft } from 'lucide-react';

// Location Data Structure
const locationData = {
  "Dhaka": {
    "Dhaka City": ["Uttara", "Gulshan", "Banani", "Mirpur", "Dhanmondi", "Mohammadpur"],
    "Faridpur": ["Faridpur Sadar", "Bhanga", "Boalmari", "Madhukhali"],
    "Gazipur": ["Gazipur Sadar", "Kaliakair", "Sreepur"]
  },
  "Chattogram": {
    "Chattogram City": ["Pahartali", "Halishahar", "Panchlaish", "Bakalia"],
    "Cox's Bazar": ["Cox's Bazar Sadar", "Chakaria", "Teknaf"]
  }
  // Add more Divisions/Cities as needed
};

export default function Checkout() {
  const { cart, clearCart } = useCartStore();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    division: '', // Region
    city: '',
    area: '',
    address: '',
    phone: '',
    transactionId: ''
  });

  // Dynamic lists based on selection
  const availableCities = formData.division ? Object.keys(locationData[formData.division]) : [];
  const availableAreas = (formData.division && formData.city) ? locationData[formData.division][formData.city] : [];

  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const deliveryFee = 100; 
  const grandTotal = total + deliveryFee;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    // Reset child fields when parent changes
    if (name === 'division') {
      setFormData({ ...formData, division: value, city: '', area: '' });
    } else if (name === 'city') {
      setFormData({ ...formData, city: value, area: '' });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleWhatsAppOrder = (e) => {
    e.preventDefault();
    const myNumber = "8801794078825"; 
    
    let message = `*--- NEW DEPLOYMENT ORDER ---*%0A`;
    message += `*CLIENT:* ${formData.firstName} ${formData.lastName}%0A`;
    message += `*CONTACT:* ${formData.phone}%0A`;
    message += `*LOCATION:* ${formData.area}, ${formData.city}, ${formData.division}%0A`;
    message += `*ADDRESS:* ${formData.address}%0A`;
    message += `*--- ARSENAL DETAILS ---*%0A`;
    
    cart.forEach(item => {
      message += `- ${item.name} [Size: ${item.selectedSize || 'N/A'}] x${item.quantity}%0A`;
    });

    message += `*--- FINANCIALS ---*%0A`;
    message += `*TOTAL PAYABLE:* $${grandTotal}%0A`;
    message += `*TRX_ID:* ${formData.transactionId}%0A`;
    message += `*--- END PROTOCOL ---*`;

    window.open(`https://wa.me/${myNumber}?text=${message}`, '_blank');
    clearCart();
    navigate('/success');
  };

  if (cart.length === 0) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-[#050505]">
        <h2 className="text-2xl font-black uppercase italic tracking-tighter mb-4 text-white">No Gear Detected</h2>
        <button onClick={() => navigate('/shop')} className="text-brand-red font-mono text-xs tracking-widest uppercase hover:underline">Return to Armory</button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] pt-32 pb-20 px-6 md:px-12 text-white">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-10">
          <div>
            <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-[10px] font-mono tracking-widest text-white/20 hover:text-white mb-6 uppercase">
                <ChevronLeft size={14} /> Back
            </button>
            <h2 className="text-5xl font-black italic uppercase tracking-tighter text-white">Logistics<span className="text-brand-red">.</span></h2>
          </div>

          <div className="bg-brand-red/5 border border-brand-red/20 p-6 space-y-3">
            <h4 className="text-brand-red font-bold text-[10px] uppercase tracking-widest font-mono">Secure Order Requirement</h4>
            <p className="text-white/60 text-[11px] leading-relaxed uppercase tracking-tight">
              To confirm your order, remit the delivery fee of <span className="text-white font-bold">${deliveryFee}</span> to: 
              <br/><span className="text-2xl font-black text-white italic tracking-widest">01794078825</span>
            </p>
          </div>

          <form onSubmit={handleWhatsAppOrder} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <input required name="firstName" placeholder="FIRST NAME" onChange={handleInputChange} type="text" className="input-field" />
              <input required name="lastName" placeholder="LAST NAME" onChange={handleInputChange} type="text" className="input-field" />
            </div>

            <div className="grid grid-cols-3 gap-4">
              {/* REGION / DIVISION */}
              <select required name="division" value={formData.division} onChange={handleInputChange} className="input-field bg-[#0A0A0A]">
                <option value="">REGION</option>
                {Object.keys(locationData).map(div => <option key={div} value={div}>{div.toUpperCase()}</option>)}
              </select>

              {/* CITY */}
              <select required name="city" value={formData.city} onChange={handleInputChange} disabled={!formData.division} className="input-field bg-[#0A0A0A] disabled:opacity-30">
                <option value="">CITY</option>
                {availableCities.map(city => <option key={city} value={city}>{city.toUpperCase()}</option>)}
              </select>

              {/* AREA */}
              <select required name="area" value={formData.area} onChange={handleInputChange} disabled={!formData.city} className="input-field bg-[#0A0A0A] disabled:opacity-30">
                <option value="">AREA</option>
                {availableAreas.map(area => <option key={area} value={area}>{area.toUpperCase()}</option>)}
              </select>
            </div>
            
            <input required name="address" placeholder="STREET / HOUSE / FLOOR" onChange={handleInputChange} type="text" className="w-full input-field" />

            <div className="grid grid-cols-2 gap-4">
              <input required name="phone" onChange={handleInputChange} type="tel" placeholder="PHONE (01XXX-XXXXXX)" className="input-field" />
              <input required name="transactionId" onChange={handleInputChange} type="text" placeholder="TRXID" className="input-field border-brand-red/30 text-brand-red" />
            </div>
            
            <button type="submit" className="w-full bg-white text-black py-6 font-black uppercase tracking-[0.4em] text-[11px] hover:bg-brand-red hover:text-white transition-all duration-500 flex items-center justify-center gap-3">
              Authorize via WhatsApp <MessageCircle size={18} />
            </button>
          </form>
        </motion.div>

        {/* SUMMARY SECTION */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-[#0A0A0A] border border-white/5 p-8 h-fit sticky top-32">
          <h3 className="text-xl font-black italic uppercase tracking-tighter mb-8 border-b border-white/10 pb-4">Arsenal Summary</h3>
          <div className="space-y-6 mb-10 max-h-[40vh] overflow-y-auto pr-2">
            {cart.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center group">
                <div className="flex gap-4">
                  <div className="w-14 h-16 bg-black border border-white/10 overflow-hidden">
                    <img src={item.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" alt={item.name} />
                  </div>
                  <div className="flex flex-col justify-center">
                    <p className="text-[11px] font-bold uppercase tracking-tighter">{item.name}</p>
                    <p className="text-[9px] text-white/40 font-mono uppercase">SIZE: {item.selectedSize} // QTY: {item.quantity}</p>
                  </div>
                </div>
                <span className="font-bold text-sm text-brand-red italic">${item.price * item.quantity}</span>
              </div>
            ))}
          </div>

          <div className="space-y-4 border-t border-white/10 pt-6">
            <div className="flex justify-between text-[10px] uppercase tracking-widest text-white/40 font-mono">
              <span>Subtotal</span>
              <span>${total}</span>
            </div>
            <div className="flex justify-between text-[10px] uppercase tracking-widest text-white/40 font-mono">
              <span>Delivery Fee</span>
              <span>${deliveryFee}</span>
            </div>
            <div className="flex justify-between text-2xl font-black uppercase tracking-tighter pt-4 border-t border-white/10">
              <span className="italic">Total</span>
              <span className="text-brand-red">${grandTotal}.00</span>
            </div>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        .input-field {
          width: 100%;
          background: #0A0A0A;
          border: 1px solid rgba(255,255,255,0.1);
          padding: 1rem;
          outline: none;
          font-family: monospace;
          font-size: 0.75rem;
          transition: all 0.3s;
        }
        .input-field:focus {
          border-color: white;
        }
      `}</style>
    </div>
  );
}