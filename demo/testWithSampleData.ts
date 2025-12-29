import fs from "fs";
import path from "path";
import { MemoryAgent } from "../src/agent/MemoryAgent";
import { Invoice } from "../src/models/Invoice";

const agent = new MemoryAgent();

const invoices: Invoice[] = JSON.parse(
  fs.readFileSync(
    path.join(__dirname, "../data/sample/invoices_extracted.json"),
    "utf-8"
  )
);

for (const invoice of invoices) {
  console.log("\n===============================");
  console.log(`Processing ${invoice.invoiceId} (${invoice.vendor})`);
  console.log("===============================");

  const result = agent.processInvoice(invoice);
  console.log(JSON.stringify(result, null, 2));
}
