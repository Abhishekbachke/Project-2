import React, { useState } from "react";
import AddPaymentModal from "./AddPaymentModal";

const PaymentsSection = ({ invoiceId, payments, balanceDue, onPaymentAdded }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Payments</h2>
        <button
          onClick={() => setIsModalOpen(true)}
          disabled={balanceDue <= 0}
          className={`px-4 py-2 rounded-lg font-semibold transition ${
            balanceDue <= 0
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-blue-600 text-white hover:bg-blue-700"
          }`}
        >
          Add Payment
        </button>
      </div>

      {payments && payments.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">
                  Date
                </th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody>
              {payments.map((payment) => (
                <tr key={payment.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4 text-gray-800">
                    {formatDate(payment.paymentDate)}
                  </td>
                  <td className="text-right py-4 px-4 font-semibold text-green-600">
                    {formatCurrency(payment.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-gray-500 text-center py-8">No payments recorded yet</p>
      )}

      {isModalOpen && (
        <AddPaymentModal
          invoiceId={invoiceId}
          balanceDue={balanceDue}
          onClose={() => setIsModalOpen(false)}
          onPaymentAdded={onPaymentAdded}
        />
      )}
    </div>
  );
};

export default PaymentsSection;
