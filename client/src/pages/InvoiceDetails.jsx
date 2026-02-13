import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getInvoice } from "../api/invoiceApi";
import HeaderSection from "../components/HeaderSection";
import LineItemsTable from "../components/LineItemsTable";
import TotalsSection from "../components/TotalsSection";
import PaymentsSection from "../components/PaymentsSection";

const InvoiceDetails = () => {
  const { id } = useParams();
  const [invoice, setInvoice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchInvoice = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await getInvoice(id);
      setInvoice(response.data);
    } catch (err) {
      setError(
        err.response?.data?.error || "Failed to load invoice. Please try again."
      );
      console.error("Error fetching invoice:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInvoice();
  }, [id]);

  const handlePaymentAdded = (updatedInvoice) => {
    setInvoice(updatedInvoice);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="text-xl font-semibold text-gray-700">Loading invoice...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 p-8">
        <div className="max-w-4xl mx-auto bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          <p className="font-semibold">{error}</p>
          <button
            onClick={fetchInvoice}
            className="mt-3 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!invoice) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="text-xl font-semibold text-gray-700">Invoice not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-6">
          <button
            onClick={() => window.history.back()}
            className="text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-2"
          >
            ← Back
          </button>
        </div>

        <HeaderSection invoice={invoice} />
        <LineItemsTable lineItems={invoice.lineItems} />
        <TotalsSection
          total={invoice.total}
          amountPaid={invoice.amountPaid}
          balanceDue={invoice.balanceDue}
        />
        <PaymentsSection
          invoiceId={invoice.id}
          payments={invoice.payments}
          balanceDue={invoice.balanceDue}
          onPaymentAdded={handlePaymentAdded}
        />
      </div>
    </div>
  );
};

export default InvoiceDetails;
