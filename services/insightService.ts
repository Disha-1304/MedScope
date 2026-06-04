import { Insight } from '../types';

// Placeholder: replace with real API calls
export async function fetchInsights(): Promise<Insight[]> {
  // simulate delay
  return new Promise(resolve => {
    setTimeout(() => {
      resolve([
        { id: '1', title: 'New Patients', value: 24, date: '2026-03-08' },
        { id: '2', title: 'Scan Volume', value: 58, date: '2026-03-08' },
      ]);
    }, 500);
  });
}
