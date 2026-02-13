import { PrismaClient } from "@prisma/client";
import {
  calculateLineTotal,
  calculateInvoiceTotals,
  updateBalanceDue,
  shouldMarkAsPaid,
} from "../utils/calculateTotals.js";
import { validateLineItem } from "../utils/validation.js";

const prisma = new PrismaClient();

export const getInvoice = async (req, res) => {
  try {
    const { id } = req.params;
    const invoiceId = parseInt(id, 10);

    if (isNaN(invoiceId) || invoiceId <= 0) {
      return res.status(400).json({ error: "Invalid invoice ID" });
    }

    const invoice = await prisma.invoice.findUnique({
      where: { id: invoiceId },
      include: {
        lineItems: true,
        payments: {
          orderBy: { paymentDate: "desc" },
        },
      },
    });

    if (!invoice) {
      return res.status(404).json({ error: "Invoice not found" });
    }

    // Calculate totals
    const total = calculateInvoiceTotals(invoice.lineItems);
    const balanceDue = updateBalanceDue(total, invoice.amountPaid);

    return res.status(200).json({
      ...invoice,
      total: parseFloat(total.toFixed(2)),
      amountPaid: parseFloat(invoice.amountPaid.toFixed(2)),
      balanceDue: parseFloat(balanceDue.toFixed(2)),
    });
  } catch (error) {
    console.error("Error fetching invoice:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const createInvoice = async (req, res) => {
  try {
    const { invoiceNumber, customerName, issueDate, dueDate, lineItems } =
      req.body;

    // Validate required fields
    if (!invoiceNumber || !customerName || !issueDate || !dueDate) {
      return res.status(400).json({
        error: "Missing required fields: invoiceNumber, customerName, issueDate, dueDate",
      });
    }

    // Validate line items
    if (!lineItems || lineItems.length === 0) {
      return res.status(400).json({
        error: "At least one line item is required",
      });
    }

    // Calculate totals
    const lineItemsWithTotals = lineItems.map((item) => {
      const validation = validateLineItem(item.description, item.quantity, item.unitPrice);
      if (!validation.isValid) {
        throw new Error(validation.errors.join(", "));
      }

      return {
        ...item,
        quantity: parseInt(item.quantity, 10),
        unitPrice: parseFloat(item.unitPrice),
        lineTotal: calculateLineTotal(parseInt(item.quantity, 10), parseFloat(item.unitPrice)),
      };
    });

    const total = calculateInvoiceTotals(lineItemsWithTotals);

    const invoice = await prisma.invoice.create({
      data: {
        invoiceNumber,
        customerName,
        issueDate: new Date(issueDate),
        dueDate: new Date(dueDate),
        total,
        balanceDue: total,
        lineItems: {
          create: lineItemsWithTotals.map((item) => ({
            description: item.description,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            lineTotal: item.lineTotal,
          })),
        },
      },
      include: {
        lineItems: true,
        payments: true,
      },
    });

    res.status(201).json(invoice);
  } catch (error) {
    console.error("Error creating invoice:", error);
    res.status(500).json({ error: error.message || "Internal server error" });
  }
};

export const updateInvoiceLineItems = async (req, res) => {
  try {
    const { id } = req.params;
    const { lineItems } = req.body;
    const invoiceId = parseInt(id, 10);

    if (isNaN(invoiceId) || invoiceId <= 0) {
      return res.status(400).json({ error: "Invalid invoice ID" });
    }

    if (!lineItems || lineItems.length === 0) {
      return res.status(400).json({
        error: "At least one line item is required",
      });
    }

    // Delete existing line items
    await prisma.lineItem.deleteMany({
      where: { invoiceId },
    });

    // Validate and create new line items
    const lineItemsWithTotals = lineItems.map((item) => {
      const validation = validateLineItem(item.description, item.quantity, item.unitPrice);
      if (!validation.isValid) {
        throw new Error(validation.errors.join(", "));
      }

      return {
        ...item,
        quantity: parseInt(item.quantity, 10),
        unitPrice: parseFloat(item.unitPrice),
        lineTotal: calculateLineTotal(parseInt(item.quantity, 10), parseFloat(item.unitPrice)),
      };
    });

    const total = calculateInvoiceTotals(lineItemsWithTotals);

    const updatedInvoice = await prisma.invoice.update({
      where: { id: invoiceId },
      data: {
        total,
        balanceDue: updateBalanceDue(total, 0), // Reset balance due
        lineItems: {
          create: lineItemsWithTotals.map((item) => ({
            description: item.description,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            lineTotal: item.lineTotal,
          })),
        },
      },
      include: {
        lineItems: true,
        payments: true,
      },
    });

    res.status(200).json(updatedInvoice);
  } catch (error) {
    console.error("Error updating invoice line items:", error);
    res.status(500).json({ error: error.message || "Internal server error" });
  }
};

export const listInvoices = async (req, res) => {
  try {
    const invoices = await prisma.invoice.findMany({
      include: {
        lineItems: true,
        payments: true,
      },
      orderBy: { createdAt: "desc" },
    });

    const invoicesWithCalculations = invoices.map((invoice) => {
      const total = calculateInvoiceTotals(invoice.lineItems);
      const balanceDue = updateBalanceDue(total, invoice.amountPaid);

      return {
        ...invoice,
        total: parseFloat(total.toFixed(2)),
        amountPaid: parseFloat(invoice.amountPaid.toFixed(2)),
        balanceDue: parseFloat(balanceDue.toFixed(2)),
      };
    });

    res.status(200).json(invoicesWithCalculations);
  } catch (error) {
    console.error("Error listing invoices:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const archiveInvoice = async (req, res) => {
  try {
    const { id } = req.params;
    const invoiceId = parseInt(id, 10);

    if (isNaN(invoiceId) || invoiceId <= 0) {
      return res.status(400).json({ error: "Invalid invoice ID" });
    }

    const invoice = await prisma.invoice.update({
      where: { id: invoiceId },
      data: { isArchived: true },
    });

    res.status(200).json({
      message: "Invoice archived successfully",
      invoice,
    });
  } catch (error) {
    console.error("Error archiving invoice:", error);
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Invoice not found" });
    }
    res.status(500).json({ error: "Internal server error" });
  }
};

export const restoreInvoice = async (req, res) => {
  try {
    const { id } = req.params;
    const invoiceId = parseInt(id, 10);

    if (isNaN(invoiceId) || invoiceId <= 0) {
      return res.status(400).json({ error: "Invalid invoice ID" });
    }

    const invoice = await prisma.invoice.update({
      where: { id: invoiceId },
      data: { isArchived: false },
    });

    res.status(200).json({
      message: "Invoice restored successfully",
      invoice,
    });
  } catch (error) {
    console.error("Error restoring invoice:", error);
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Invoice not found" });
    }
    res.status(500).json({ error: "Internal server error" });
  }
};
