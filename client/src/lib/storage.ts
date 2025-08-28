import { LocalScan } from "@/types/scan";

const STORAGE_KEY = 'qr_scanner_history';

export const localStorageManager = {
  getScans: (): LocalScan[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) return [];
      const scans = JSON.parse(data);
      return scans.map((scan: any) => ({
        ...scan,
        timestamp: new Date(scan.timestamp)
      }));
    } catch (error) {
      console.error('Error loading scans from localStorage:', error);
      return [];
    }
  },

  saveScan: (scan: Omit<LocalScan, 'id' | 'timestamp'>): LocalScan => {
    const newScan: LocalScan = {
      ...scan,
      id: crypto.randomUUID(),
      timestamp: new Date()
    };

    try {
      const existingScans = localStorageManager.getScans();
      const updatedScans = [newScan, ...existingScans];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedScans));
      return newScan;
    } catch (error) {
      console.error('Error saving scan to localStorage:', error);
      throw error;
    }
  },

  deleteScan: (id: string): void => {
    try {
      const existingScans = localStorageManager.getScans();
      const filteredScans = existingScans.filter(scan => scan.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredScans));
    } catch (error) {
      console.error('Error deleting scan from localStorage:', error);
      throw error;
    }
  },

  clearScans: (): void => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Error clearing scans from localStorage:', error);
      throw error;
    }
  }
};
