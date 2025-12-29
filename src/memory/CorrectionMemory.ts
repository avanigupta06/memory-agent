import { Memory } from "../models/Memory";
import { Invoice } from "../models/Invoice";

export class CorrectionMemory {
  static recall(memories: Memory[], detectedIssues: string[]): Memory[] {
    return memories.filter(
      (m) =>
        m.type === "CorrectionMemory" &&
        detectedIssues.includes(m.pattern)
    );
  }

  static apply(
    invoice: Invoice,
    correctionMemories: Memory[],
    auditTrail: any[],
    proposedCorrections: string[]
  ): void {
    for (const memory of correctionMemories) {
      if (memory.confidence >= 0.6) {
        proposedCorrections.push(
          `Applied correction strategy '${memory.action}' for issue '${memory.pattern}'`
        );

        auditTrail.push({
          step: "apply",
          timestamp: new Date().toISOString(),
          details: `Correction memory applied: ${memory.pattern} → ${memory.action}`
        });
      } else {
        auditTrail.push({
          step: "apply",
          timestamp: new Date().toISOString(),
          details: `Skipped low-confidence correction memory (${memory.pattern})`
        });
      }
    }
  }
}
