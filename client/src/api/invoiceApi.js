import axios from "axios";

const API_BASE_URL = "http://localhost:5001/api";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Invoice API calls
export const getInvoice = (invoiceId) => {
  return apiClient.get(`/invoices/${invoiceId}`);
};

export const listInvoices = () => {
  return apiClient.get("/invoices");
};

export const createInvoice = (data) => {
  return apiClient.post("/invoices", data);
};

export const updateInvoiceLineItems = (invoiceId, lineItems) => {
  return apiClient.put(`/invoices/${invoiceId}/line-items`, { lineItems });
};

export const archiveInvoice = (invoiceId) => {
  return apiClient.post(`/invoices/${invoiceId}/archive`);
};

export const restoreInvoice = (invoiceId) => {
  return apiClient.post(`/invoices/${invoiceId}/restore`);
};

// Payment API calls
export const recordPayment = (invoiceId, amount) => {
  return apiClient.post(`/invoices/${invoiceId}/payments`, { amount });
};

export const getPayments = (invoiceId) => {
  return apiClient.get(`/invoices/${invoiceId}/payments`);
};

export const deletePayment = (invoiceId, paymentId) => {
  return apiClient.delete(`/invoices/${invoiceId}/payments/${paymentId}`);
};

export default apiClient;
