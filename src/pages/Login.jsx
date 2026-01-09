import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = login(email);
    if (result.success) {
      navigate('/the-lab'); // Redirect to Lab after login
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <div className="mb-12">
          <h1 className="text-3xl font-black italic uppercase tracking-tighter mb-2">Identify</h1>
          <p className="text-[10px] font-mono tracking-[0.3em] text-white/20 uppercase">Enter your credentials to access restricted layers.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <input 
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="USER@VYRA_ARCHIVE.COM"
            className="w-full bg-transparent border-b border-white/10 py-4 font-mono text-xs outline-none focus:border-brand-red transition-all uppercase placeholder:text-white/5"
            required
          />
          <button className="w-full border border-white text-white py-4 font-black uppercase tracking-widest text-[10px] hover:bg-brand-red hover:border-brand-red transition-all">
            Verify_Identity
          </button>
          {error && <p className="text-[9px] font-mono text-brand-red uppercase tracking-widest text-center">{error}</p>}
        </form>
      </div>
    </div>
  );
}