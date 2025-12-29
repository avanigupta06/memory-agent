import { Memory } from "../models/Memory";
import { Invoice } from "../models/Invoice";

export class VendorMemory {
  static recall(memories: Memory[], invoice: Invoice): Memory[] {
    return memories.filter(
      (m) =>
        m.type === "VendorMemory" &&
        m.vendor === invoice.vendor &&
        invoice.fields[m.pattern] !== undefined
    );
  }

  static apply(
    invoice: Invoice,
    vendorMemories: Memory[],
    auditTrail: any[],
    proposedCorrections: string[]
  ): Record<string, any> {
    const normalized: Record<string, any> = { ...invoice.fields };

    for (const memory of vendorMemories) {
      if (memory.confidence >= 0.6) {
        normalized[memory.action] = invoice.fields[memory.pattern];

        proposedCorrections.push(
          `Mapped '${memory.pattern}' to '${memory.action}' using vendor memory`
        );

        auditTrail.push({
          step: "apply",
          timestamp: new Date().toISOString(),
          details: `Applied vendor memory for ${invoice.vendor}: ${memory.pattern} → ${memory.action}`
        });
      } else {
        auditTrail.push({
          step: "apply",
          timestamp: new Date().toISOString(),
          details: `Skipped low-confidence vendor memory (${memory.pattern})`
        });
      }
    }

    return normalized;
  }
}
