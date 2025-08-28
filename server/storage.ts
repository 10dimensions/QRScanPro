import { type Scan, type InsertScan } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getScans(): Promise<Scan[]>;
  createScan(scan: InsertScan): Promise<Scan>;
  deleteScan(id: string): Promise<void>;
  clearScans(): Promise<void>;
}

export class MemStorage implements IStorage {
  private scans: Map<string, Scan>;

  constructor() {
    this.scans = new Map();
  }

  async getScans(): Promise<Scan[]> {
    return Array.from(this.scans.values()).sort(
      (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
  }

  async createScan(insertScan: InsertScan): Promise<Scan> {
    const id = randomUUID();
    const scan: Scan = { 
      ...insertScan, 
      id, 
      timestamp: new Date()
    };
    this.scans.set(id, scan);
    return scan;
  }

  async deleteScan(id: string): Promise<void> {
    this.scans.delete(id);
  }

  async clearScans(): Promise<void> {
    this.scans.clear();
  }
}

export const storage = new MemStorage();
