
import React, { useState } from 'react';
import { Patient } from '../types';

interface SearchPatientProps {
  patients: Patient[];
}

const SearchPatient: React.FC<SearchPatientProps> = ({ patients }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-10 text-left">
      <header className="mb-10">
        <h1 className="text-4xl font-black text-slate-900 uppercase tracking-tight">Search Patient</h1>
        <p className="text-slate-500 mt-2 font-medium border-l-4 border-[#0F766E] pl-3 uppercase text-xs tracking-widest">Find patient records by ID or Name.</p>
      </header>

      <div className="relative mb-16 max-w-4xl">
        <div className="absolute left-6 top-1/2 -translate-y-1/2 text-[#0F766E]">
          <i className="fa-solid fa-magnifying-glass"></i>
        </div>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="ENTER PATIENT ID OR LEGAL NAME..."
          className="w-full bg-slate-50 border-b-2 border-slate-200 rounded-none py-6 pl-16 pr-8 focus:border-[#0F766E] outline-none transition-all font-bold uppercase text-xs tracking-widest"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl">
        {filteredPatients.length > 0 ? (
          filteredPatients.map((patient) => (
            <div key={patient.id} className="bg-transparent pb-8 border-b border-slate-100 hover:bg-slate-50 transition-all flex items-start space-x-8 px-4 animate-fadeIn">
              <div className="w-16 h-16 bg-slate-100 flex items-center justify-center text-slate-300 text-2xl shrink-0">
                <i className="fa-solid fa-address-card"></i>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-black text-slate-800 uppercase tracking-widest truncate">{patient.name}</h3>
                    <p className="text-[#0F766E] font-black text-[10px] uppercase tracking-[0.2em]">{patient.id}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-y-4 mt-6 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                  <div className="flex items-center space-x-3">
                    <i className="fa-solid fa-user-clock text-[#0F766E]"></i>
                    <span>{patient.age} Y/O</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <i className="fa-solid fa-dna text-[#0F766E]"></i>
                    <span>{patient.gender}</span>
                  </div>
                  <div className="flex items-center space-x-3 col-span-2 truncate">
                    <i className="fa-solid fa-envelope-open-text text-[#0F766E]"></i>
                    <span className="lowercase font-medium">{patient.email}</span>
                  </div>
                </div>
                <div className="mt-8 flex space-x-4">
                  <button className="flex-1 py-4 text-[10px] font-black uppercase tracking-widest text-[#0F766E] bg-[#0F766E]/5 hover:bg-[#0F766E]/10 transition-all">
                    Full Records
                  </button>
                  <button className="flex-1 py-4 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-slate-700 transition-all">
                    Initiate Scan
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-32 text-left">
            <i className="fa-solid fa-user-xmark text-4xl text-slate-100 mb-6"></i>
            <p className="text-slate-300 font-black uppercase tracking-[0.3em] text-xs">No clinical records found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPatient;
