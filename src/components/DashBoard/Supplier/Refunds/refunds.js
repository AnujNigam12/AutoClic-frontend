"use client";

import { useState } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/solid";
import Image from 'next/image';
import { FiRotateCcw } from "react-icons/fi";
import { FaEye } from "react-icons/fa";
import Link from 'next/link';
import { IoIosArrowForward, IoIosArrowBack } from "react-icons/io";

const data = [
  {
    id: "CN-2025-001",
    buyer: "Auto Parts Co.",
    reason: "Return",
    amount: "$15,750.00",
    date: "Sep 2, 2025",
    status: "Processed",
  },
  {
    id: "CN-2025-002",
    buyer: "Euro Car Parts",
    reason: "Cancellation",
    amount: "$24,500.00",
    date: "March 2, 2025",
    status: "Pending",
  },
  {
    id: "CN-2025-003",
    buyer: "Global Auto Supply",
    reason: "Price Adjustment",
    amount: "$8,900.00",
    date: "July 6, 2025",
    status: "Cancelled",
  },
  {
    id: "CN-2025-004",
    buyer: "Quality Motors",
    reason: "Return",
    amount: "$32,100.00",
    date: "Jun 27, 2025",
    status: "Processed",
  },
  {
    id: "CN-2025-005",
    buyer: "Auto Parts Co.",
    reason: "Cancellation",
    amount: "$12,300.00",
    date: "May 5, 2025",
    status: "Processed",
  },
  {
    id: "CN-2025-006",
    buyer: "TechStart Inc",
    reason: "Other",
    amount: "$18,900.00",
    date: "Sep 2, 2025",
    status: "Pending",
  },
];

const statusColors = {
  Processed: "bg-green-100 text-green-600",
  Pending: "bg-yellow-100 text-yellow-700",
  Cancelled: "bg-red-100 text-red-600",
};

export default function RefundsTable() {
  const [sortOption, setSortOption] = useState('Relevance');
  const [dateOpen, setDateOpen] = useState(false);

  // Handle sort dropdown change
  const handleSortChange = (e) => {
    setSortOption(e.target.value);
  };

  const [currentMonth, setCurrentMonth] = useState(10); // November (0-indexed)
  const [currentYear, setCurrentYear] = useState(2025);

  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);

  // Generate calendar days for the selected month
  const generateCalendar = () => {
    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);

    let days = [];

    // Blank spaces before first day
    for (let i = 0; i < firstDay.getDay(); i++) days.push("");

    // Actual dates
    for (let d = 1; d <= lastDay.getDate(); d++) {
      days.push(d);
    }

    return days;
  };

  const handleDateSelect = (day) => {
    if (!fromDate || (fromDate && toDate)) {
      setFromDate(new Date(currentYear, currentMonth, day));
      setToDate(null);
    } else if (fromDate && !toDate) {
      const newDate = new Date(currentYear, currentMonth, day);
      if (newDate >= fromDate) {
        setToDate(newDate);
      } else {
        setToDate(fromDate);
        setFromDate(newDate);
      }
    }
  };

  const isSelected = (day) => {
    if (!day) return false;
    const date = new Date(currentYear, currentMonth, day);

    if (fromDate && date.toDateString() === fromDate.toDateString()) return "from";
    if (toDate && date.toDateString() === toDate.toDateString()) return "to";

    if (fromDate && toDate && date >= fromDate && date <= toDate) return "in-range";

    return false;
  };

  const formatDisplay = (date) =>
    date
      ? date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      })
      : "";

  const days = generateCalendar();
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
              className="w-[79%] pl-10 p-2 border border-[#EB9000] rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              aria-label="Search by order ID or product name"
            />

            <Link href='/dashboard/Supplier/creditNote'>
              <button className="bg-yellow-500 text-white px-6 py-2 ml-3 rounded-md font-medium">
                + Issue Refund
              </button>
            </Link>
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
            <option>Paid</option>
            <option>Pending</option>
            <option>Failed</option>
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
            <option>All Buyer</option>
            <option>Auto Parts Co.</option>
            <option>Euro Car Parts</option>
            <option>Global Auto Supply</option>
            <option>Quality Motors</option>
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
          <button
            className="border border-orange-300 rounded-md px-5 py-2 flex items-center justify-between w-48"
            onClick={() => setDateOpen(!dateOpen)}
          >
            Date Range <ChevronDownIcon className="w-5" />
          </button>

          {dateOpen && (
            <div className="absolute top-12 right-0 bg-white shadow-xl rounded-2xl w-80 z-30 overflow-hidden">

              {/* Header */}
              <div className="bg-orange-500 text-white text-lg font-semibold text-center py-3">
                Custom Range
              </div>

              <div className="p-4">

                {/* From - To */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-gray-600">From</label>
                    <input
                      type="text"
                      readOnly
                      value={formatDisplay(fromDate)}
                      className="w-full border rounded-lg p-2 text-sm"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-gray-600">To</label>
                    <input
                      type="text"
                      readOnly
                      value={formatDisplay(toDate)}
                      className="w-full border rounded-lg p-2 text-sm"
                    />
                  </div>
                </div>

                {/* Calendar */}
                <div className="mt-4">

                  {/* Month navigation */}
                  <div className="flex justify-between items-center font-semibold text-gray-700 mb-3">
                    <button
                      className="p-1 rounded hover:bg-gray-100"
                      onClick={() => {
                        if (currentMonth === 0) {
                          setCurrentMonth(11);
                          setCurrentYear(currentYear - 1);
                        } else {
                          setCurrentMonth(currentMonth - 1);
                        }
                      }}
                    >
                      &lt;
                    </button>

                    <span>
                      {new Date(currentYear, currentMonth).toLocaleString("en-US", {
                        month: "long",
                        year: "numeric",
                      })}
                    </span>

                    <button
                      className="p-1 rounded hover:bg-gray-100"
                      onClick={() => {
                        if (currentMonth === 11) {
                          setCurrentMonth(0);
                          setCurrentYear(currentYear + 1);
                        } else {
                          setCurrentMonth(currentMonth + 1);
                        }
                      }}
                    >
                      &gt;
                    </button>
                  </div>

                  {/* Calendar grid */}
                  <div className="grid grid-cols-7 text-center text-sm text-gray-600">

                    {/* Weekdays */}
                    {["S", "M", "T", "W", "T", "F", "S"].map((d) => (
                      <div key={d} className="py-1 font-medium text-gray-500">{d}</div>
                    ))}

                    {/* Days */}
                    {days.map((day, index) => {
                      const selection = isSelected(day);

                      return (
                        <div
                          key={index}
                          onClick={() => day && handleDateSelect(day)}
                          className={`
                        py-2 cursor-pointer text-sm rounded-full
                        ${selection === "from" || selection === "to" ? "bg-orange-500 text-white" : ""}
                        ${selection === "in-range" ? "bg-orange-100 text-orange-700" : ""}
                      `}
                        >
                          {day}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex justify-between mt-5">
                  <button
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100"
                    onClick={() => {
                      setFromDate(null);
                      setToDate(null);
                    }}
                  >
                    Cancel
                  </button>

                  <button
                    className="px-6 py-2 bg-orange-500 text-white rounded-lg shadow hover:bg-orange-600"
                    onClick={() => setDateOpen(false)}
                  >
                    Apply
                  </button>
                </div>
              </div>
            </div>
          )}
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

      <div className="w-full overflow-x-auto mt-10">
        <div className="min-w-[900px]">
          {/* Header Strip */}
          <div className="bg-[#EB9000] rounded-xl p-4 flex text-white font-semibold text-sm text-center">
            <div className="w-1/6">Credit Note No.</div>
            <div className="w-1/6">Buyer Name</div>
            <div className="w-1/6">Refund Reason</div>
            <div className="w-1/6">Amount</div>
            <div className="w-1/6">Date</div>
            <div className="w-1/6">Status</div>
            <div className="w-1/6">Details</div>
          </div>

          {/* Table Rows */}
          {data.map((row, index) => (
            <div key={index} className="border-b border-[#EB9000] py-4 flex items-center text-sm text-center">

              {/* Credit Note No. */}
              <div className="w-1/6 text-blue-600 font-semibold cursor-pointer">
                {row.id}
              </div>

              {/* Buyer */}
              <div className="w-1/6 text-gray-700">{row.buyer}</div>

              {/* Reason */}
              <div className="w-1/6 text-gray-700">{row.reason}</div>

              {/* Amount */}
              <div className="w-1/6 text-gray-700 font-medium">{row.amount}</div>

              {/* Date */}
              <div className="w-1/6 text-gray-700">{row.date}</div>

              {/* Status */}
              <div className="w-1/6">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[row.status]}`}
                >
                  {row.status}
                </span>
              </div>

              {/* Details Button */}
              <div className="w-1/6">
                <Link href='/dashboard/Supplier/creditSummary'>
                  <button className="bg-black text-white px-4 py-1 rounded-full flex items-center gap-1 text-xs">
                    <FaEye className="w-4" />
                    View Details
                  </button>
                </Link>
              </div>

            </div>
          ))}
          <p className='mt-10'>Showing 1 to 10 of 12 roles</p>
        </div>
      </div>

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
