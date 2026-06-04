
import React, { useState } from 'react';
import { Patient } from '../types';

interface NewPatientProps {
  onAddPatient: (patient: Patient) => void;
}

const NewPatient: React.FC<NewPatientProps> = ({ onAddPatient }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    age: '',
    gender: 'Male',
    emailAddress: '',
    phoneNumber: ''
  });
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newPatient: Patient = {
      id: `PAT-${Math.floor(1000 + Math.random() * 9000)}`,
      name: formData.fullName,
      age: parseInt(formData.age),
      gender: formData.gender as 'Male' | 'Female' | 'Other',
      email: formData.emailAddress,
      phone: formData.phoneNumber
    };

    onAddPatient(newPatient);
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 3000);
    setFormData({
      fullName: '',
      age: '',
      gender: 'Male',
      emailAddress: '',
      phoneNumber: ''
    });
  };

  return (
    <div className="p-10 text-left">
      <header className="mb-10">
        <h1 className="text-4xl font-black text-slate-900 uppercase tracking-tight">Patient Registration</h1>
        <p className="text-slate-500 mt-2 font-medium border-l-4 border-[#0F766E] pl-3 uppercase text-xs tracking-widest">Official registration of medical records into the clinical database.</p>
      </header>

      <form onSubmit={handleSubmit} className="bg-transparent space-y-8 max-w-4xl text-left">
        {isSuccess && (
          <div className="bg-[#0F766E]/10 text-[#0F766E] p-5 border-l-4 border-[#0F766E] flex items-center space-x-4 mb-8 animate-fadeIn">
            <i className="fa-solid fa-circle-check text-xl"></i>
            <span className="font-black uppercase text-xs tracking-widest">Record submitted successfully.</span>
          </div>
        )}

        <div className="space-y-3">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Patient Full Name</label>
          <input
            required
            type="text"
            value={formData.fullName}
            onChange={(e) => setFormData({...formData, fullName: e.target.value})}
            className="w-full bg-slate-50 border border-slate-200 rounded-none px-6 py-5 focus:border-[#0F766E] outline-none transition-all font-bold text-sm uppercase"
            placeholder="Legal full name as per ID"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Chronological Age</label>
            <input
              required
              type="number"
              value={formData.age}
              onChange={(e) => setFormData({...formData, age: e.target.value})}
              className="w-full bg-slate-50 border border-slate-200 rounded-none px-6 py-5 focus:border-[#0F766E] outline-none transition-all font-bold text-sm"
              placeholder="0"
            />
          </div>
          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Biological Gender</label>
            <div className="flex border border-slate-200 p-1 bg-slate-50">
              {['Male', 'Female', 'Other'].map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setFormData({...formData, gender: g})}
                  className={`flex-1 py-4 text-[10px] font-black uppercase tracking-[0.2em] transition-all ${
                    formData.gender === g 
                      ? 'bg-[#0F766E] text-white' 
                      : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Primary Email Address</label>
            <input
              required
              type="email"
              value={formData.emailAddress}
              onChange={(e) => setFormData({...formData, emailAddress: e.target.value})}
              className="w-full bg-slate-50 border border-slate-200 rounded-none px-6 py-5 focus:border-[#0F766E] outline-none transition-all font-bold text-sm"
              placeholder="email@example.com"
            />
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Contact Phone Number</label>
            <input
              required
              type="tel"
              value={formData.phoneNumber}
              onChange={(e) => setFormData({...formData, phoneNumber: e.target.value})}
              className="w-full bg-slate-50 border border-slate-200 rounded-none px-6 py-5 focus:border-[#0F766E] outline-none transition-all font-bold text-sm"
              placeholder="+0 000 000 0000"
            />
          </div>
        </div>

        <div className="pt-8">
          <button 
            type="submit"
            className="w-full py-6 bg-[#0F766E] text-white font-black text-xs uppercase tracking-[0.3em] hover:bg-[#0d645e] transition-all"
          >
            Authenticate & Complete Registration
          </button>
        </div>
      </form>
    </div>
  );
};

export default NewPatient;
