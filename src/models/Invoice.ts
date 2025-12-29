export interface Invoice {
  invoiceId: string;
  vendor: string;
  invoiceNumber: string;
  invoiceDate: string;
  currency?: string;
  fields: Record<string, any>;
  rawText?: string;
}
