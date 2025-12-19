'use client'
import Link from "next/link";
import { useState } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { FiSearch } from "react-icons/fi";
import { FiEye } from "react-icons/fi";
import { FiRotateCcw } from "react-icons/fi";
import { IoIosArrowForward, IoIosArrowBack } from "react-icons/io";

export default function ProductList() {
    const [search, setSearch] = useState("");

    // Sample Data — Replace with your API data later
    const products = [
        {
            image: "/assets/DashBoard/Product-List/9e9f0c8a8ff9c421b071a949b5254f756008feda.png",
            name: "Air Filter",
            sku: "AF-506",
            id: "PROD-1005",
            category: "Tools & Equipment",
            price: "$161",
            stockLabel: "In Stock",
            stockColor: "bg-green-100 text-green-700",
            stockUnits: "181 units",
            statusActive: true,
            date: "Sep 2, 2025",
        },
        {
            image: "/assets/DashBoard/Product-List/38a8a73658e8c65e0d4eb4d6b94e02d73bde2ab4.png",
            name: "Alternator",
            sku: "ALT-809",
            id: "PROD-1008",
            category: "Brakes & Suspension",
            price: "$478",
            stockLabel: "Low Stock",
            stockColor: "bg-yellow-100 text-yellow-700",
            stockUnits: "6 units",
            statusActive: false,
            date: "March 2, 2025",
        },
        {
            image: "/assets/DashBoard/Product-List/6be4f195339237bc4d3a9b66389db7d711505324.jpg",
            name: "Fuel Pump",
            sku: "FP-011",
            id: "PROD-1010",
            category: "Body Parts",
            price: "$388",
            stockLabel: "Out of Stock",
            stockColor: "bg-red-100 text-red-700",
            stockUnits: "0 units",
            statusActive: false,
            date: "July 6, 2025",
        },
        {
            image: "/assets/DashBoard/Product-List/49c202fce38517da1c4435dfe808fe8dc09ee590.jpg",
            name: "Car Battery 12V",
            sku: "BAT-203",
            id: "PROD-1002",
            category: "Brakes & Suspension",
            price: "$155",
            stockLabel: "In Stock",
            stockColor: "bg-green-100 text-green-700",
            stockUnits: "200 units",
            statusActive: true,
            date: "Jun 27, 2025",
        },
        {
            image: "/assets/DashBoard/Product-List/d2efbe0272d3f0fda3cbb61e472a965953a6906f.jpg",
            name: "LED Headlight Assembly",
            sku: "LHA-304",
            id: "PROD-1003",
            category: "Accessories",
            price: "$317",
            stockLabel: "Low Stock",
            stockColor: "bg-yellow-100 text-yellow-700",
            stockUnits: "2 units",
            statusActive: false,
            date: "May 5, 2025",
        },
        {
            image: "/assets/DashBoard/Product-List/d835ba22beeeac27b708ef89f7e547e4c76d2e1f.png",
            name: "Oxygen Sensor",
            sku: "OS-415",
            id: "PROD-1014",
            category: "Brakes & Suspension",
            price: "$475",
            stockLabel: "Out of Stock",
            stockColor: "bg-red-100 text-red-700",
            stockUnits: "0 units",
            statusActive: false,
            date: "Sep 2, 2025",
        },
    ];

    return (
        <div className="p-6 md:p-10 text-black">

            {/* Search & Add Product */}
            <div className="flex flex-col md:flex-row gap-4 md:items-center w-full">
                <div className="relative flex-1">
                    <FiSearch className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by product name, SKU, or vehicle model..."
                        className="w-full border border-[#EB9000] rounded-lg py-3 pl-12 pr-4 text-gray-700 focus:ring-2 focus:ring-yellow-400"
                    />
                </div>

                <Link href='/dashboard/Supplier/addProduct' className="bg-[#EB9000] text-white px-6 py-3 rounded-lg font-medium hover:bg-yellow-600 flex items-center gap-2">
                    <span className="text-xl">+</span> Add Product
                </Link>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-35 my-6">
                <div className="relative">
                    <select className="border rounded-lg px-4 py-1 w-[150%] border-orange-300 appearance-none focus:outline-none focus:ring-2 focus:ring-[orange-300] cursor-pointer">
                        <option>All Categories</option>
                        <option>Engine & Transmission</option>
                        <option>Electrical Components</option>
                        <option>Brakes & Suspension</option>
                        <option>Accessories</option>
                        <option>Body Parts</option>
                        <option>Tools & Equipment</option>
                    </select>

                    <ChevronDownIcon className="w-5 h-5 absolute -right-20 top-1.5 text-gray-600 pointer-events-none" />
                </div>

                <div className="relative">
                    <select className="border rounded-lg px-4 py-1 w-[180%] border-orange-300 appearance-none focus:outline-none focus:ring-2 focus:ring-[orange-300] cursor-pointer">
                        <option>All Stock</option>
                        <option>In Stock</option>
                        <option>Low Stock</option>
                        <option>Out of Stock</option>
                    </select>

                    <ChevronDownIcon className="w-5 h-5 absolute -right-20 top-1.5 text-gray-600 pointer-events-none" />
                </div>

                <div className="relative">
                    <select className="border rounded-lg px-4 py-1 w-[180%] border-orange-300 appearance-none focus:outline-none focus:ring-2 focus:ring-[orange-300] cursor-pointer">
                        <option>All Status</option>
                        <option>Active</option>
                        <option>Inactive</option>
                    </select>

                    <ChevronDownIcon className="w-5 h-5 absolute -right-16 top-1.5 text-gray-600 pointer-events-none" />
                </div>

                <button className="flex items-center gap-2 bg-black text-white px-4 py-1 rounded-lg hover:bg-gray-900">
                    <FiRotateCcw />
                    Reset Filters
                </button>
            </div>

            {/* Table */}
            <div className="overflow-x-auto mt-6 rounded-xl">
                <table className="min-w-full text-left">
                    <thead>
                        <tr className="bg-[#EB9000] text-white text-center">
                            <th className="py-3 px-4">Product</th>
                            <th className="py-3 px-4">SKU
                                    <span className="text-2xl">/</span>ID</th>
                            <th className="py-3 px-4">Category</th>
                            <th className="py-3 px-4">Price</th>
                            <th className="py-3 px-4">Stock</th>
                            <th className="py-3 px-4">Status</th>
                            <th className="py-3 px-4">Added Date</th>
                            <th className="py-3 px-4">Details</th>
                        </tr>
                    </thead>

                    <tbody>
                        {products.map((p, i) => (
                            <tr key={i} className="border-b border-[#EB9000] hover:bg-gray-50 text-center">

                                <td className="py-4 px-4 flex items-center gap-4">
                                    <img src={p.image} className="w-14 h-14 rounded-full object-cover" />
                                    <span className="font-medium">{p.name}</span>
                                </td>

                                <td className="py-4 px-15">
                                    <div className="font-medium">{p.sku}</div> 
                                    <div className="text-gray-500 text-sm">{p.id}</div>
                                </td>

                                <td className="py-4">{p.category}</td>
                                <td className="py-4 px-4">{p.price}</td>

                                <td className="py-4 px-4 w-90">
                                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${p.stockColor}`}>
                                        {p.stockLabel}
                                    </span>
                                    <div className="text-gray-500 text-sm">{p.stockUnits}</div>
                                </td>

                                <td className="py-4 px-4">
                                    <div className="flex items-center gap-2">
                                        <label className="relative inline-flex items-center cursor-pointer">
                                            <input
                                                type="checkbox"
                                                className="sr-only peer"
                                                defaultChecked={p.statusActive}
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

                                        <span className={`${p.statusActive ? "text-orange-500" : "text-gray-400"}`}>
                                            {p.statusActive ? "Active" : "Inactive"}
                                        </span>
                                    </div>
                                </td>


                                <td className="py-4 px-4">{p.date}</td>

                                <td className="py-4 px-4 w-90">
                                    <button className="bg-black flex gap-1 text-white px-4 py-2 rounded-lg hover:bg-gray-900">
                                        <FiEye className="text-xl cursor-pointer" />
                                        View Details
                                    </button>
                                </td>

                            </tr>
                        ))}
                    </tbody>
                </table>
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
