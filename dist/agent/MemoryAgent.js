"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MemoryAgent = void 0;
const MemoryStore_1 = require("../memory/MemoryStore");
const VendorMemory_1 = require("../memory/VendorMemory");
const CorrectionMemory_1 = require("../memory/CorrectionMemory");
class MemoryAgent {
    constructor() {
        this.store = new MemoryStore_1.MemoryStore();
    }
    processInvoice(invoice) {
        const auditTrail = [];
        const proposedCorrections = [];
        // 1️⃣ Detect issues
        const detectedIssues = this.detectIssues(invoice);
        auditTrail.push({
            step: "recall",
            timestamp: new Date().toISOString(),
            details: `Detected issues: ${detectedIssues.join(", ") || "none"}`
        });
        // 2️⃣ Recall memory
        const memories = this.store.loadAll();
        const vendorMemories = VendorMemory_1.VendorMemory.recall(memories, invoice);
        const correctionMemories = CorrectionMemory_1.CorrectionMemory.recall(memories, detectedIssues);
        // 3️⃣ Apply memory
        const normalizedInvoice = VendorMemory_1.VendorMemory.apply(invoice, vendorMemories, auditTrail, proposedCorrections);
        CorrectionMemory_1.CorrectionMemory.apply(invoice, correctionMemories, auditTrail, proposedCorrections);
        // 4️⃣ Decide
        const requiresHumanReview = this.shouldEscalate(vendorMemories, correctionMemories);
        auditTrail.push({
            step: "decide",
            timestamp: new Date().toISOString(),
            details: requiresHumanReview
                ? "Escalated due to low confidence"
                : "Auto-suggestion allowed"
        });
        // 5️⃣ Aggregate confidence
        const confidenceScore = this.calculateConfidence([
            ...vendorMemories,
            ...correctionMemories
        ]);
        return {
            normalizedInvoice,
            proposedCorrections,
            requiresHumanReview,
            reasoning: "Decisions made based on historical vendor and correction memory with confidence thresholds",
            confidenceScore,
            memoryUpdates: [],
            auditTrail
        };
    }
    detectIssues(invoice) {
        const issues = [];
        if (!invoice.currency) {
            issues.push("MISSING_CURRENCY");
        }
        if (invoice.fields["vatIncluded"] === true) {
            issues.push("VAT_INCLUDED");
        }
        return issues;
    }
    shouldEscalate(vendorMemories, correctionMemories) {
        const all = [...vendorMemories, ...correctionMemories];
        if (all.length === 0)
            return true;
        return all.some((m) => m.confidence < 0.6);
    }
    calculateConfidence(memories) {
        if (memories.length === 0)
            return 0.3;
        const avg = memories.reduce((sum, m) => sum + m.confidence, 0) / memories.length;
        return Number(avg.toFixed(2));
    }
}
exports.MemoryAgent = MemoryAgent;
