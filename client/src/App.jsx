import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import InvoiceDetails from "./pages/InvoiceDetails";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <nav className="bg-white shadow-md">
          <div className="max-w-4xl mx-auto px-4 py-4">
            <Link to="/" className="text-2xl font-bold text-blue-600">
              Invoice App
            </Link>
          </div>
        </nav>

        <Routes>
          <Route path="/invoices/:id" element={<InvoiceDetails />} />
          <Route
            path="/"
            element={
              <div className="max-w-4xl mx-auto px-4 py-16">
                <div className="bg-white rounded-lg shadow-md p-8 text-center">
                  <h1 className="text-3xl font-bold text-gray-800 mb-4">
                    Welcome to Invoice App
                  </h1>
                  <p className="text-gray-600 mb-6">
                    Navigate to an invoice to view its details and manage payments.
                  </p>
                  <p className="text-gray-500">
                    Example: <code className="bg-gray-100 px-2 py-1 rounded">/invoices/1</code>
                  </p>
                </div>
              </div>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
