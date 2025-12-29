import { MemoryAgent } from "../src/agent/MemoryAgent";
import { Invoice } from "../src/models/Invoice";

const agent = new MemoryAgent();

/* ======================
   INVOICE #1 (NO LEARNING YET)
====================== */

const invoice1: Invoice = {
  invoiceId: "INV-B-001",
  vendor: "Parts AG",
  invoiceNumber: "INV-B-001",
  invoiceDate: "2025-12-26",
  fields: {
    vatIncluded: true
  }
};

console.log("\n--- RUN 1: First Invoice ---");
const result1 = agent.processInvoice(invoice1);
console.log(JSON.stringify(result1, null, 2));

/* ======================
   HUMAN APPROVES CORRECTION
====================== */

console.log("\n--- HUMAN APPROVES CORRECTION ---");

// simulate human approval
agent.applyHumanFeedback(
  agent["store"].loadAll().filter(m => m.pattern === "VAT_INCLUDED"),
  true
);

/* ======================
   INVOICE #2 (LEARNING APPLIED)
====================== */

const invoice2: Invoice = {
  invoiceId: "INV-B-002",
  vendor: "Parts AG",
  invoiceNumber: "INV-B-002",
  invoiceDate: "2025-12-27",
  fields: {
    vatIncluded: true
  }
};

console.log("\n--- RUN 2: Second Invoice (After Learning) ---");
const result2 = agent.processInvoice(invoice2);
console.log(JSON.stringify(result2, null, 2));
