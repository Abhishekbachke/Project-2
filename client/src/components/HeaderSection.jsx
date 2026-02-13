import React from "react";

const HeaderSection = ({ invoice }) => {
  const getStatusColor = (status) => {
    return status === "PAID"
      ? "bg-green-100 text-green-800"
      : "bg-yellow-100 text-yellow-800";
  };

  const getStatusText = (status) => {
    return status === "PAID" ? "PAID" : "DRAFT";
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-8 mb-6">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Invoice #{invoice.invoiceNumber}
          </h1>
          <p className="text-xl text-gray-600">{invoice.customerName}</p>
        </div>
        <div className={`px-4 py-2 rounded-full font-semibold ${getStatusColor(invoice.status)}`}>
          {getStatusText(invoice.status)}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-8">
        <div>
          <div className="mb-6">
            <p className="text-sm font-semibold text-gray-500 uppercase">Issue Date</p>
            <p className="text-lg text-gray-800">{formatDate(invoice.issueDate)}</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-500 uppercase">Due Date</p>
            <p className="text-lg text-gray-800">{formatDate(invoice.dueDate)}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm font-semibold text-gray-500 uppercase">Invoice ID</p>
          <p className="text-lg text-gray-800">{invoice.id}</p>
        </div>
      </div>
    </div>
  );
};

export default HeaderSection;
