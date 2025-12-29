# AI Agent Memory Layer for Invoice Automation

## Overview

This project implements a **memory-driven AI agent system** for invoice automation.  
The core objective is to ensure the system **learns from past human corrections and vendor-specific patterns**, instead of treating every invoice as a new, stateless document.

The solution focuses on:

- Learned memory (no ML training)
- Confidence-based decision making
- Explainability and auditability
- Persistent learning across runs

> **Note:** OCR and extraction accuracy are assumed to be handled upstream.  
> This system operates **after extraction**.

---

## Problem Statement

In real-world invoice processing:

- Vendors follow consistent formats
- The same issues repeat across invoices
- Humans correct the same errors repeatedly
- These corrections are usually lost

This project solves that problem by:

- Storing reusable insights as memory
- Applying them safely to future invoices
- Learning from human approval or rejection
- Preventing incorrect automation from spreading

---

## Agent Lifecycle

**Detect Issues → Recall Memory → Apply Memory → Decide → Learn from Human Feedback**

---

## Project Structure

```text
flowbit-memory-agent/
│
├── src/
│   ├── index.ts
│   ├── agent/
│   │   └── MemoryAgent.ts
│   │
│   ├── memory/
│   │   ├── MemoryStore.ts
│   │   ├── VendorMemory.ts
│   │   ├── CorrectionMemory.ts
│   │   └── ResolutionMemory.ts
│   │
│   ├── models/
│   │   ├── Invoice.ts
│   │   ├── Memory.ts
│   │   └── OutputContract.ts
│
├── data/
│   ├── memory.json
│   └── sample/
│
├── demo/
│   ├── runDemo.ts
│   └── testWithSampleData.ts
│
├── package.json
├── tsconfig.json
└── README.md
```

## Memory Types Implemented

### 1. Vendor Memory

Stores vendor-specific patterns and conventions.

**Example:**

- `Supplier GmbH` uses **"Leistungsdatum"** to represent `serviceDate`

This memory allows future invoices from the same vendor to be normalized automatically.

---

### 2. Correction Memory

Learns from repeated human corrections and stores them as **pattern → action** rules.

**Examples:**

- `VAT_INCLUDED` → recompute tax and totals  
- `MISSING_CURRENCY` → recover currency from raw text  

Each correction memory has a **confidence score**.

---

### 3. Resolution Memory

Tracks how humans responded to suggestions.

- **Approved** → confidence increases  
- **Rejected** → confidence decreases (faster decay)

This prevents bad learning from dominating the system.

---

## Decision Logic

| Confidence Level | System Action |
|-----------------|---------------|
| ≥ 0.85 | Auto-apply |
| 0.60 – 0.85 | Suggest with explanation |
| < 0.60 | Escalate to human review |

> Confidence is bounded and never reaches 100%.

---

## Output Contract

For every invoice, the system returns the following JSON structure:

```json
{
  "normalizedInvoice": {},
  "proposedCorrections": [],
  "requiresHumanReview": true,
  "reasoning": "Explanation of decisions",
  "confidenceScore": 0.72,
  "memoryUpdates": [],
  "auditTrail": [
    {
      "step": "recall|apply|decide|learn",
      "timestamp": "...",
      "details": "..."
    }
  ]
}
```

This ensures:

- Full explainability  
- Audit readiness  
- Clear decision reasoning  

---

## How to Run the Project

### Install dependencies
```bash
npm install
```
### Run basic agent test
```bash
npm run dev
```
### Run demo (required)
```bash
npx ts-node demo/runDemo.ts
```
### Test with sample data
```bash
npx ts-node demo/testWithSampleData.ts
```

---
## Demo Behavior

### First Run (Before Learning)

- Issues detected  
- Human review required  
- Corrections suggested  

### Human Feedback

- Approval or rejection simulated  
- Memory confidence updated  
- Persisted in `data/memory.json`  

### Second Run (After Learning)

- Fewer flags  
- Higher confidence  
- Smarter suggestions  
- Clear reasoning shown  

This demonstrates **learning over time**, which is the core requirement of the assignment.

---

## Persistence & Auditability

- Memory persists across application restarts  
- Stored in `data/memory.json`  
- Each update is timestamped  
- Full audit trail is maintained  

---

## Future Improvements

- Duplicate invoice detection  
- Purchase Order and Delivery Note reconciliation  
- Time-based confidence decay  
- Memory visualization UI  
- Database-backed persistence (SQLite/Postgres)  

---

## Summary

This project demonstrates:

- Real-world AI agent system design  
- Memory-driven automation  
- Safe, confidence-based decision making  
- Human-in-the-loop learning  
- Explainable and auditable behavior  

---

⭐ **If you found this project helpful or insightful, please consider starring this repository to support and encourage further development!** ⭐

---
