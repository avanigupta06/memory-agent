"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const MemoryStore_1 = require("./memory/MemoryStore");
const VendorMemory_1 = require("./memory/VendorMemory");
const store = new MemoryStore_1.MemoryStore();
const memories = store.loadAll();
const invoice = {
    invoiceId: "INV-A-001",
    vendor: "Supplier GmbH",
    invoiceNumber: "INV-A-001",
    invoiceDate: "2025-12-20",
    fields: {
        Leistungsdatum: "2025-12-10",
        amount: 1000
    }
};
const auditTrail = [];
const proposedCorrections = [];
const vendorMemories = VendorMemory_1.VendorMemory.recall(memories, invoice);
auditTrail.push({
    step: "recall",
    timestamp: new Date().toISOString(),
    details: `Found ${vendorMemories.length} vendor memories`
});
const normalized = VendorMemory_1.VendorMemory.apply(invoice, vendorMemories, auditTrail, proposedCorrections);
console.log("Normalized Invoice:", normalized);
console.log("Corrections:", proposedCorrections);
console.log("Audit Trail:", auditTrail);
