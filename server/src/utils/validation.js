export const validatePayment = (amount, balanceDue) => {
  const errors = [];

  if (!amount || amount <= 0) {
    errors.push("Payment amount must be greater than 0");
  }

  if (amount > balanceDue) {
    errors.push(`Payment amount cannot exceed balance due of ${balanceDue}`);
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

export const validateInvoiceId = (id) => {
  const numId = parseInt(id, 10);
  if (isNaN(numId) || numId <= 0) {
    return { isValid: false, error: "Invalid invoice ID" };
  }
  return { isValid: true, id: numId };
};

export const validateLineItem = (description, quantity, unitPrice) => {
  const errors = [];

  if (!description || description.trim().length === 0) {
    errors.push("Description is required");
  }

  if (!quantity || quantity <= 0) {
    errors.push("Quantity must be greater than 0");
  }

  if (!unitPrice || unitPrice < 0) {
    errors.push("Unit price must be 0 or greater");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};
