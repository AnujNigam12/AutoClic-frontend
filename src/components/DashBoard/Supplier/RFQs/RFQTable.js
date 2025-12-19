'use client'
import { useState } from "react";
import Link from "next/link";
import { FiSearch } from "react-icons/fi";
import { FiEye } from "react-icons/fi";
import { FiRotateCcw } from "react-icons/fi";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { IoIosArrowForward, IoIosArrowBack } from "react-icons/io";

export default function RFQTable() {
    const [selectedStatus, setSelectedStatus] = useState("");
    const [selectedBuyer, setSelectedBuyer] = useState("");
    const [selectedDate, setSelectedDate] = useState("");

    const rfqs = [
        {
            id: "RFQ-2025-001",
            buyer: "Marie Laurent",
            company: "AutoParts France",
            date: "2025-10-20 14:30",
            items: "3 Items",
            productPreview: "Pads Set, Oil Filter, Air...",
            status: "Accepted",
            statusColor: "bg-green-100 text-green-700",
        },
        {
            id: "RFQ-2025-002",
            buyer: "Jean Dupont",
            company: "QuickFix Motors",
            date: "2025-10-19 09:15",
            items: "5 Items",
            productPreview: "Spark plugs, Wiper Bl...",
            status: "Quoted",
            statusColor: "bg-yellow-100 text-yellow-700",
        },
        {
            id: "RFQ-2025-003",
            buyer: "Pierre Martin",
            company: "MegaMotors Ltd.",
            date: "2025-10-21 08:45",
            items: "2 Items",
            productPreview: "Transmission Fluid...",
            status: "New",
            statusColor: "bg-blue-100 text-blue-700",
        },
        {
            id: "RFQ-2025-004",
            buyer: "Sophie Bernard",
            company: "SpeedyParts Co.",
            date: "2025-09-15 16:20",
            items: "4 Items",
            productPreview: "Break Discs, Brake P...",
            status: "Closed",
            statusColor: "bg-gray-200 text-gray-700",
        },
        {
            id: "RFQ-2025-005",
            buyer: "Luc Moreau",
            company: "ProAuto Parts",
            date: "2025-08-30 13:45",
            items: "2 Items",
            productPreview: "Headlight Bulbs, Fog...",
            status: "Quoted",
            statusColor: "bg-yellow-100 text-yellow-700",
        },
    ];

    const filters = [
        { label: "All Status" },
        { label: "All Buyer" },
        { label: "Date (Newest First)" },
    ];

    return (
        <div className="max-w-6xl mx-auto p-4 md:p-6 text-black">
            {/* Heading */}
            <h2 className="text-3xl font-bold mb-2">Requests for Quotation (RFQs)</h2>
            <p className="text-gray-600 mb-6">
                View and manage quotation requests from buyers.
            </p>

            {/* Search Bar */}
            <div className="flex items-center gap-3 border border-amber-400 rounded-xl px-4 py-3 mb-4">
                <FiSearch className="text-gray-500 text-xl" />
                <input
                    type="text"
                    placeholder="Search by name or email"
                    className="w-full focus:outline-none"
                />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-35 mb-6">
                <div className="relative">
                    <select className="border rounded-lg px-4 py-1 w-[200%] border-orange-300 appearance-none focus:outline-none focus:ring-2 focus:ring-[orange-300] cursor-pointer">
                        <option>All Status</option>
                        <option>New</option>
                        <option>Quoted</option>
                        <option>Accepted</option>
                        <option>Closed</option>
                    </select>

                    <ChevronDownIcon className="w-5 h-5 absolute -right-20 top-1.5 text-gray-600 pointer-events-none" />
                </div>
                
                <div className="relative">
                    <select className="border rounded-lg px-4 py-1 w-[150%] border-orange-300 appearance-none focus:outline-none focus:ring-2 focus:ring-[orange-300] cursor-pointer">
                        <option>All Buyer</option>
                        <option>AutoParts France</option>
                        <option>QuickFix Motors</option>
                        <option>MegaMotors Ltd.</option>
                        <option>SpeedyParts Co.</option>
                        <option>ProAuto Parts</option>
                    </select>

                    <ChevronDownIcon className="w-5 h-5 absolute -right-13 top-1.5 text-gray-600 pointer-events-none" />
                </div>
                
                <div className="relative">
                    <select className="border rounded-lg px-4 py-1 w-[150%] border-orange-300 appearance-none focus:outline-none focus:ring-2 focus:ring-[orange-300] cursor-pointer">
                        <option>Date (Newest First)</option>
                        <option>Date (Oldest First)</option>
                        <option>Buyer Name (A-Z)</option>
                        <option>Status</option>
                    </select>

                    <ChevronDownIcon className="w-5 h-5 absolute -right-16 top-1.5 text-gray-600 pointer-events-none" />
                </div>

                <button className="flex items-center gap-2 bg-black text-white px-4 py-1 rounded-lg hover:bg-gray-900">
                    <FiRotateCcw />
                    Reset Filters
                </button>
            </div>

            {/* Table Header */}
            <div className="hidden md:grid text-center grid-cols-7 bg-amber-500 text-white font-semibold py-3 px-4 rounded-t-lg">
                <span>RFQ ID</span>
                <span>Buyer Name</span>
                <span>Company</span>
                <span>Request Date</span>
                <span>Products</span>
                <span>Status</span>
                <span>Actions</span>
            </div>

            {/* Table Rows */}
            <div className="border border-gray-200 rounded-b-lg text-center">
                {rfqs.map((r, index) => (
                    <div
                        key={index}
                        className="grid grid-cols-1 md:grid-cols-7 items-center py-4 px-4 border-b last:border-none"
                    >
                        <span className="font-medium">{r.id}</span>

                        <span>{r.buyer}</span>

                        <span className="hidden md:block">{r.company}</span>

                        <span className="hidden md:block">{r.date}</span>

                        <div>
                            <span className="bg-gray-200 text-gray-700 text-sm px-2 py-1 rounded-md mr-2">
                                {r.items}
                            </span>
                            <br />
                            <span className="text-gray-600">{r.productPreview}</span>
                        </div>

                        <span
                            className={`px-3 py-1 rounded-full text-sm font-medium ${r.statusColor} w-fit mx-auto`}
                        >
                            {r.status}
                        </span>

<Link href='/dashboard/Supplier/rfqDetails'>
                        <div className="flex justify-start md:justify-center">
                            <FiEye className="text-amber-500 text-xl cursor-pointer" />
                        </div>
                        </Link>
                    </div>
                ))}
            </div>
                <p className='mt-10'>Showing 1 to 10 of 12 roles</p>
            
                        {/* Pagination */}
                        <div className="flex justify-center mb-10 gap-3">
                            <button
                                //   onClick={() => setCurrentPage(Math.max(currentPage - 1, 1))}
                                className="px-4 py-2 border border-[#EB9000] text-black rounded-full hover:bg-[#EB9000] hover:text-white"
                            >
                                <IoIosArrowBack />
                            </button>
                            {/* <span className="px-4 py-2 text-lg">{currentPage}</span> */}
                            <span className="px-4 py-2 text-lg bg-[#EB9000] text-white rounded-full">1</span>
                            <span className="px-4 py-2 text-lg border border-[#EB9000] hover:bg-[#EB9000] hover:text-white text-black rounded-full">2</span>
                            <span className="px-4 py-2 text-lg border border-[#EB9000] hover:bg-[#EB9000] hover:text-white text-black rounded-full">3</span>
                            <button
                                //   onClick={() => setCurrentPage(Math.min(currentPage + 1, Math.ceil(products.length / itemsPerPage)))}
                                className="px-4 py-2 border border-[#EB9000] text-black rounded-full hover:bg-[#EB9000] hover:text-white"
                            >
                                <IoIosArrowForward />
                            </button>
                        </div>
        </div>
    );
}
