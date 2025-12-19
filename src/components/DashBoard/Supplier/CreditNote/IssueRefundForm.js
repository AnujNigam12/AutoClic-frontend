"use client";

import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import { FaCloudUploadAlt } from "react-icons/fa";

export default function IssueRefundForm() {
  const [files, setFiles] = useState([]);

  const handleFileChange = (event) => {
    setFiles([...event.target.files]);
  };

  return (
    <div className="p-8 text-black">

      {/* Title */}
      <h2 className="text-2xl font-semibold">Issue Refund / Create Credit Note</h2>
      <p className="text-gray-500 text-sm mt-1">
        Fill in the details to create a new refund record
      </p>

      {/* Form Fields */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">

        {/* Buyer Name */}
        <div className="col-span-2">
          <label className="text-sm font-medium">Buyer Name*</label>
          <div className="relative">
            <select className="w-full mt-1 border border-orange-300 rounded-md px-3 py-2 appearance-none focus:ring-2 focus:ring-orange-500 outline-none">
              <option>Select Buyer</option>
              <option>Auto Parts Co.</option>
              <option>Euro Car Parts</option>
              <option>Global Auto Supply</option>
              <option>Quality Motors</option>
            </select>

            <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600" />
          </div>
        </div>

        {/* Refund Reason */}
        <div>
          <label className="text-sm font-medium">Refund Reason*</label>
          <div className="relative">
            <select className="w-full mt-1 border border-orange-300 rounded-md px-3 py-2 appearance-none focus:ring-2 focus:ring-orange-500 outline-none">
              <option>Select Reason</option>
              <option>Return</option>
              <option>Cancellation</option>
              <option>Price Adjustment</option>
              <option>Other</option>
            </select>
            <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600" />
          </div>
        </div>

        {/* Refund Type */}
        <div>
          <label className="text-sm font-medium">Refund Type*</label>
          <div className="relative">
            <select className="w-full mt-1 border border-orange-300 rounded-md px-3 py-2 appearance-none focus:ring-2 focus:ring-orange-500 outline-none">
              <option>Select Type</option>
              <option>Partial</option>
              <option>Full</option>
            </select>
            <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600" />
          </div>
        </div>

        {/* Refund Mode */}
        <div>
          <label className="text-sm font-medium">Refund Mode*</label>
          <div className="relative">
            <select className="w-full mt-1 border border-orange-300 rounded-md px-3 py-2 appearance-none focus:ring-2 focus:ring-orange-500 outline-none">
              <option>Select Mode</option>
              <option>Bank Transfer</option>
              <option>Credit Card</option>
              <option>UPI</option>
              <option>Cheque</option>
            </select>
            <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600" />
          </div>
        </div>

        {/* Refund Date */}
        <div>
          <label className="text-sm font-medium">Refund Date*</label>
          <input
            type="date"
            className="w-full mt-1 border border-orange-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-orange-500 outline-none"
          />
        </div>

      </div>

      {/* Notes */}
      <div className="mt-8">
        <label className="text-sm font-medium">Notes / Remarks</label>
        <textarea
          rows="3"
          placeholder="Add any additional notes or details......"
          className="w-full mt-1 border border-orange-300 rounded-md px-3 py-3 focus:ring-2 focus:ring-orange-500 outline-none resize-none"
        />
      </div>

      {/* File Upload */}
      <div className="mt-10">
        <label className="text-sm font-medium">Attach Documents (optional)</label>

        <div className="mt-3 border-2 border-dashed border-orange-300 rounded-xl p-10 text-center">
          <FaCloudUploadAlt className="w-10 h-10 text-gray-500 mx-auto text-4xl" />

          <p className="text-gray-600 mt-2">
            Drop files here or click to upload
          </p>
          <p className="text-sm text-gray-500">
            PDF, DOC, Image up to 10MB
          </p>

          <label className="mt-4 inline-block bg-[#EB9000] hover:bg-orange-600 text-white px-5 py-2 rounded-md cursor-pointer">
            Browse Files
            <input
              type="file"
              multiple
              onChange={handleFileChange}
              className="hidden"
            />
          </label>
        </div>

        {/* File Preview */}
        {files.length > 0 && (
          <ul className="mt-4 text-sm text-gray-700">
            {files.map((file, index) => (
              <li key={index} className="mt-1">
                • {file.name}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-4 mt-10">
        <button className="px-6 py-3 rounded-md border border-gray-300 hover:bg-gray-100">
          Cancel
        </button>

        <button className="bg-[#EB9000] hover:bg-orange-600 text-white px-6 py-3 rounded-md">
          Submit Refund
        </button>
      </div>

    </div>
  );
}
