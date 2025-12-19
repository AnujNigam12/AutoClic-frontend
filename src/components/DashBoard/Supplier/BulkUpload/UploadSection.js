"use client";
import Link from "next/link";
import { useState, useRef } from "react";
import { FaFileCsv, FaFileExcel, FaCloudUploadAlt } from "react-icons/fa";

export default function UploadSection() {
    const [file, setFile] = useState(null);
    const fileInputRef = useRef(null);

    const openFilePicker = () => {
        if (fileInputRef.current) {
            fileInputRef.current.click(); // opens file dialog
        }
    };

    const handleFileUpload = (e) => {
        setFile(e.target.files[0]);
    };

    return (
        <div className="p-6 md:p-6 space-y-10 text-black">
            {/* Step 1 */}
            <div className="bg-white shadow-md p-6 rounded-xl">
                <h2 className="text-xl font-semibold">Step 1: Download Template</h2>
                <p className="text-gray-600 mt-1">
                    Download the standard template file and fill in your product details.
                </p>

                <div className="flex flex-col md:flex-row items-center gap-4 mt-6">
                    <button className="flex items-center gap-2 bg-white border border-yellow-500 text-gray-800 px-6 py-3 rounded-lg font-medium hover:bg-gray-50">
                        <FaFileCsv className="text-gray-600 text-xl" />
                        Download CSV Template
                    </button>

                    <button className="flex items-center gap-2 bg-white border border-yellow-500 text-gray-800 px-6 py-3 rounded-lg font-medium hover:bg-gray-50">
                        <FaFileExcel className="text-gray-600 text-xl" />
                        Download Excel Template
                    </button>
                </div>

                {/* File Requirements Box */}
                <div className="bg-[#00000012] p-4 rounded-lg mt-6 text-sm border border-gray-400">
                    <p className="font-semibold mb-2">File Requirements:</p>
                    <ul className="list-disc ml-5 space-y-1 text-gray-700">
                        <li>Accepted formats: .csv, .xlsx</li>
                        <li>Max file size: 10 MB</li>
                        <li>Required fields: Name, SKU, Category, Price, Stock</li>
                    </ul>
                </div>
            </div>

            {/* Step 2 */}
            <div className="bg-white shadow-md p-6 rounded-xl">
                <h2 className="text-xl font-semibold">Step 2: Upload Your File</h2>
                <p className="text-gray-600 mt-1">
                    Upload your completed template file for validation.
                </p>

                {/* Upload area */}
                <div className="mt-6 border-2 border-dashed border-[#EB9000] rounded-xl p-10 flex flex-col items-center justify-center hover:bg-gray-50">
                    <FaCloudUploadAlt className="text-5xl text-gray-500 mb-2" />

                    <p className="text-gray-600 text-center">
                        Drop files here or click to upload <br />
                        <span className="text-sm">
                            Supports .csv and .xlsx files up to 10 MB
                        </span>
                    </p>

                    {/* Hidden Input */}
                    <input
                        ref={fileInputRef}
                        type="file"
                        className="hidden"
                        accept=".csv, .xlsx"
                        onChange={handleFileUpload}
                    />

                    {/* Button that opens the file picker */}
                    <button
                        onClick={openFilePicker}
                        className="mt-4 bg-[#EB9000] text-white px-6 py-3 rounded-lg font-medium hover:bg-yellow-600"
                    >
                        Browse Files
                    </button>
                </div>

                {/* Selected file name */}
                {file && (
                    <p className="mt-3 text-gray-700 font-medium">Selected: {file.name}</p>
                )}

                {/* Upload Button */}
                <div className="flex justify-end mt-6">
                    <Link href='/dashboard/Supplier/bulkHistory'>
                    <button className="bg-[#EB9000] text-white px-6 py-3 rounded-lg font-medium hover:bg-yellow-600">
                        Upload
                    </button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
