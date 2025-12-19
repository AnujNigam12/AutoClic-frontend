"use client";
import { useState } from "react";
import { FaPlus, FaCloudUploadAlt, FaItalic } from "react-icons/fa";
import { HiOutlineNumberedList } from "react-icons/hi2";
import { MdOutlineFormatListBulleted } from "react-icons/md";
import { ChevronDownIcon } from "@heroicons/react/24/outline";

export default function ProductForm() {
  const [activeTab, setActiveTab] = useState("description");
  return (
    <div className="p-6 space-y-8 text-black">
      {/* Product Information */}
      <div className="bg-white shadow-md rounded-xl p-6 space-y-6">
        <h2 className="text-xl font-semibold">Product Information</h2>
        <p className="text-sm text-gray-500">Basic details about your product</p>

        {/* Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Product Name */}
          <div className="md:col-span-2">
            <label className="text-sm font-semibold">Product Name*</label>
            <input
              type="text"
              placeholder="e.g., Brake Pad Set for Honda City"
              className="w-full mt-1 border border-[#EB9000] rounded-lg p-3 focus:ring-2 focus:ring-yellow-500 outline-none"
            />
          </div>

          {/* SKU */}
          <div>
            <label className="text-sm font-semibold">SKU / Product Code*</label>
            <input
              type="text"
              placeholder="e.g., HON-BRK-001"
              className="w-full mt-1 border border-[#EB9000] rounded-lg p-3 focus:ring-2 focus:ring-yellow-500 outline-none"
            />
          </div>

          {/* Category */}
          <div>
            <label className="text-sm font-semibold">Category</label>
            <div className="relative">
                    <select className="border rounded-lg p-3 w-full border-[#EB9000] appearance-none focus:outline-none focus:ring-2 focus:ring-[orange-300] cursor-pointer">
                        <option>All Categories</option>
                        <option>Engine & Transmission</option>
                        <option>Electrical Components</option>
                        <option>Brakes & Suspension</option>
                        <option>Accessories</option>
                        <option>Body Parts</option>
                        <option>Tools & Equipment</option>
                    </select>

                    <ChevronDownIcon className="w-5 h-5 absolute right-5 top-3 text-gray-600 pointer-events-none" />
                </div>
          </div>

          {/* Vehicle Compatibility */}
          <div className="md:col-span-2">
            <label className="text-sm font-semibold">Vehicle Compatibility*</label>
            <div className="relative">
                    <select className="border rounded-lg p-3 w-full border-[#EB9000] appearance-none focus:outline-none focus:ring-2 focus:ring-[orange-300] cursor-pointer">
                        <option>All Categories</option>
                        <option>Engine & Transmission</option>
                        <option>Electrical Components</option>
                        <option>Brakes & Suspension</option>
                        <option>Accessories</option>
                        <option>Body Parts</option>
                        <option>Tools & Equipment</option>
                    </select>

                    <FaPlus className="w-5 h-5 absolute right-5 top-3 text-gray-600 pointer-events-none" />
                </div>
            <p className="text-sm text-gray-500 mt-1">
              Press Enter or click + to add. Selected: 0 vehicle(s)
            </p>
          </div>
        </div>
      </div>

      {/* Pricing & Inventory */}
      <div className="bg-white shadow-md rounded-xl p-6 space-y-6">
        <h2 className="text-xl font-semibold">Pricing & Inventory</h2>
        <p className="text-sm text-gray-500">Set pricing and manage stock levels</p>

        {/* Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Price */}
          <div>
            <label className="text-sm font-semibold">Price*</label>
            <input
              type="number"
              defaultValue="0.00"
              className="w-full mt-1 border border-[#EB9000] rounded-lg p-3 focus:ring-2 focus:ring-yellow-500 outline-none"
            />
          </div>

          {/* Discount */}
          <div>
            <label className="text-sm font-semibold">Discount (%)</label>
            <input
              type="number"
              placeholder="Select currency"
              className="w-full mt-1 border border-[#EB9000] rounded-lg p-3 focus:ring-2 focus:ring-yellow-500 outline-none"
            />
          </div>

          {/* Stock Quantity */}
          <div className="md:col-span-2">
            <label className="text-sm font-semibold">Stock Quantity</label>
            <input
              type="number"
              defaultValue="0"
              className="w-full mt-1 border border-[#EB9000] rounded-lg p-3 focus:ring-2 focus:ring-yellow-500 outline-none"
            />
          </div>
        </div>

        {/* Toggles */}
        <div className="space-y-4">
          {/* Low Stock */}
          <div className="bg-gray-100 p-4 rounded-lg flex justify-between items-center">
            <div>
              <h4 className="font-semibold text-sm">Low Stock</h4>
              <p className="text-xs text-gray-500">Get notified when stock runs low</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
                <input
                                                type="checkbox"
                                                className="sr-only peer"
                                            />
                                            <div
                                                className="
          w-10 h-5 bg-gray-300 rounded-full 
          peer-focus:ring-2 peer-focus:ring-orange-300
          peer-checked:bg-orange-500
          transition-all duration-300
          relative
        "
                                            >
                                                {/* circle */}
                                                <span
                                                    className="
            absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full 
            shadow-md transition-all duration-300
            peer-checked:translate-x-5
          "
                                                ></span>
                                            </div>
            </label>
          </div>

          {/* Product Status */}
          <div className="bg-gray-100 p-4 rounded-lg flex justify-between items-center">
            <div>
              <h4 className="font-semibold text-sm">Product Status</h4>
              <p className="text-xs text-gray-500">Inactive - Hidden from buyers</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
                <input
                                                type="checkbox"
                                                className="sr-only peer"
                                            />
                                            <div
                                                className="
          w-10 h-5 bg-gray-300 rounded-full 
          peer-focus:ring-2 peer-focus:ring-orange-300
          peer-checked:bg-orange-500
          transition-all duration-300
          relative
        "
                                            >
                                                {/* circle */}
                                                <span
                                                    className="
            absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full 
            shadow-md transition-all duration-300
            peer-checked:translate-x-5
          "
                                                ></span>
                                            </div>
            </label>
          </div>
        </div>
      </div>

      {/* Product Images */}
      <div className="bg-white shadow-md rounded-xl p-6 space-y-3">
        <h2 className="text-xl font-semibold">Product Images</h2>
        <p className="text-sm text-gray-500">
          Upload high-quality images of your product
        </p>

        <div className="border-2 border-dashed border-yellow-500 rounded-xl p-8 flex flex-col justify-center items-center text-center bg-gray-50">
          <FaCloudUploadAlt className="w-10 h-10 text-gray-400" />

          <p className="mt-2 text-gray-600">
            Drop files here or click to upload
          </p>
          <p className="text-sm text-gray-500">PDF, JPG up to 10MB</p>

          <button className="mt-4 bg-[#EB9000] text-white px-6 py-2 rounded-lg">
            Browse Files
          </button>

          <p className="text-xs text-gray-400 mt-4">
            Upload up to 5 images. Recommended size: 1200x1200px
          </p>
        </div>
      </div>

      {/* Product Description */}
      <div className="bg-white shadow-md rounded-xl p-6 space-y-6">
        <h2 className="text-xl font-semibold">Product Description</h2>
        <p className="text-sm text-gray-500">
          Upload high-quality images of your product
        </p>

        {/* Short Description */}
        <div>
          <label className="text-sm font-semibold">Short Description</label>
          <input
            type="text"
            placeholder="e.g., High-performance brake pad set with anti-squeal coating."
            className="w-full mt-2 bg-gray-100 border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-yellow-500 outline-none"
          />
          <p className="text-xs text-gray-500 mt-1">
            A brief one-line about the product
          </p>
        </div>

        {/* Detailed Description */}
        <div>
          <label className="text-sm font-semibold">Detailed Description</label>

          {/* Tabs */}
          <div className="flex gap-2 mt-2 bg-gray-300 w-100 px-8 py-2 rounded-xl">
            {["description", "specification", "features"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-1 text-sm rounded-lg font-semibold ${
                  activeTab === tab
                    && "bg-[#EB9000] text-white border-yellow-500"
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Editor */}
          <div className="border border-gray-300 bg-gray-300 rounded-lg mt-3">
            {/* Toolbar */}
            <div className="flex gap-4 border-b p-2 text-black">
              <button className="font-bold">B</button>
              <button className="italic"><FaItalic /></button>
              <span className="text-2xl">|</span>
              <button><HiOutlineNumberedList /></button>
              <button><MdOutlineFormatListBulleted />
</button>
              <span className="text-2xl">|</span>
              <button>🔗</button>
            </div>

            {/* Textarea */}
            <textarea
              rows={6}
              placeholder="e.g., High-performance brake pad set with anti-squeal coating."
              className="w-full p-3 outline-none bg-gray-300"
            ></textarea>

            <p className="text-gray-500 px-3 py-3 border-t">
              Supports: **bold**, *italic*, bullet lists, and [links](url)
            </p>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3 pt-4">
          <button className="px-5 py-2 border border-gray-400 rounded-lg">
            Save Draft
          </button>
          <button className="px-6 py-2 bg-[#EB9000] text-white rounded-lg">
            Publish Product
          </button>
        </div>
      </div>
    </div>
  );
}
