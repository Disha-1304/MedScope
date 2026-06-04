
import React from 'react';
import { Patient, ScanResult } from '../types';

interface DashboardProps {
  patients: Patient[];
  scans: ScanResult[];
}

const Dashboard: React.FC<DashboardProps> = ({ patients, scans }) => {
  const today = new Date().toLocaleDateString();
  const analyzedToday = scans.filter(s => s.date === today).length;
  const riskAlerts = scans.filter(s => s.riskScore > 70).length;
  
  const lowRiskScans = scans.filter(s => s.riskScore < 40).length;
  const coverage = scans.length > 0 ? Math.round((lowRiskScans / scans.length) * 100) : 0;

  const stats = [
    { label: 'Total Patients', value: patients.length.toString() },
    { label: 'Analyzed Today', value: analyzedToday.toString() },
    { label: 'Risk Alerts', value: riskAlerts.toString(), alert: riskAlerts > 0 },
    { label: 'Low Risk Coverage', value: `${coverage}%` },
  ];

  return (
    <div className="p-10 text-left">
      <header className="mb-12">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight leading-tight">
          Welcome back! Here's what is happening today in your clinical environment.
        </h1>
        <div className="h-1 w-24 bg-[#0F766E] mt-4"></div>
      </header>

      <div className="mb-10 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 divide-x divide-slate-100 bg-transparent">
          {stats.map((stat, i) => (
            <div key={i} className="p-8 transition-all hover:bg-slate-50">
              <h3 className="text-slate-900 text-[11px] font-black uppercase tracking-[0.2em] leading-tight">
                {stat.label}
              </h3>
              <p className={`text-4xl font-black mt-4 ${stat.alert ? 'text-red-500' : 'text-[#0F766E]'}`}>
                {stat.value}
              </p>
            </div>
          ))}
        </div>
        <div className="h-1.5 w-full bg-[#0F766E] absolute -bottom-0 left-0"></div>
      </div>

      <div className="bg-transparent overflow-hidden text-left mt-16">
        <div className="pb-6 border-b border-slate-100 flex justify-between items-center">
          <h2 className="text-lg font-bold text-slate-800 uppercase tracking-widest">Recent Analysis</h2>
          <button className="text-[#0F766E] text-xs font-bold uppercase tracking-widest hover:underline">View All Records</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-transparent border-b border-slate-100 text-slate-500 text-[10px] uppercase font-bold tracking-widest">
                <th className="px-6 py-5 pl-0">Patient ID</th>
                <th className="px-6 py-5">Name</th>
                <th className="px-6 py-5">Scan Type</th>
                <th className="px-6 py-5">Date</th>
                <th className="px-6 py-5">Risk Level</th>
                <th className="px-6 py-5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {scans.length > 0 ? (
                scans.map((scan) => (
                  <tr key={scan.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 pl-0 text-xs font-bold text-[#0F766E]">{scan.patientId}</td>
                    <td className="px-6 py-4 text-sm text-slate-800 font-bold uppercase">{scan.patientName}</td>
                    <td className="px-6 py-4">
                      <span className="text-xs font-medium text-slate-600">
                        {scan.type} / {scan.subType}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-500">{scan.date}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="h-1 w-20 bg-slate-100 overflow-hidden">
                          <div 
                            className={`h-full ${
                              scan.riskScore < 40 ? 'bg-[#0F766E]' : scan.riskScore < 70 ? 'bg-orange-500' : 'bg-red-500'
                            }`} 
                            style={{ width: `${scan.riskScore}%` }}
                          ></div>
                        </div>
                        <span className={`text-[10px] font-black uppercase tracking-tighter ${
                          scan.riskScore < 40 ? 'text-[#0F766E]' : scan.riskScore < 70 ? 'text-orange-600' : 'text-red-600'
                        }`}>
                          {scan.riskScore}% {scan.riskScore < 40 ? 'Low' : scan.riskScore < 70 ? 'Med' : 'High'}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 text-[10px] font-black uppercase tracking-widest ${
                        scan.status === 'Flagged' ? 'text-red-600 border border-red-200 bg-red-50' : 'text-[#0F766E] border border-[#0F766E]/30 bg-[#0F766E]/5'
                      }`}>
                        {scan.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-12 pl-0 text-left">
                    <p className="text-slate-300 font-black uppercase tracking-[0.3em] text-[10px]">No recent clinical analysis data available</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
