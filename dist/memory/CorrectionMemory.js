"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CorrectionMemory = void 0;
class CorrectionMemory {
    static recall(memories, detectedIssues) {
        return memories.filter((m) => m.type === "CorrectionMemory" &&
            detectedIssues.includes(m.pattern));
    }
    static apply(invoice, correctionMemories, auditTrail, proposedCorrections) {
        for (const memory of correctionMemories) {
            if (memory.confidence >= 0.6) {
                proposedCorrections.push(`Applied correction strategy '${memory.action}' for issue '${memory.pattern}'`);
                auditTrail.push({
                    step: "apply",
                    timestamp: new Date().toISOString(),
                    details: `Correction memory applied: ${memory.pattern} → ${memory.action}`
                });
            }
            else {
                auditTrail.push({
                    step: "apply",
                    timestamp: new Date().toISOString(),
                    details: `Skipped low-confidence correction memory (${memory.pattern})`
                });
            }
        }
    }
}
exports.CorrectionMemory = CorrectionMemory;
