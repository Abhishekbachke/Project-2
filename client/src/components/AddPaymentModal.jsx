import React, { useState } from "react";
import { recordPayment } from "../api/invoiceApi";

const AddPaymentModal = ({ invoiceId, balanceDue, onClose, onPaymentAdded }) => {
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const parsedAmount = parseFloat(amount);

    if (!amount || parsedAmount <= 0) {
      setError("Please enter a valid payment amount");
      return;
    }

    if (parsedAmount > balanceDue) {
      setError(`Payment cannot exceed balance due of ${formatCurrency(balanceDue)}`);
      return;
    }

    setLoading(true);
    try {
      const response = await recordPayment(invoiceId, parsedAmount);
      onPaymentAdded(response.data);
      onClose();
    } catch (err) {
      const errorMessage =
        err.response?.data?.errors?.[0] ||
        err.response?.data?.error ||
        "Failed to record payment";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
        <h3 className="text-2xl font-bold text-gray-800 mb-4">Record Payment</h3>

        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label className="block text-gray-700 font-semibold mb-2">
              Available to Pay: {formatCurrency(balanceDue)}
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              max={balanceDue}
              placeholder="Enter payment amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
              {error}
            </div>
          )}

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400"
            >
              {loading ? "Processing..." : "Record Payment"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddPaymentModal;
