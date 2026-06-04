
export type ScanType = 'CT-Scan';

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  email: string;
  phone: string;
}

export interface ScanResult {
  id: string;
  patientId: string;
  patientName: string;
  type: ScanType;
  subType: string;
  date: string;
  riskScore: number; // 0-100
  status: 'Completed' | 'Pending' | 'Flagged';
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface Insight {
  id: string;
  title: string;
  value: number | string;
  date: string;
}
