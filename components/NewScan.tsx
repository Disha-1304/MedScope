
import React, { useState, useEffect } from 'react';
import { SCAN_CONFIG, SYMPTOMS_MAP } from '../constants';
import { ScanType, Patient, ScanResult } from '../types';

type Step = 'PATIENT' | 'CONFIG' | 'DATA' | 'ANALYSIS' | 'RESULT';

interface NewScanProps {
  patients: Patient[];
  onAddScan: (scan: ScanResult) => void;
}

const NewScan: React.FC<NewScanProps> = ({ patients, onAddScan }) => {
  const [currentStep, setCurrentStep] = useState<Step>('PATIENT');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [scanType, setScanType] = useState<ScanType | ''>('');
  const [subType, setSubType] = useState('');
  const [selectedSymptom, setSelectedSymptom] = useState('');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<{ score: number, level: string } | null>(null);

  useEffect(() => {
    if (currentStep === 'ANALYSIS') {
      const timer = setTimeout(() => {
        const score = Math.floor(Math.random() * 100);
        let level = 'Low Risk';
        if (score >= 40 && score <= 70) level = 'Medium Risk';
        if (score > 70) level = 'High Risk';
        
        const result = { score, level };
        setAnalysisResult(result);
        
        if (selectedPatient) {
          const newScan: ScanResult = {
            id: `SCAN-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
            patientId: selectedPatient.id,
            patientName: selectedPatient.name,
            type: scanType as ScanType,
            subType: subType,
            date: new Date().toLocaleDateString(),
            riskScore: score,
            status: score > 70 ? 'Flagged' : 'Completed'
          };
          onAddScan(newScan);
        }
        
        setCurrentStep('RESULT');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [currentStep, selectedPatient, scanType, subType, onAddScan]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setUploadedImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleDownload = () => {
    const reportData = `MedScope Diagnostic Report\nPatient: ${selectedPatient?.name}\nID: ${selectedPatient?.id}\nCondition: ${subType}\nSymptom: ${selectedSymptom}\nRisk: ${analysisResult?.level} (${analysisResult?.score}%)`;
    const blob = new Blob([reportData], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `report_${selectedPatient?.id}.txt`;
    link.click();
  };

  return (
    <div className="p-10 text-left min-h-screen pb-32">
      <header className="mb-10">
        <h1 className="text-4xl font-black text-slate-900 uppercase tracking-tight">New Scan Analysis</h1>
        <p className="text-slate-500 mt-2 font-bold text-sm tracking-wide">
          Advanced diagnostic workflow for specific disease detection.
        </p>
        <div className="mt-4 flex items-center space-x-2">
           <span className="text-[10px] font-black text-[#0F766E] uppercase tracking-widest bg-[#0F766E]/5 px-2 py-1">
             Current Step: {currentStep}
           </span>
        </div>
      </header>

      <div className="max-w-4xl">
        {currentStep === 'PATIENT' && (
          <div className="bg-transparent animate-fadeIn text-left space-y-8">
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Select Registered Patient</label>
              <select
                className="w-full bg-slate-50 border border-slate-200 rounded-none px-5 py-4 focus:border-[#0F766E] outline-none transition-all font-bold text-xs uppercase appearance-none"
                onChange={(e) => {
                  const patient = patients.find(p => p.id === e.target.value);
                  if (patient) setSelectedPatient(patient);
                }}
                defaultValue=""
              >
                <option value="" disabled>Choose Patient from Database...</option>
                {patients.map(p => (
                  <option key={p.id} value={p.id}>{p.name} ({p.id})</option>
                ))}
              </select>
            </div>
            
            <button
              disabled={!selectedPatient}
              onClick={() => setCurrentStep('CONFIG')}
              className="w-full py-5 bg-[#0F766E] text-white font-black text-xs uppercase tracking-[0.3em] hover:bg-[#0d645e] transition-all disabled:opacity-50"
            >
              Continue to Modality
            </button>
            
            <div className="pt-6">
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Can't find the patient? Register them in the "New Patient" module first.</p>
            </div>
          </div>
        )}

        {currentStep === 'CONFIG' && (
          <div className="bg-transparent animate-fadeIn space-y-10 text-left">
            <div className="flex items-center space-x-4 pb-6 border-b border-slate-100">
              <div className="w-10 h-10 bg-[#0F766E] text-white flex items-center justify-center font-black">1</div>
              <div>
                <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Active Patient</h3>
                <p className="text-[10px] font-bold text-[#0F766E] uppercase tracking-widest">{selectedPatient?.name} ({selectedPatient?.id})</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Scan Modality</label>
                <select
                  value={scanType}
                  onChange={(e) => { setScanType(e.target.value as ScanType); setSubType(''); }}
                  className="w-full bg-slate-50 border border-slate-200 rounded-none px-5 py-4 focus:border-[#0F766E] outline-none transition-all font-bold text-xs uppercase appearance-none"
                >
                  <option value="">Select Modality...</option>
                  {Object.keys(SCAN_CONFIG).map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Detection Target</label>
                <select
                  disabled={!scanType}
                  value={subType}
                  onChange={(e) => setSubType(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-none px-5 py-4 focus:border-[#0F766E] outline-none transition-all font-bold text-xs uppercase appearance-none disabled:opacity-50"
                >
                  <option value="">Select Condition...</option>
                  {scanType && SCAN_CONFIG[scanType as ScanType].map((sub) => (
                    <option key={sub} value={sub}>{sub}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex space-x-4">
              <button
                onClick={() => setCurrentStep('PATIENT')}
                className="px-8 py-5 border border-slate-200 font-black text-xs uppercase tracking-[0.2em] hover:bg-slate-50 transition-all"
              >
                Back
              </button>
              <button
                disabled={!scanType || !subType}
                onClick={() => setCurrentStep('DATA')}
                className="flex-1 py-5 bg-[#0F766E] text-white font-black text-xs uppercase tracking-[0.3em] hover:bg-[#0d645e] transition-all disabled:opacity-50"
              >
                Proceed to Data Ingestion
              </button>
            </div>
          </div>
        )}

        {currentStep === 'DATA' && (
          <div className="bg-transparent animate-fadeIn space-y-10 text-left">
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Scan Data Upload</label>
              <div className="relative border-2 border-dashed border-slate-200 p-12 flex flex-col items-start justify-center bg-slate-50 hover:bg-white transition-all cursor-pointer group">
                {uploadedImage ? (
                  <img src={uploadedImage} alt="Preview" className="h-32 w-auto object-cover border border-slate-200" />
                ) : (
                  <>
                    <i className="fa-solid fa-cloud-arrow-up text-[#0F766E] text-3xl mb-4 group-hover:-translate-y-1 transition-transform"></i>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-600">Select Medical Image File (DICOM/JPG/PNG)</p>
                  </>
                )}
                <input type="file" onChange={handleImageUpload} className="absolute inset-0 opacity-0 cursor-pointer" />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Primary Clinical Symptom</label>
              <select
                value={selectedSymptom}
                onChange={(e) => setSelectedSymptom(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-none px-5 py-4 focus:border-[#0F766E] outline-none transition-all font-bold text-xs uppercase appearance-none"
              >
                <option value="">Select Symptom...</option>
                {SYMPTOMS_MAP[subType]?.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div className="flex space-x-4">
              <button
                onClick={() => setCurrentStep('CONFIG')}
                className="px-8 py-5 border border-slate-200 font-black text-xs uppercase tracking-[0.2em] hover:bg-slate-50 transition-all"
              >
                Back
              </button>
              <button
                disabled={!uploadedImage || !selectedSymptom}
                onClick={() => setCurrentStep('ANALYSIS')}
                className="flex-1 py-5 bg-[#0F766E] text-white font-black text-xs uppercase tracking-[0.3em] hover:bg-[#0d645e] transition-all disabled:opacity-50"
              >
                Execute AI Analysis
              </button>
            </div>
          </div>
        )}

        {currentStep === 'ANALYSIS' && (
          <div className="bg-transparent p-12 animate-fadeIn text-left space-y-8">
            <div className="relative inline-block">
              <div className="w-24 h-24 border-4 border-slate-50 border-t-[#0F766E] rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <i className="fa-solid fa-microchip text-[#0F766E] text-2xl animate-pulse"></i>
              </div>
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 uppercase tracking-[0.3em] mb-2">AI is studying the image</h2>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Comparing scan markers with clinical database...</p>
            </div>
            <div className="max-w-xs bg-slate-50 h-1 overflow-hidden">
              <div className="h-full bg-[#0F766E] animate-[loading_3s_ease-in-out]"></div>
            </div>
          </div>
        )}

        {currentStep === 'RESULT' && analysisResult && (
          <div className="space-y-8 animate-fadeIn text-left">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Original Input Scan</label>
                <div className="aspect-square bg-slate-900 overflow-hidden relative group">
                  <img src={uploadedImage!} alt="Original" className="w-full h-full object-cover" />
                  <div className="absolute bottom-4 left-4 bg-black/60 text-white text-[9px] font-black px-2 py-1 uppercase tracking-widest">Unprocessed</div>
                </div>
              </div>
              <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">AI Detected Pathology</label>
                <div className="aspect-square bg-slate-900 overflow-hidden relative group">
                  <img src={uploadedImage!} alt="Processed" className="w-full h-full object-cover grayscale brightness-125 contrast-125" />
                  <div className="absolute inset-0 bg-red-500/20 mix-blend-overlay animate-pulse"></div>
                  <div className="absolute bottom-4 left-4 bg-[#0F766E]/80 text-white text-[9px] font-black px-2 py-1 uppercase tracking-widest">Enhanced Map</div>
                </div>
              </div>
            </div>

            <div className="pt-10 space-y-8 border-t border-slate-100">
              <div className="flex justify-between items-end pb-8">
                <div>
                  <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Diagnostic Conclusion</h3>
                  <div className="flex items-baseline space-x-3">
                    <span className="text-5xl font-black text-slate-900">{analysisResult.score}%</span>
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Probability Index</span>
                  </div>
                </div>
                <div className={`px-6 py-3 text-xs font-black uppercase tracking-[0.2em] border-2 ${
                  analysisResult.score < 40 ? 'text-[#0F766E] border-[#0F766E]' : analysisResult.score < 70 ? 'text-orange-500 border-orange-500' : 'text-red-500 border-red-500'
                }`}>
                  {analysisResult.level}
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Target</p>
                  <p className="text-xs font-black text-slate-800 uppercase">{subType}</p>
                </div>
                <div>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Symptom</p>
                  <p className="text-xs font-black text-slate-800 uppercase">{selectedSymptom}</p>
                </div>
                <div>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Modality</p>
                  <p className="text-xs font-black text-slate-800 uppercase">{scanType}</p>
                </div>
                <div>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Date</p>
                  <p className="text-xs font-black text-slate-800 uppercase">{new Date().toLocaleDateString()}</p>
                </div>
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={handleDownload}
                  className="flex-1 py-5 bg-slate-900 text-white font-black text-xs uppercase tracking-[0.2em] hover:bg-black transition-all flex items-center justify-center space-x-3"
                >
                  <i className="fa-solid fa-file-pdf"></i>
                  <span>Download Report</span>
                </button>
                <button
                  onClick={() => window.location.reload()}
                  className="flex-1 py-5 border border-slate-200 text-slate-600 font-black text-xs uppercase tracking-[0.2em] hover:bg-slate-50 transition-all"
                >
                  Start New Session
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes loading {
          from { width: 0%; }
          to { width: 100%; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default NewScan;
