import { FaCloudUploadAlt } from "react-icons/fa";

export default function CompanyInfo() {
  return (
    <div className="w-250 mx-auto p-6 rounded-lg text-black mt-15 mb-10">

      {/* -------------------- COMPANY INFORMATION -------------------- */}
      <h2 className="text-2xl font-semibold text-gray-900 mb-6">
        Company Information
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

        {/* Company Name */}
        <div>
          <label className="block text-sm mb-1">Company Name</label>
          <input
            type="text"
            placeholder="Auto Edge Solutions Ltd"
            className="w-full border border-orange-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-orange-400 outline-none"
          />
        </div>

        {/* Business Type */}
        <div className="relative w-full">
          <label className="block text-sm mb-1">Business Type</label>
          <select
            className="w-full border border-orange-300 rounded-md px-3 py-2 bg-white 
               focus:ring-2 focus:ring-orange-400 outline-none appearance-none"
          >
            <option>Retailer</option>
            <option>Wholesaler</option>
            <option>Manufacturer</option>
          </select>

          {/* SVG Arrow */}
          <svg
            className="absolute right-6 top-2/3 -translate-y-1/2 w-5 h-5 pointer-events-none text-gray-800"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>

        {/* Registration Number */}
        <div>
          <label className="block text-sm mb-1">Registration Number</label>
          <input
            type="text"
            placeholder="REG123456789"
            className="w-full border border-orange-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-orange-400 outline-none"
          />
        </div>

        {/* GST/VAT ID */}
        <div>
          <label className="block text-sm mb-1">GST/VAT ID</label>
          <input
            type="text"
            placeholder="GST29ABCDE1234F1Z5"
            className="w-full border border-orange-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-orange-400 outline-none"
          />
        </div>
      </div>

      <hr className="my-8 border-[#EB9000]" />

      {/* -------------------- COMPANY ADDRESS -------------------- */}
      <h2 className="text-2xl font-semibold text-gray-900 mb-6">
        Company Address
      </h2>

      <div className="grid grid-cols-1 gap-6">

        {/* Street Address */}
        <div>
          <label className="block text-sm mb-1">Street Address</label>
          <input
            type="text"
            placeholder="123 Industrial Avenue"
            className="w-full border border-orange-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-orange-400 outline-none"
          />
        </div>

        {/* City + Postal */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm mb-1">City</label>
            <input
              type="text"
              placeholder="Birmingham"
              className="w-full border border-orange-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-orange-400 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Postal</label>
            <input
              type="text"
              placeholder="B1 1AA"
              className="w-full border border-orange-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-orange-400 outline-none"
            />
          </div>
        </div>

        {/* Country */}
        <div className="relative w-full">
          <label className="block text-sm mb-1">Country</label>
          <select
            className="w-full border border-orange-300 rounded-md px-3 py-2 bg-white 
               focus:ring-2 focus:ring-orange-400 outline-none appearance-none"
          >
            <option>United Kingdom</option>
            <option>United States</option>
            <option>Canada</option>
          </select>

          {/* SVG Arrow */}
          <svg
            className="absolute right-6 top-2/3 -translate-y-1/2 w-5 h-5 pointer-events-none text-gray-800"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {/* -------------------- FILE UPLOAD -------------------- */}
      <div className="mt-8">
        <label className="block text-sm mb-2">Upload Trade Documents</label>
        <div className="border-2 border-dashed border-orange-300 rounded-lg py-10 text-center cursor-pointer hover:border-orange-400 transition">
          <div className="text-gray-600">
            <FaCloudUploadAlt className="mx-auto w-10 h-10 text-gray-500" />
            <p className="font-medium mb-1">Drop files here or click to upload</p>
            <p className="text-sm">PDF, JPG up to 10MB</p>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="text-right mt-8">
        <button className="bg-[#EB9000] hover:bg-orange-600 text-white font-medium px-6 py-3 rounded-md">
          Save
        </button>
      </div>
    </div>
  );
}
