import { MemoryStore } from "./memory/MemoryStore";
import { VendorMemory } from "./memory/VendorMemory";
import { Invoice } from "./models/Invoice";


const store = new MemoryStore();
const memories = store.loadAll();

const invoice: Invoice = {
  invoiceId: "INV-A-001",
  vendor: "Supplier GmbH",
  invoiceNumber: "INV-A-001",
  invoiceDate: "2025-12-20",
  fields: {
    Leistungsdatum: "2025-12-10",
    amount: 1000
  }
};

const auditTrail: any[] = [];
const proposedCorrections: string[] = [];

const vendorMemories = VendorMemory.recall(memories, invoice);

auditTrail.push({
  step: "recall",
  timestamp: new Date().toISOString(),
  details: `Found ${vendorMemories.length} vendor memories`
});

const normalized = VendorMemory.apply(
  invoice,
  vendorMemories,
  auditTrail,
  proposedCorrections
);

console.log("Normalized Invoice:", normalized);
console.log("Corrections:", proposedCorrections);
console.log("Audit Trail:", auditTrail);
