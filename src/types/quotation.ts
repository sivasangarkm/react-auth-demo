// =============================
// Quotation Item
// =============================
export interface QuotationItem {
  id?: number;
  quotationId?: number; // returned from backend
  description: string;
  language?: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

// =============================
// Quotation
// =============================
export interface Quotation {
  id?: number;
  quoteNumber?: string;

  quoteDate: string;
  expiryDate?: string | null;

  clientId: number;
  companyProfileId: number;
  createdBy: number;

  termNote?: string;
  status?: string;

  // Calculated fields from backend
  subTotal?: number;
  cgstPercent?: number;
  cgstAmount?: number;
  sgstPercent?: number;
  sgstAmount?: number;
  grandTotal?: number;

  createdAt?: string;
  updatedAt?: string;

  items: QuotationItem[];
}
