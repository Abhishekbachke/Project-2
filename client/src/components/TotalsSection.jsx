import React from "react";

const TotalsSection = ({ total, amountPaid, balanceDue }) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-8 mb-6">
      <div className="flex justify-end">
        <div className="w-full md:w-1/3">
          <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-200">
            <span className="text-gray-700 font-semibold">Total:</span>
            <span className="text-lg font-bold text-gray-800">
              {formatCurrency(total)}
            </span>
          </div>
          <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-200">
            <span className="text-gray-700 font-semibold">Amount Paid:</span>
            <span className="text-lg font-bold text-green-600">
              {formatCurrency(amountPaid)}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-700 font-semibold">Balance Due:</span>
            <span
              className={`text-lg font-bold ${
                balanceDue > 0 ? "text-red-600" : "text-green-600"
              }`}
            >
              {formatCurrency(balanceDue)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TotalsSection;
