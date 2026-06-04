
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Signup: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    license: '',
    password: ''
  });
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex bg-white font-['Inter']">
      <div className="w-full md:w-1/2 p-12 md:p-24 flex flex-col justify-center">
        <div className="mb-12 text-left animate-fadeIn">
          <div className="flex items-center space-x-3 text-[#0F766E] mb-4">
            <i className="fa-solid fa-staff-snake text-4xl"></i>
            <span className="text-3xl font-black tracking-tight uppercase">MedScope</span>
          </div>
          <div className="h-1 w-12 bg-[#0F766E] mb-4"></div>
          <p className="text-slate-400 font-black uppercase text-[10px] tracking-[0.4em] pl-1">Advanced Diagnostic Intelligence</p>
        </div>

        <div className="max-w-md w-full">
          <h1 className="text-4xl font-black text-slate-900 uppercase tracking-tight mb-2 text-left">Registration</h1>
          <p className="text-slate-500 font-medium border-l-4 border-[#0F766E] pl-3 uppercase text-[10px] tracking-widest mb-10 text-left">
            Clinical Practitioner Account Request
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Full Practitioner Name</label>
              <input
                required
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 rounded-none px-6 py-5 focus:border-[#0F766E] outline-none transition-all font-bold text-sm"
                placeholder="Dr. Arpit Sharma"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Institutional Email</label>
              <input
                required
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 rounded-none px-6 py-5 focus:border-[#0F766E] outline-none transition-all font-bold text-sm"
                placeholder="dr.sharma@hospital.org"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Medical License Number</label>
              <input
                required
                type="text"
                value={formData.license}
                onChange={(e) => setFormData({...formData, license: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 rounded-none px-6 py-5 focus:border-[#0F766E] outline-none transition-all font-bold text-sm uppercase"
                placeholder="LIC-XXXXX-XX"
              />
            </div>

            <div className="pt-4">
              <button
                type="submit"
                className="w-full py-6 bg-[#0F766E] text-white font-black text-xs uppercase tracking-[0.3em] shadow-lg hover:bg-[#0d645e] transition-all"
              >
                Submit Request
              </button>
            </div>
          </form>

          <div className="mt-12 pt-8 border-t border-slate-100 flex flex-col space-y-4">
            <p className="text-slate-400 font-bold text-[10px] uppercase tracking-widest">
              Already have an account? <Link to="/login" className="text-[#0F766E] hover:underline">Secure Login</Link>
            </p>
          </div>
        </div>
      </div>
      
      {/* Visual Branding Side */}
      <div className="hidden md:block w-1/2 bg-[#0F766E] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/5 select-none pointer-events-none">
           <i className="fa-solid fa-heart-pulse text-[30vw]"></i>
        </div>
      </div>
    </div>
  );
};

export default Signup;
