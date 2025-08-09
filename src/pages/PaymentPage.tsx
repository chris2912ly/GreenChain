import React from 'react';

const PaymentPage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white p-8">
      <h1 className="text-4xl font-bold mb-6">Payment Page</h1>
      <p>This is a demo payment page. No real payment processed.</p>
      <button
        className="mt-6 px-6 py-3 bg-green-500 rounded-lg hover:bg-green-600 transition"
        onClick={() => alert('Payment confirmed!')}
      >
        Confirm Payment
      </button>
    </div>
  );
};

export default PaymentPage;
