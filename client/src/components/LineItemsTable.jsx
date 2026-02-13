import React from "react";

const LineItemsTable = ({ lineItems }) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-8 mb-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Line Items</h2>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-gray-200">
              <th className="text-left py-3 px-4 font-semibold text-gray-700">
                Description
              </th>
              <th className="text-right py-3 px-4 font-semibold text-gray-700">
                Quantity
              </th>
              <th className="text-right py-3 px-4 font-semibold text-gray-700">
                Unit Price
              </th>
              <th className="text-right py-3 px-4 font-semibold text-gray-700">
                Line Total
              </th>
            </tr>
          </thead>
          <tbody>
            {lineItems.map((item) => (
              <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-4 px-4 text-gray-800">{item.description}</td>
                <td className="text-right py-4 px-4 text-gray-800">{item.quantity}</td>
                <td className="text-right py-4 px-4 text-gray-800">
                  {formatCurrency(item.unitPrice)}
                </td>
                <td className="text-right py-4 px-4 font-semibold text-gray-800">
                  {formatCurrency(item.lineTotal)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LineItemsTable;
