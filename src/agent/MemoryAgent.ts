import { Invoice } from "../models/Invoice";
import { AgentOutput } from "../models/OutputContract";
import { MemoryStore } from "../memory/MemoryStore";
import { VendorMemory } from "../memory/VendorMemory";
import { CorrectionMemory } from "../memory/CorrectionMemory";
import { ResolutionMemory } from "../memory/ResolutionMemory";
import { Memory } from "../models/Memory";

export class MemoryAgent {
  private store: MemoryStore;

  constructor() {
    this.store = new MemoryStore();
  }

processInvoice(invoice: Invoice): AgentOutput {
    const auditTrail: any[] = [];
    const proposedCorrections: string[] = [];

    // 1️⃣ Detect issues
    const detectedIssues = this.detectIssues(invoice);

    auditTrail.push({
      step: "recall",
      timestamp: new Date().toISOString(),
      details: `Detected issues: ${detectedIssues.join(", ") || "none"}`
    });

    // 2️⃣ Recall memory
    const memories = this.store.loadAll();
    const vendorMemories = VendorMemory.recall(memories, invoice);
    const correctionMemories = CorrectionMemory.recall(memories, detectedIssues);

    // 3️⃣ Apply memory
    const normalizedInvoice = VendorMemory.apply(
      invoice,
      vendorMemories,
      auditTrail,
      proposedCorrections
    );

    CorrectionMemory.apply(
      invoice,
      correctionMemories,
      auditTrail,
      proposedCorrections
    );

    // 4️⃣ Decide
    const requiresHumanReview = this.shouldEscalate(
      vendorMemories,
      correctionMemories
    );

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
      reasoning:
        "Decisions made based on historical vendor and correction memory with confidence thresholds",
      confidenceScore,
      memoryUpdates: [],
      auditTrail
    };
  }

applyHumanFeedback(
    memoriesUsed: Memory[],
    approved: boolean
  ): void {
    for (const memory of memoriesUsed) {
      const updated = ResolutionMemory.reinforce(memory, approved);
      this.store.update(updated);
    }
  }


  private detectIssues(invoice: Invoice): string[] {
    const issues: string[] = [];

    if (!invoice.currency) {
      issues.push("MISSING_CURRENCY");
    }

    if (invoice.fields["vatIncluded"] === true) {
      issues.push("VAT_INCLUDED");
    }

    return issues;
  }

  private shouldEscalate(
    vendorMemories: any[],
    correctionMemories: any[]
  ): boolean {
    const all = [...vendorMemories, ...correctionMemories];
    if (all.length === 0) return true;

    return all.some((m) => m.confidence < 0.6);
  }

  private calculateConfidence(memories: any[]): number {
    if (memories.length === 0) return 0.3;

    const avg =
      memories.reduce((sum, m) => sum + m.confidence, 0) / memories.length;

    return Number(avg.toFixed(2));
  }
}
