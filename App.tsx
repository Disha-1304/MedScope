
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import NewScan from './components/NewScan';
import NewPatient from './components/NewPatient';
import SearchPatient from './components/SearchPatient';
import Login from './components/Login';
import Signup from './components/Signup';
import { Patient, ScanResult } from './types';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [scans, setScans] = useState<ScanResult[]>([]);

  const handleLogin = () => setIsAuthenticated(true);
  const handleLogout = () => setIsAuthenticated(false);

  const addPatient = (patient: Patient) => {
    setPatients(prev => [patient, ...prev]);
  };

  const addScan = (scan: ScanResult) => {
    setScans(prev => [scan, ...prev]);
  };

  if (!isAuthenticated) {
    return (
      <Router>
        <Routes>
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    );
  }

  return (
    <Router>
      <div className="flex min-h-screen bg-white font-['Inter']">
        <Sidebar onLogout={handleLogout} />
        <main className="flex-1 ml-64 min-h-screen relative overflow-x-hidden p-0">
          {/* Subtle Background Blur Decoration */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#0F766E]/5 blur-[120px] -z-10 rounded-none"></div>
          
          <div className="w-full">
            <Routes>
              <Route path="/" element={<Dashboard patients={patients} scans={scans} />} />
              <Route path="/new-scan" element={<NewScan patients={patients} onAddScan={addScan} />} />
              <Route path="/new-patient" element={<NewPatient onAddPatient={addPatient} />} />
              <Route path="/search" element={<SearchPatient patients={patients} />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
};

export default App;
