
import { Patient, ScanResult } from './types';

export const DEMO_PATIENTS: Patient[] = [];

export const RECENT_SCANS: ScanResult[] = [];

export const SCAN_CONFIG = {
  'CT-Scan': ['Appendicitis']
};

export const SYMPTOMS_MAP: Record<string, string[]> = {
  'Appendicitis': ['Acute Abdominal Pain', 'Low-grade Fever', 'Loss of Appetite', 'Nausea/Vomiting']
};
