import React, { useState } from 'react';
import { useCartStore } from '../store/useCartStore';
import { ChevronLeft, MessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Logistics() {
  const { cart, clearCart } = useCartStore();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    division: '',
    city: '',
    address: '',
    phone: '',
    trxId: ''
  });

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const deliveryFee = 100;
  const total = subtotal + deliveryFee;

  const handleAuthorize = () => {
    // Check for essential data
    if (!formData.phone || !formData.trxId || !formData.city) {
      alert("CRITICAL: ALL FIELD DATA REQUIRED FOR DEPLOYMENT.");
      return;
    }

    // Construct the Tactical WhatsApp Message
    const orderItems = cart.map(item => `${item.quantity}x ${item.name} (${item.selectedSize})`).join(', ');
    const message = `*--- NEW DEPLOYMENT ORDER ---*%0A` +
                    `*Units:* ${orderItems}%0A` +
                    `*Total Value:* $${total}%0A` +
                    `*Ship To:* ${formData.address}, ${formData.city}, ${formData.division}%0A` +
                    `*Contact:* ${formData.phone}%0A` +
                    `*TrxID:* ${formData.trxId}%0A` +
                    `*--- END PROTOCOL ---*`;

    const whatsappNumber = "01794078825"; // Your number
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#050505] pt-32 pb-20 px-6 text-white selection:bg-brand-red">
      <div className="max-w-5xl mx-auto">
        <header className="mb-12">
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-[10px] font-mono tracking-widest text-white/20 hover:text-white mb-6 uppercase">
            <ChevronLeft size={14} /> Return to Arsenal
          </button>
          <h1 className="text-6xl font-black italic uppercase tracking-tighter">Logistics<span className="text-brand-red">.</span></h1>
          <p className="text-[9px] font-mono tracking-[0.4em] text-white/30 uppercase">Manual Deployment Protocol</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* LEFT: FORM */}
          <div className="lg:col-span-7 space-y-8">
            {/* TACTICAL INSTRUCTIONS */}
            <div className="border border-brand-red/30 bg-brand-red/5 p-6 border-l-4">
              <p className="text-brand-red font-mono text-[10px] tracking-widest uppercase mb-2 font-bold">
                Pre-Deployment Step: Secure Transaction
              </p>
              <p className="text-white/70 text-[11px] leading-relaxed uppercase">
                To confirm your order and initiate shipment, please remit the delivery fee of <span className="text-white font-bold">$100</span> via Bkash/Nagad to: 
                <span className="text-brand-red block text-2xl font-black mt-1 tracking-wider">01794078825</span>
                <span className="text-[9px] lowercase italic opacity-40 block mt-2">
                  *Your order will be verified by a logistics officer upon receiving your Transaction ID.
                </span>
              </p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input 
                  type="text" placeholder="FIRST NAME" 
                  onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                  className="bg-transparent border border-white/5 p-4 text-[10px] font-mono focus:border-white transition-all outline-none" 
                />
                <input 
                  type="text" placeholder="LAST NAME" 
                  onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                  className="bg-transparent border border-white/5 p-4 text-[10px] font-mono focus:border-white transition-all outline-none" 
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <select 
                  onChange={(e) => setFormData({...formData, division: e.target.value})}
                  className="bg-[#080808] border border-white/5 p-4 text-[10px] font-mono focus:border-white outline-none appearance-none"
                >
                  <option value="">SELECT DIVISION</option>
                  <option value="Dhaka">DHAKA</option>
                  <option value="Chattogram">CHATTOGRAM</option>
                  <option value="Rajshahi">RAJSHAHI</option>
                  <option value="Sylhet">SYLHET</option>
                  <option value="Khulna">KHULNA</option>
                </select>
                <input 
                  type="text" placeholder="CITY / AREA" 
                  onChange={(e) => setFormData({...formData, city: e.target.value})}
                  className="bg-transparent border border-white/5 p-4 text-[10px] font-mono focus:border-white outline-none" 
                />
              </div>

              <input 
                type="text" placeholder="FULL SHIPMENT ADDRESS" 
                onChange={(e) => setFormData({...formData, address: e.target.value})}
                className="w-full bg-transparent border border-white/5 p-4 text-[10px] font-mono focus:border-white outline-none" 
              />
              
              <div className="grid grid-cols-2 gap-4">
                <input 
                  type="text" placeholder="PHONE (01XXX-XXXXXX)" 
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="bg-transparent border border-white/5 p-4 text-[10px] font-mono focus:border-white outline-none" 
                />
                <input 
                  type="text" placeholder="TRXID (DELIVERY FEE)" 
                  onChange={(e) => setFormData({...formData, trxId: e.target.value})}
                  className="bg-transparent border border-brand-red/40 p-4 text-[10px] font-mono focus:border-brand-red outline-none placeholder:text-brand-red/30" 
                />
              </div>
            </div>

            <button 
              onClick={handleAuthorize}
              className="w-full bg-white text-black py-6 font-black uppercase tracking-[0.5em] text-[11px] hover:bg-brand-red hover:text-white transition-all duration-500 flex items-center justify-center gap-3"
            >
              Authorize via WhatsApp <MessageSquare size={16} />
            </button>
          </div>

          {/* RIGHT: SUMMARY */}
          <div className="lg:col-span-5">
            <div className="bg-[#080808] border border-white/5 p-8 sticky top-32">
              <h3 className="font-black italic uppercase tracking-tighter text-xl mb-8">Arsenal Summary</h3>
              <div className="space-y-6 mb-8 max-h-[40vh] overflow-y-auto pr-2">
                {cart.map((item, idx) => (
                  <div key={idx} className="flex gap-4 items-center">
                    <div className="w-12 h-16 bg-black border border-white/5">
                      <img src={item.image} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-[10px] font-bold uppercase">{item.name}</h4>
                      <p className="text-[9px] font-mono text-white/30 uppercase mt-1">Size: {item.selectedSize} // Qty: {item.quantity}</p>
                    </div>
                    <p className="text-[10px] font-mono">${item.price * item.quantity}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-3 border-t border-white/5 pt-6 text-[10px] font-mono uppercase tracking-widest">
                <div className="flex justify-between text-white/40">
                  <span>Subtotal</span>
                  <span>${subtotal}</span>
                </div>
                <div className="flex justify-between text-white/40">
                  <span>Delivery Fee</span>
                  <span>${deliveryFee}</span>
                </div>
                <div className="flex justify-between text-xl font-black italic text-brand-red pt-4 border-t border-white/5">
                  <span>Total</span>
                  <span>${total}.00</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}