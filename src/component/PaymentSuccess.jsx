import React from "react";
import { Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import { useSearchParams } from "react-router-dom";

const PaymentSuccess = () => {
    const [searchParams] = useSearchParams();
  const ref = searchParams.get("reference");
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-green-50 text-center px-4">
      <CheckCircle size={80} className="text-green-500 mb-4" />
      <h1 className="text-3xl font-bold text-green-700 mb-2">
        Payment Successful!
      </h1>
      
      <p className="text-gray-600 mb-6">
        Thank you for your purchase. Your payment has been processed
        successfully.
      </p>
       <p className="text-gray-600 mb-6">
        Reference ID: <strong>{ref}</strong>
      </p>

      <Link
        to="/"
        className="inline-block px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
      >
        Continue Shopping
      </Link>
    </div>
  );
};

export default PaymentSuccess;
