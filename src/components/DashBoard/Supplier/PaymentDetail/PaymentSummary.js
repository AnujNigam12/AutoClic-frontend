"use client";

export default function PaymentSummary() {
  return (
    <div className="p-6 md:p-10 text-black">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Payment Summary</h2>
          <p className="text-sm text-gray-600">TXN-2025-10001</p>
        </div>

        <span className="px-3 py-1 text-sm rounded-full bg-green-100 text-green-700">
          Paid
        </span>
      </div>

      {/* Grid Details */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <p className="text-gray-500 text-sm">Transaction ID</p>
          <p className="font-semibold text-indigo-600 cursor-pointer">
            TXN-2025-10001
          </p>
        </div>

        <div>
          <p className="text-gray-500 text-sm">Amount</p>
          <p className="font-semibold">$15,750.00</p>
        </div>

        <div>
          <p className="text-gray-500 text-sm">Invoice Number</p>
          <p className="font-semibold">INV-2025-001</p>
        </div>

        <div>
          <p className="text-gray-500 text-sm">Payment Date</p>
          <p className="font-semibold">November 10, 2025</p>
        </div>

        <div>
          <p className="text-gray-500 text-sm">Buyer Name</p>
          <p className="font-semibold">Acme Corp</p>
        </div>

        <div>
          <p className="text-gray-500 text-sm">Payment Mode</p>
          <p className="font-semibold">Bank Transfer</p>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-[#EB9000] my-6"></div>

      {/* Additional Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <p className="text-gray-500 text-sm">Linked PO Number</p>
          <p className="font-semibold">PO-45678</p>
        </div>

        <div>
          <p className="text-gray-500 text-sm">Reference No / Bank ID</p>
          <p className="font-semibold">BNK-REF-789456</p>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-[#EB9000] my-6"></div>

      {/* Notes */}
      <p className="text-lg font-semibold mb-2">Note or Remarks</p>
      <div className="bg-gray-100 p-4 rounded-lg text-gray-700">
        Payment received successfully via wire transfer
      </div>

      {/* Divider */}
      <div className="border-t border-[#EB9000] my-6"></div>

      {/* Footer Buttons */}
      <div className="flex justify-end gap-4 mt-8">
        <button className="px-5 py-2 rounded-lg border bg-gray-100 hover:bg-gray-200">
          Cancel
        </button>

        <button className="px-5 py-2 rounded-lg bg-[#EB9000] text-white hover:bg-orange-600">
          Download Receipt
        </button>
      </div>
    </div>
  );
}
