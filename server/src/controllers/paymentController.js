import { PrismaClient } from "@prisma/client";
import {
  calculateInvoiceTotals,
  updateBalanceDue,
  shouldMarkAsPaid,
} from "../utils/calculateTotals.js";
import { validatePayment } from "../utils/validation.js";

const prisma = new PrismaClient();

export const recordPayment = async (req, res) => {
  try {
    const { id } = req.params;
    const { amount } = req.body;
    const invoiceId = parseInt(id, 10);

    // Validate invoice ID
    if (isNaN(invoiceId) || invoiceId <= 0) {
      return res.status(400).json({ error: "Invalid invoice ID" });
    }

    // Validate amount
    if (!amount) {
      return res.status(400).json({ error: "Payment amount is required" });
    }

    const parsedAmount = parseFloat(amount);

    // Get current invoice
    const invoice = await prisma.invoice.findUnique({
      where: { id: invoiceId },
      include: {
        lineItems: true,
        payments: true,
      },
    });

    if (!invoice) {
      return res.status(404).json({ error: "Invoice not found" });
    }

    // Calculate balance due
    const total = calculateInvoiceTotals(invoice.lineItems);
    const balanceDue = updateBalanceDue(total, invoice.amountPaid);

    // Validate payment
    const validation = validatePayment(parsedAmount, balanceDue);
    if (!validation.isValid) {
      return res.status(400).json({ errors: validation.errors });
    }

    // Record payment
    const payment = await prisma.payment.create({
      data: {
        invoiceId,
        amount: parsedAmount,
        paymentDate: new Date(),
      },
    });

    // Update invoice
    const newAmountPaid = invoice.amountPaid + parsedAmount;
    const newBalanceDue = updateBalanceDue(total, newAmountPaid);
    const newStatus = shouldMarkAsPaid(newBalanceDue) ? "PAID" : invoice.status;

    const updatedInvoice = await prisma.invoice.update({
      where: { id: invoiceId },
      data: {
        amountPaid: newAmountPaid,
        balanceDue: newBalanceDue,
        status: newStatus,
      },
      include: {
        lineItems: true,
        payments: {
          orderBy: { paymentDate: "desc" },
        },
      },
    });

    res.status(201).json({
      message: "Payment recorded successfully",
      invoice: {
        ...updatedInvoice,
        total: parseFloat(total.toFixed(2)),
        amountPaid: parseFloat(updatedInvoice.amountPaid.toFixed(2)),
        balanceDue: parseFloat(updatedInvoice.balanceDue.toFixed(2)),
      },
      payment,
    });
  } catch (error) {
    console.error("Error recording payment:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const getPayments = async (req, res) => {
  try {
    const { id } = req.params;
    const invoiceId = parseInt(id, 10);

    if (isNaN(invoiceId) || invoiceId <= 0) {
      return res.status(400).json({ error: "Invalid invoice ID" });
    }

    const payments = await prisma.payment.findMany({
      where: { invoiceId },
      orderBy: { paymentDate: "desc" },
    });

    if (payments.length === 0) {
      return res.status(200).json([]);
    }

    res.status(200).json(payments);
  } catch (error) {
    console.error("Error fetching payments:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const deletePayment = async (req, res) => {
  try {
    const { invoiceId, paymentId } = req.params;
    const parsedInvoiceId = parseInt(invoiceId, 10);
    const parsedPaymentId = parseInt(paymentId, 10);

    if (isNaN(parsedInvoiceId) || parsedInvoiceId <= 0 || isNaN(parsedPaymentId) || parsedPaymentId <= 0) {
      return res.status(400).json({ error: "Invalid IDs" });
    }

    // Get payment details
    const payment = await prisma.payment.findUnique({
      where: { id: parsedPaymentId },
    });

    if (!payment) {
      return res.status(404).json({ error: "Payment not found" });
    }

    // Get invoice details
    const invoice = await prisma.invoice.findUnique({
      where: { id: parsedInvoiceId },
      include: {
        lineItems: true,
      },
    });

    if (!invoice) {
      return res.status(404).json({ error: "Invoice not found" });
    }

    // Delete payment
    await prisma.payment.delete({
      where: { id: parsedPaymentId },
    });

    // Update invoice
    const newAmountPaid = invoice.amountPaid - payment.amount;
    const total = calculateInvoiceTotals(invoice.lineItems);
    const newBalanceDue = updateBalanceDue(total, newAmountPaid);
    const newStatus = newBalanceDue > 0 ? "DRAFT" : "PAID";

    const updatedInvoice = await prisma.invoice.update({
      where: { id: parsedInvoiceId },
      data: {
        amountPaid: newAmountPaid,
        balanceDue: newBalanceDue,
        status: newStatus,
      },
      include: {
        lineItems: true,
        payments: {
          orderBy: { paymentDate: "desc" },
        },
      },
    });

    res.status(200).json({
      message: "Payment deleted successfully",
      invoice: {
        ...updatedInvoice,
        total: parseFloat(total.toFixed(2)),
        amountPaid: parseFloat(updatedInvoice.amountPaid.toFixed(2)),
        balanceDue: parseFloat(updatedInvoice.balanceDue.toFixed(2)),
      },
    });
  } catch (error) {
    console.error("Error deleting payment:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
