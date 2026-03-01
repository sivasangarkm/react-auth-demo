export interface QuotationItem {
  id?: number;
  description: string;
  language?: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface Quotation {
  id?: number;
  quoteNumber: string;
  quoteDate: string;
  expiryDate?: string;
  clientId: number;
  companyProfileId: number;
  createdBy: number;
  termNote?: string;
  status?: string;
  items: QuotationItem[];
}
