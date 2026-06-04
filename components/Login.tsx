
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Login: React.FC<{ onLogin: () => void }> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
    navigate('/');
  };

  return (
    <div className="min-h-screen flex bg-white font-['Inter']">
      <div className="w-full md:w-1/2 p-12 md:p-24 flex flex-col justify-center">
        <div className="mb-12 text-left animate-fadeIn">
          <div className="flex items-center space-x-3 text-[#0F766E] mb-4">
            <i className="fa-solid fa-staff-snake text-4xl"></i>
            <span className="text-3xl font-black tracking-tight uppercase">MedScope</span>
          </div>
          <div className="h-1.5 w-16 bg-[#0F766E] mb-6"></div>
          <p className="text-slate-400 font-black uppercase text-[11px] tracking-[0.5em] pl-1">Clinical Intelligence Platform</p>
        </div>

        <div className="max-w-md w-full">
          <h1 className="text-4xl font-black text-slate-900 uppercase tracking-tight mb-2 text-left">Authentication</h1>
          <p className="text-slate-500 font-medium border-l-4 border-[#0F766E] pl-3 uppercase text-[10px] tracking-widest mb-10 text-left">
            Authorized Personnel Access Only
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Medical ID / Email</label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-none px-6 py-5 focus:border-[#0F766E] outline-none transition-all font-bold text-sm"
                placeholder="dr.user@medscope.com"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Security Cipher / Password</label>
              <input
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-none px-6 py-5 focus:border-[#0F766E] outline-none transition-all font-bold text-sm"
                placeholder="••••••••"
              />
            </div>

            <div className="pt-4">
              <button
                type="submit"
                className="w-full py-6 bg-[#0F766E] text-white font-black text-xs uppercase tracking-[0.3em] shadow-lg hover:bg-[#0d645e] transition-all"
              >
                Access Dashboard
              </button>
            </div>
          </form>

          <div className="mt-12 pt-8 border-t border-slate-100 flex flex-col space-y-4">
            <p className="text-slate-400 font-bold text-[10px] uppercase tracking-widest">
              New to the platform? <Link to="/signup" className="text-[#0F766E] hover:underline">Request Credentials</Link>
            </p>
          </div>
        </div>
      </div>
      
      {/* Visual Branding Side */}
      <div className="hidden md:block w-1/2 bg-[#0F766E] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
        </div>
        <div className="absolute bottom-12 left-12 text-white/20 select-none">
          <i className="fa-solid fa-staff-snake text-[20vw]"></i>
        </div>
      </div>
    </div>
  );
};

export default Login;
