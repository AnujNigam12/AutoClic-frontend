"use client";

import { useState } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { FaCloudUploadAlt } from "react-icons/fa";
import { ArrowUpTrayIcon } from "@heroicons/react/24/outline";

export default function CompanyInfoForm() {
    const fields = [
        "Company Registration Certificate",
        "VST/GST Certificate",
        "Tax ID Proof",
        "Business License",
        "Additional Certificate (ISC,etc,) - (optional)",
    ];

    return (
        <div className="text-black">
            <div className="mx-auto p-6 ">
                <h2 className="text-2xl font-semibold my-6">Company Information</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                    {/* Company Name */}
                    <div className="flex flex-col">
                        <label className="text-sm mb-1">Company Name</label>
                        <input
                            type="text"
                            placeholder="Auto Edge Solutions Ltd"
                            className="border border-[#EB9000] rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#EB9000]"
                        />
                    </div>

                    {/* Business Type */}
                    <div className="flex flex-col">
                        <label className="text-sm mb-1">Business Type</label>
                        <div className="relative">
                            <select className="appearance-none border border-[#EB9000] rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-[#EB9000]">
                                <option>Manufacturer</option>
                            </select>
                            <ChevronDownIcon className="h-5 w-5 absolute right-3 top-2.5 text-gray-500" />
                        </div>
                    </div>

                    {/* Registration Number */}
                    <div className="flex flex-col">
                        <label className="text-sm mb-1">Registration Number</label>
                        <input
                            type="text"
                            placeholder="REG123456789"
                            className="border border-[#EB9000] rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#EB9000]"
                        />
                    </div>

                    {/* Established Year */}
                    <div className="flex flex-col">
                        <label className="text-sm mb-1">Established Year</label>
                        <div className="relative">
                            <select className="appearance-none border border-[#EB9000] rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-[#EB9000]">
                                <option>2018</option>
                            </select>
                            <ChevronDownIcon className="h-5 w-5 absolute right-3 top-2.5 text-gray-500" />
                        </div>
                    </div>
                </div>

                {/* Upload Logo */}
                <div className="mt-6">
                    <label className="text-sm mb-2 block">Upload Logo/Image</label>

                    <div
                        className="border-2 border-[#EB9000] border-dashed rounded-lg p-6 text-center cursor-pointer hover:border-[#EB9000] transition"
                    >
                        <div className="flex flex-col items-center justify-center">
                            <FaCloudUploadAlt className="mx-auto w-10 h-10 text-gray-500" />

                            <p className="text-gray-500 text-sm">
                                Drop logo/image here or click to upload <br />
                                <span className="text-xs">PDF, JPG up to 10MB</span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <hr className="my-8 border-[#EB9000]" />

            <div className="mx-auto p-6">
                <h2 className="text-2xl font-semibold mb-6">Company Information</h2>

                <div className="space-y-6">
                    {fields.map((label, i) => (
                        <div key={i}>
                            <label className="text-base font-medium mb-2 block">{label}</label>

                            <div className="relative border-2 border-dashed border-amber-400 rounded-xl p-4 flex items-center justify-between cursor-pointer hover:border-blue-400 transition">

                                <p className="text-gray-500 text-sm">
                                    Upload document (PDF, JPG, PNG)
                                </p>

                                <ArrowUpTrayIcon className="w-6 h-6 text-gray-500" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <hr className="my-8 border-[#EB9000]" />

            <div className="mx-auto p-6">
                <h2 className="text-2xl font-semibold mb-6">Company Address</h2>

                {/* Street Address */}
                <div className="mb-6">
                    <label className="block text-base font-medium mb-2">Street Address</label>
                    <input
                        type="text"
                        placeholder="123 Industrial Avenue"
                        className="w-full border rounded-lg px-4 py-3 border-orange-300 focus:outline-none focus:ring-2 focus:ring-[orange-300]"
                    />
                </div>

                {/* City + Postal */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div>
                        <label className="block text-base font-medium mb-2">City</label>
                        <input
                            type="text"
                            placeholder="Birmingham"
                            className="w-full border rounded-lg px-4 py-3 border-orange-300 focus:outline-none focus:ring-2 focus:ring-[orange-300]"
                        />
                    </div>

                    <div>
                        <label className="block text-base font-medium mb-2">Postal</label>
                        <input
                            type="text"
                            placeholder="B1 1AA"
                            className="w-full border rounded-lg px-4 py-3 border-orange-300 focus:outline-none focus:ring-2 focus:ring-[orange-300]"
                        />
                    </div>
                </div>

                {/* Country */}
                <div>
                    <label className="block text-base font-medium mb-2">Country</label>

                    <div className="relative">
                        <select className="border rounded-lg px-4 py-3 w-full border-orange-300 appearance-none focus:outline-none focus:ring-2 focus:ring-[orange-300]">
                            <option>United Kingdom</option>
                        </select>

                        <ChevronDownIcon className="w-5 h-5 absolute right-4 top-3.5 text-gray-600 pointer-events-none" />
                    </div>
                </div>
            </div>

            <hr className="my-8 border-[#EB9000]" />

            <div className="mx-auto p-6">
                <h2 className="text-2xl font-bold mb-6">Contact Person Details</h2>

                <form className="space-y-6">
                    {/* Contact Person */}
                    <div>
                        <label className="block font-semibold mb-2">Contact Person</label>
                        <input
                            type="text"
                            placeholder="John Mark"
                            className="w-full border border-amber-400 rounded-md px-4 py-3 focus:ring-2 focus:ring-amber-500 focus:outline-none"
                        />
                    </div>

                    {/* Email Address */}
                    <div>
                        <label className="block font-semibold mb-2">Email Address</label>
                        <input
                            type="email"
                            placeholder="john.mark@globalmfg.com"
                            className="w-full border border-amber-400 rounded-md px-4 py-3 focus:ring-2 focus:ring-amber-500 focus:outline-none"
                        />
                    </div>

                    {/* Phone Number */}
                    <div>
                        <label className="block font-semibold mb-2">Phone Number</label>
                        <input
                            type="tel"
                            placeholder="+1 (555) 123-4567"
                            className="w-full border border-amber-400 rounded-md px-4 py-3 focus:ring-2 focus:ring-amber-500 focus:outline-none"
                        />
                    </div>

                    {/* Business Hours */}
                    <div>
                        <label className="block font-semibold mb-2">Business Hours</label>

                        <div className="relative">
                            <select className="border rounded-lg px-4 py-3 w-full border-orange-300 appearance-none focus:outline-none focus:ring-2 focus:ring-[orange-300] cursor-pointer">
                                <option>Mon–Fri, 9:00 AM – 6:00 PM EST</option>
                                <option>Mon–Fri, 8:00 AM – 5:00 PM EST</option>
                                <option>24/7 Support</option>
                            </select>

                            <ChevronDownIcon className="w-5 h-5 absolute right-4 top-3.5 text-gray-600 pointer-events-none" />
                        </div>
                    </div>

                    {/* Save Button */}
                    <div className="pt-4">
                        <button
                            type="submit"
                            className="bg-amber-500 ml-[90%] text-white font-semibold px-8 py-3 rounded-md hover:bg-amber-600 transition-all"
                        >
                            Save
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
