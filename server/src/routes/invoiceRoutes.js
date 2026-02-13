import express from "express";
import {
  getInvoice,
  createInvoice,
  updateInvoiceLineItems,
  listInvoices,
  archiveInvoice,
  restoreInvoice,
} from "../controllers/invoiceController.js";
import {
  recordPayment,
  getPayments,
  deletePayment,
} from "../controllers/paymentController.js";

const router = express.Router();

// Invoice routes
router.get("/invoices", listInvoices);
router.get("/invoices/:id", getInvoice);
router.post("/invoices", createInvoice);
router.put("/invoices/:id/line-items", updateInvoiceLineItems);
router.post("/invoices/:id/archive", archiveInvoice);
router.post("/invoices/:id/restore", restoreInvoice);

// Payment routes
router.post("/invoices/:id/payments", recordPayment);
router.get("/invoices/:id/payments", getPayments);
router.delete("/invoices/:invoiceId/payments/:paymentId", deletePayment);

export default router;
