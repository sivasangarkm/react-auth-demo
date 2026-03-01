import axios from "axios";
import type { Quotation } from "../types/quotation";

const API_URL = "https://localhost:7208/api/Quotations";

export const getQuotations = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const getQuotationById = async (id: number) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

export const createQuotation = async (quotation: Quotation) => {
  const response = await axios.post(API_URL, quotation);
  return response.data;
};

export const updateQuotation = async (id: number, quotation: Quotation) => {
  const response = await axios.put(`${API_URL}/${id}`, quotation);
  return response.data;
};

export const deleteQuotation = async (id: number) => {
  await axios.delete(`${API_URL}/${id}`);
};
