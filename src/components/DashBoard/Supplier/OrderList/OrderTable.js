'use client'
import { useState } from 'react';
import Image from 'next/image';
import { FiRotateCcw } from "react-icons/fi";
import { FaEye } from "react-icons/fa";
import Link from 'next/link';
import { IoIosArrowForward, IoIosArrowBack } from "react-icons/io";

const orders = [
    { id: '#ORD-86400', date: 'Sep 2, 2025', supplier: 'Auto Parts Co.', items: '3 items', total: '$210', Payment: 'Paid', status: 'Delivered' },
    { id: '#ORD-12500', date: 'March 2, 2025', supplier: 'Euro Car Parts', items: '2 items', total: '$150', Payment: 'Unpaid', status: 'Pending' },
    { id: '#ORD-24400', date: 'July 6, 2025', supplier: 'Global Auto Supply', items: '1 item', total: '$450', Payment: 'Refunded', status: 'Cancelled' },
    { id: '#ORD-38400', date: 'Jun 27, 2025', supplier: 'Quality Motors', items: '1 item', total: '$50', Payment: 'Paid', status: 'Delivered' },
    { id: '#ORD-95400', date: 'May 5, 2025', supplier: 'Auto Parts Co.', items: '3 items', total: '$260', Payment: 'Paid', status: 'Delivered' },
    { id: '#ORD-11400', date: 'Sep 2, 2025', supplier: 'Auto Parts Co.', items: '3 items', total: '$260', Payment: 'Paid', status: 'Delivered' },
];

export default function OrderTable() {
    const [sortOption, setSortOption] = useState('Relevance');

    // Handle sort dropdown change
    const handleSortChange = (e) => {
        setSortOption(e.target.value);
    };
    return (
        <section className="p-6 text-black">
            <div className="flex justify-between items-center mb-6">
                <div className="p-4 space-y-4 w-full">
                    {/* Search Bar */}
                    <div className="relative flex items-center">
                        {/* left search icon (decorative) */}
                        <svg
                            className="absolute left-3 w-4 h-4 text-gray-500 pointer-events-none"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            aria-hidden="true"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z"
                            />
                        </svg>

                        <input
                            type="text"
                            placeholder="Search by order ID or product name"
                            className="w-full pl-10 p-2 border border-[#EB9000] rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                            aria-label="Search by order ID or product name"
                        />
                    </div>

                    {/* Tab Navigation */}
                    <div className="flex space-x-4 text-sm font-medium gap-16">
                        <button className="px-4 py-1 rounded-md text-white bg-[#EB9000]">
                            All Orders (8)
                        </button>
                        <button className="px-4 py-1 border border-[#EB9000] rounded-md hover:bg-gray-200">
                            Pending (1)
                        </button>
                        <button className="px-4 py-1 border border-[#EB9000] rounded-md hover:bg-gray-200">
                            Shipped (2)
                        </button>
                        <button className="px-4 py-1 border border-[#EB9000] rounded-md hover:bg-gray-200">
                            Delivered (4)
                        </button>
                        <button className="px-4 py-1 border border-[#EB9000] rounded-md hover:bg-gray-200">
                            Cancelled (1)
                        </button>
                    </div>
                </div>
            </div>

            {/* Sort Dropdown */}
            <div className="mb-5 relative flex gap-10">
                <div className="relative">
                    <select
                        className="w-full border border-orange-300 rounded-md px-10 py-2 bg-white 
                       focus:ring-2 focus:ring-orange-400 outline-none appearance-none"
                    >
                        <option>All Statuses</option>
                        <option>Pending</option>
                        <option>Shipped</option>
                        <option>Delivered</option>
                        <option>Cancelled</option>
                    </select>

                    {/* SVG Dropdown Icon */}
                    <svg
                        className="absolute right-2 bottom-3 w-5 h-5 pointer-events-none text-gray-700"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                </div>

                <div className="relative">
                    <select
                        className="w-full border border-orange-300 rounded-md px-15 py-2 bg-white 
                       focus:ring-2 focus:ring-orange-400 outline-none appearance-none"
                    >
                        <option>All Payments</option>
                        <option>Paid</option>
                        <option>Unpaid</option>
                        <option>Refunded</option>
                    </select>

                    {/* SVG Dropdown Icon */}
                    <svg
                        className="absolute right-4 bottom-3 w-5 h-5 pointer-events-none text-gray-700"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                </div>

                <div className="relative">
                    <select
                        className="w-full border border-orange-300 rounded-md px-10 py-2 bg-white 
                       focus:ring-2 focus:ring-orange-400 outline-none appearance-none"
                    >
                        <option>Date (Newest First)</option>
                        <option>Date (Oldest First)</option>
                        <option>Buyer Name (A-Z)</option>
                        <option>Amount (High to Low)</option>
                        <option>Amount (Low to High)</option>
                    </select>

                    {/* SVG Dropdown Icon */}
                    <svg
                        className="absolute right-4 bottom-3 w-5 h-5 pointer-events-none text-gray-700"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                </div>

                    <button
      className="
        flex items-center gap-2 
        bg-black text-white font-semibold 
        px-6 py-2 rounded-full 
        hover:bg-gray-900 transition
      "
    >
      <FiRotateCcw size={20} />
      Reset Filters
    </button>

            </div>

            <table className="w-full table-auto border-collapse text-center text-sm">
                <thead>
                    <tr className="bg-[#EB9000] text-white">
                        <th className="p-3 rounded-l-lg">Order ID</th>
                        <th className="p-3">Date</th>
                        <th className="p-3">Supplier(s)</th>
                        <th className="p-3">Items</th>
                        <th className="p-3">Total</th>
                        <th className="p-3">Payment Status</th>
                        <th className="p-3">Status</th>
                        <th className="p-3 rounded-r-lg">Details</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map((order, index) => (
                        <tr key={index} className="border-b border-[#EB9000]">
                            <td className="p-3">
                                <span className='mt-3'>{order.id}</span>
                            </td>
                            <td className="p-3">{order.date}</td>
                            <td className="p-3">{order.supplier}</td>
                            <td className="p-3">{order.items}</td>
                            <td className="p-3">{order.total}</td>
                            <td className={`p-3 ${order.status === 'Delivered' ? 'text-[#004419]' : order.status === 'Pending' ? 'text-[#EB9000]' : 'text-[#DC2626]'}`}>
                                <span className={`px-2 py-1 rounded-full ${order.status === 'Delivered' ? 'bg-[#CDFFDF]' : order.status === 'Pending' ? 'bg-[#EB900033]' : 'bg-[#DC262633]'}`}>{order.Payment}</span>
                            </td>
                            <td className={`p-3 ${order.status === 'Delivered' ? 'text-[#004419]' : order.status === 'Pending' ? 'text-[#EB9000]' : 'text-[#DC2626]'}`}>
                                <span className={`px-2 py-1 rounded-full ${order.status === 'Delivered' ? 'bg-[#CDFFDF]' : order.status === 'Pending' ? 'bg-[#EB900033]' : 'bg-[#DC262633]'}`}>{order.status}</span>
                            </td>
                            <td className="p-3 cursor-pointer">
                                <Link href='/dashboard/Supplier/orderDetails'>
                                    <button className="px-2 py-1 rounded-full bg-black"><span className='text-white flex gap-2'><FaEye className='w-5 h-5' />View Details</span></button>
                                </Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
                <p className='mt-10'>Showing 1 to 10 of 12 roles</p>
            </table>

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
        </section>
    );
}
