export type MemoryType =
  | "VendorMemory"
  | "CorrectionMemory"
  | "ResolutionMemory";

export interface Memory {
  id: string;
  type: MemoryType;
  vendor?: string;
  pattern: string;
  action: string;
  confidence: number;
  createdAt: string;
  lastUpdated: string;
}
