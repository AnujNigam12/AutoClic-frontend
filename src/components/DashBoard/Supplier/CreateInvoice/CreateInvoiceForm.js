import { FaCloudUploadAlt } from "react-icons/fa";

export default function CreateInvoiceForm() {
  return (
    <div className="text-black p-6 md:p-10">
      {/* Header */}
      <div>
        <h2 className="text-xl font-semibold">Create Invoice</h2>
        <p className="text-gray-500 text-sm mt-1">
          Fill in the details to create a new invoice
        </p>
      </div>

      {/* Form */}
      <div className="mt-8 space-y-6">

        {/* Purchase Order */}
        <div>
          <label className="block text-sm font-medium mb-2">Purchase Order*</label>
          <div className="relative">
            <select className="w-full border border-[#EB9000] rounded-lg p-3 text-sm focus:outline-none">
              <option>Select a PO</option>
            </select>
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">⌄</span>
          </div>
        </div>

        {/* Invoice Number */}
        <div>
          <label className="block text-sm font-medium mb-2">Invoice Number*</label>
          <input
            className="w-full border border-[#EB9000] rounded-lg p-3 text-sm focus:outline-none"
            defaultValue="INV-2025-001"
          />
        </div>

        {/* Invoice Date */}
        <div>
          <label className="block text-sm font-medium mb-2">Invoice Date*</label>
          <div className="relative">
            <input
              type="text"
              placeholder="Pick Up Date"
              className="w-full border border-[#EB9000] rounded-lg p-3 text-sm focus:outline-none"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600">📅</span>
          </div>
        </div>

        {/* Amount + Tax */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">Amount (USD)*</label>
            <div className="relative">
              <input
                type="number"
                placeholder="0.00"
                className="w-full border border-[#EB9000] rounded-lg p-3 text-sm focus:outline-none"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">↕</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Tax (10%)</label>
            <div className="relative">
              <input
                type="number"
                placeholder="0.00"
                className="w-full border border-[#EB9000] rounded-lg p-3 text-sm focus:outline-none"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">↕</span>
            </div>
          </div>
        </div>

        {/* Upload Box */}
        <div>
          <label className="block text-sm font-medium mb-2">Upload Invoice Document</label>

          <div className="border-2 border-dashed border-[#EB9000] rounded-lg p-6 flex flex-col items-center text-center bg-gray-50">
            <span className="text-4xl text-gray-400"><FaCloudUploadAlt className="w-10 h-10 text-gray-400" /></span>

            <p className="text-gray-600 text-sm mt-3">
              Drop files here or click to upload <br />
              PDF, DOC, Image up to 10MB
            </p>

            <button className="mt-4 bg-[#EB9000] text-white px-4 py-2 rounded-md text-sm hover:bg-yellow-600">
              Browse Files
            </button>
          </div>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-medium mb-2">Notes</label>
          <textarea
            className="w-full rounded-lg p-3 bg-gray-100 text-sm focus:outline-none"
            rows={4}
            placeholder="Add any additional notes......"
          ></textarea>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-4 pt-4">
          <button className="px-5 py-2 border rounded-lg hover:bg-gray-100 text-sm">
            Generate PDF
          </button>

          <button className="px-5 py-2 bg-[#EB9000] text-white rounded-lg text-sm hover:bg-yellow-600">
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}
