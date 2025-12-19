"use client";

import { FiDownload } from "react-icons/fi";
import { HiOutlineDocumentText } from "react-icons/hi";

export default function PaymentSummary() {
  return (
    <div className="p-8 text-black">

      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-xl font-semibold">Payment Summary</h2>
          <p className="text-sm text-gray-500 mt-1">CN-2025-002</p>
        </div>

        <span className="px-3 py-1 text-xs rounded-full bg-green-100 text-green-700">
          Paid
        </span>
      </div>

      {/* Top Information Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
        <div>
          <p className="text-sm text-gray-500">Credit Note No</p>
          <p className="text-blue-600 font-medium cursor-pointer hover:underline">
            CN-2025-001
          </p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Buyer Name</p>
          <p className="font-medium">Acme Corp</p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Linked Order No.</p>
          <p className="font-medium">ORD-98765</p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Date Issued</p>
          <p className="font-medium">October 28, 2025</p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Linked Invoice No.</p>
          <p className="font-medium">INV-2025-001</p>
        </div>
      </div>

      {/* Divider */}
      <hr className="my-8 border-orange-300" />

      {/* Refund Details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <p className="text-sm text-gray-500">Refund Amount</p>
          <p className="text-xl font-semibold">$3,150.00</p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Refund Reason</p>
          <p className="font-medium">Return</p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Refund Type</p>
          <span className="inline-block px-3 py-1 text-xs bg-blue-100 text-blue-600 rounded-md">
            Partial
          </span>
        </div>

        <div>
          <p className="text-sm text-gray-500">Refund Mode</p>
          <p className="font-medium">Bank Transfer</p>
        </div>
      </div>

      {/* Divider */}
      <hr className="my-8 border-orange-300" />

      {/* Supporting Documents */}
      <div className="mt-10">
        <h3 className="font-semibold mb-3">Supporting Documents</h3>

        <div className="flex justify-between items-center bg-gray-100 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <HiOutlineDocumentText className="text-2xl text-gray-600" />
            <p className="font-medium">return-invoice-001.pdf</p>
          </div>

          <button className="text-gray-600 hover:text-gray-900">
            <FiDownload className="text-xl" />
          </button>
        </div>
      </div>

      {/* Divider */}
      <hr className="my-8 border-orange-300" />

      {/* Notes */}
      <div className="mt-10">
        <h3 className="font-semibold mb-3">Note or Remarks</h3>
        <div className="bg-gray-100 p-4 rounded-md text-gray-700 text-sm">
          Product return – 20% of order value. Quality issues reported.
        </div>
      </div>

      {/* Divider */}
      <hr className="my-8 border-orange-300" />

      {/* Buttons */}
      <div className="flex justify-end gap-4 mt-10">
        <button className="px-6 py-3 rounded-md border border-gray-300 hover:bg-gray-100">
          Cancel
        </button>

        <button className="flex items-center gap-2 bg-[#EB9000] hover:bg-orange-600 text-white px-6 py-3 rounded-md">
          Download PDF <FiDownload />
        </button>
      </div>
    </div>
  );
}
