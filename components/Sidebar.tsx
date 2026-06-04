
import React from 'react';
import { NavLink } from 'react-router-dom';

interface SidebarProps {
  onLogout?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onLogout }) => {
  const menuItems = [
    { icon: 'fa-chart-pie', label: 'Dashboard', path: '/' },
    { icon: 'fa-microscope', label: 'New Scan', path: '/new-scan' },
    { icon: 'fa-user-plus', label: 'New Patient', path: '/new-patient' },
    { icon: 'fa-search', label: 'Search Patient', path: '/search' },
  ];

  return (
    <div className="w-64 h-screen bg-[#0F766E] flex flex-col fixed left-0 top-0 border-none shadow-2xl z-20">
      {/* Top Logo Region - Reverted to text/icon branding */}
      <div className="p-8 flex items-center space-x-3 text-white border-b border-white/10">
        <div className="w-10 h-10 bg-white/10 flex items-center justify-center rounded-none border border-white/20">
          <i className="fa-solid fa-staff-snake text-xl"></i>
        </div>
        <div>
          <h1 className="text-xl font-black tracking-tighter leading-none uppercase">MedScope</h1>
          <p className="text-[8px] font-bold tracking-[0.3em] uppercase opacity-60">Intelligence</p>
        </div>
      </div>

      {/* Menu Region */}
      <nav className="flex-1 mt-4 px-0 space-y-0">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `flex items-center space-x-4 px-6 py-5 transition-all ${
                isActive 
                  ? 'bg-[#0F172A] text-white font-black border-l-4 border-white' 
                  : 'text-white/80 hover:bg-white/5 hover:text-white'
              }`
            }
          >
            <i className={`fa-solid ${item.icon} w-5 text-center text-sm`}></i>
            <span className="text-[11px] font-black uppercase tracking-[0.2em]">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Bottom Profile/Logout Region */}
      <div className="p-0 border-t border-white/20">
        <div className="bg-[#0F766E] p-6 flex items-start flex-col space-y-2">
          <div className="flex items-center space-x-3 text-white">
            <div className="w-8 h-8 bg-white text-[#0F766E] flex items-center justify-center font-black text-[10px] rounded-none">
              DR
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-black uppercase tracking-widest truncate">Demo User</p>
              <p className="text-[10px] text-white/70 font-bold uppercase tracking-tighter">Radiologist</p>
            </div>
          </div>
        </div>
        <button 
          onClick={onLogout}
          className="w-full flex items-center justify-start space-x-4 px-6 py-5 text-white/90 hover:text-white hover:bg-white/10 transition-colors uppercase text-[11px] font-black tracking-[0.3em] border-t border-white/10"
        >
          <i className="fa-solid fa-right-from-bracket text-xs"></i>
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
