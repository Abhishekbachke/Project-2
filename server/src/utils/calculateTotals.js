export const calculateLineTotal = (quantity, unitPrice) => {
  return quantity * unitPrice;
};

export const calculateInvoiceTotals = (lineItems) => {
  const total = lineItems.reduce((sum, item) => sum + item.lineTotal, 0);
  return total;
};

export const updateBalanceDue = (total, amountPaid) => {
  return total - amountPaid;
};

export const shouldMarkAsPaid = (balanceDue) => {
  return balanceDue <= 0;
};
