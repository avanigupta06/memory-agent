"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VendorMemory = void 0;
class VendorMemory {
    static recall(memories, invoice) {
        return memories.filter((m) => m.type === "VendorMemory" &&
            m.vendor === invoice.vendor &&
            invoice.fields[m.pattern] !== undefined);
    }
    static apply(invoice, vendorMemories, auditTrail, proposedCorrections) {
        const normalized = { ...invoice.fields };
        for (const memory of vendorMemories) {
            if (memory.confidence >= 0.6) {
                normalized[memory.action] = invoice.fields[memory.pattern];
                proposedCorrections.push(`Mapped '${memory.pattern}' to '${memory.action}' using vendor memory`);
                auditTrail.push({
                    step: "apply",
                    timestamp: new Date().toISOString(),
                    details: `Applied vendor memory for ${invoice.vendor}: ${memory.pattern} → ${memory.action}`
                });
            }
            else {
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
exports.VendorMemory = VendorMemory;
