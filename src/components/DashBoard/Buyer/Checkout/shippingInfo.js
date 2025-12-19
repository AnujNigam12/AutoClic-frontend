"use client";
import React, { useState } from "react";
import Image from "next/image";

export default function ShippingInformation() {
    const [selected, setSelected] = useState("standard");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [method, setMethod] = useState("card");

    const methods = [
        {
            id: "standard",
            title: "Standard Shipping",
            desc: "Delivery in 5–7 business days",
            date: "Arriving by Oct 30, 2025",
            price: "$5.99",
            icon: "/assets/DashBoard/Checkout/shipping.svg",
        },
        {
            id: "express",
            title: "Express Shipping",
            desc: "Delivery in 2–3 business days",
            date: "Arriving by Oct 28, 2025",
            price: "$12.99",
            icon: "/assets/DashBoard/Checkout/delivery.svg",
        },
        {
            id: "overnight",
            title: "Overnight Shipping",
            desc: "Next business day delivery",
            date: "Arriving by Oct 24, 2025",
            price: "$24.99",
            icon: "/assets/DashBoard/Checkout/airplane.svg",
        },
    ];

    const toggleModal = () => {
        setIsModalOpen(!isModalOpen);
    };

    return (
        <div className="text-black">
            {/* Shipping Information Component */}
            <div className="w-full max-w-7xl mx-auto bg-white p-6 md:p-8 rounded-2xl shadow-lg">
                {/* Heading */}
                <h2 className="text-xl font-semibold mb-6">Shipping Information</h2>

                {/* Form */}
                <div className="space-y-5">
                    {/* Full Name */}
                    <div>
                        <label className="block mb-1 font-medium">Full Name*</label>
                        <input
                            type="text"
                            placeholder="John Doe"
                            className="w-full border border-orange-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-orange-400 outline-none"
                        />
                    </div>

                    {/* Email + Phone */}
                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <label className="block mb-1 font-medium">Email Address*</label>
                            <input
                                type="email"
                                placeholder="john@example.com"
                                className="w-full border border-orange-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-orange-400 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block mb-1 font-medium">Phone Number*</label>
                            <input
                                type="text"
                                placeholder="+1(555) 000-0000"
                                className="w-full border border-orange-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-orange-400 outline-none"
                            />
                        </div>
                    </div>

                    {/* Street Address */}
                    <div>
                        <label className="block mb-1 font-medium">Street Address*</label>
                        <input
                            type="text"
                            placeholder="123 main street, Apt AB"
                            className="w-full border border-orange-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-orange-400 outline-none"
                        />
                    </div>

                    {/* City, State, Zip */}
                    <div className="grid md:grid-cols-3 gap-4">
                        <div>
                            <label className="block mb-1 font-medium">City*</label>
                            <input
                                type="text"
                                placeholder="New York"
                                className="w-full border border-orange-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-orange-400 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block mb-1 font-medium">State*</label>
                            <input
                                type="text"
                                placeholder="NY"
                                className="w-full border border-orange-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-orange-400 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block mb-1 font-medium">Zip Code*</label>
                            <input
                                type="text"
                                placeholder="10001"
                                className="w-full border border-orange-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-orange-400 outline-none"
                            />
                        </div>
                    </div>

                    {/* Country Select */}
                    <div className="relative">
                        <label className="block mb-1 font-medium">Country*</label>

                        <select
                            className="w-full border border-orange-300 rounded-md px-4 py-2 bg-white 
                       focus:ring-2 focus:ring-orange-400 outline-none appearance-none"
                        >
                            <option>Select country</option>
                            <option>India</option>
                            <option>USA</option>
                            <option>Australia</option>
                            <option>Canada</option>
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

                    {/* Checkbox */}
                    <div className="flex items-center gap-2">
                        <input type="checkbox" className="accent-orange-500" />
                        <label className="text-sm">Save as default shipping address</label>
                    </div>
                </div>
            </div>

            {/* Billing Information */}
            <div className="w-full max-w-7xl mx-auto bg-white p-6 md:p-8 rounded-2xl shadow-lg mt-6">
                <h2 className="text-xl font-semibold mb-6">Billing Information</h2>

                {/* Same as Shipping Address */}
                <div className="bg-gray-100 p-4 rounded-lg flex items-center gap-3">
                    <input
                        type="checkbox"
                        className="accent-black w-4 h-4"
                    />
                    <span className="text-sm">Same as shipping address</span>
                </div>

                {/* VAT / Tax ID */}
                <div className="mt-5">
                    <label className="block mb-1 text-sm font-medium">
                        VAT/Tax ID <span className="text-gray-500">(optional for B2B)</span>
                    </label>

                    <input
                        type="text"
                        placeholder="EU12345678"
                        className="w-full bg-gray-100 border border-gray-200 rounded-md px-4 py-2 outline-none focus:ring-2 focus:ring-black"
                    />
                </div>
            </div>

            {/* Shipping Method */}
            <div className="w-full max-w-7xl mx-auto bg-white p-6 md:p-8 rounded-2xl shadow-lg mt-6">
                <h2 className="text-xl font-semibold mb-6">Shipping Method</h2>

                <div className="space-y-4">
                    {methods.map((method) => {
                        const isActive = selected === method.id;

                        return (
                            <div
                                key={method.id}
                                onClick={() => setSelected(method.id)}
                                className={`flex items-center justify-between p-4 rounded-xl cursor-pointer border 
                  transition-all duration-300 
                  ${isActive
                                        ? "border-[#EB9000] shadow-md bg-orange-50"
                                        : "border-gray-200"
                                    }
              `}
                            >
                                {/* Left content */}
                                <div className="flex items-start gap-4">
                                    {/* Icon */}
                                    <div
                                        className={`w-12 h-12 rounded-lg flex items-center justify-center 
                    ${isActive
                                                ? "bg-[#EB9000] text-white"
                                                : "bg-gray-200 text-gray-400"
                                            }
                  `}
                                    >
                                        {/* replace with <Image> if using Next Image */}
                                        <img src={method.icon} alt="icon" className="w-6 h-6" />
                                    </div>

                                    {/* Text */}
                                    <div>
                                        <h3 className="font-semibold">{method.title}</h3>
                                        <p className="text-sm text-gray-600">{method.desc}</p>
                                        <p className="text-xs text-gray-400 mt-1">{method.date}</p>
                                    </div>
                                </div>

                                {/* Price */}
                                <span className="font-semibold text-gray-800">{method.price}</span>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Order Summary */}
            <div className="w-full max-w-7xl mx-auto bg-white p-6 md:p-8 rounded-2xl shadow-lg mt-6">
                <div className="bg-[#EB9000] text-white p-4 pl-15 rounded-lg mb-6">
                    <h2 className="text-2xl font-semibold">Order Summary</h2>
                    <p className="">4 items in cart</p>
                </div>

                <div className="space-y-4">
                    <div className="flex justify-between mx-15">
                        <span className="text-gray-900">Subtotal</span>
                        <span className="text-gray-900">$525.00</span>
                    </div>
                    <div className="flex justify-between mx-15">
                        <span className="text-gray-900">Shipping</span>
                        <span className="text-gray-900">$5.99</span>
                    </div>
                    <div className="flex justify-between mx-15">
                        <span className="text-gray-900">Taxes (8%)</span>
                        <span className="text-gray-900">$100.00</span>
                    </div>
                    <div className="flex justify-between mx-15">
                        <span className="text-gray-900">Coupon</span>
                        <span className="text-green-500">-$100.00</span>
                    </div>

                    <hr className="border-[#EB9000]" />
                    <div className="flex justify-between mx-15">
                        <span className="font-semibold text-black">Total</span>
                        <span className="font-semibold text-black">$530.99</span>
                    </div>
                    <hr className="border-[#EB9000]" />
                </div>
            </div>

            {/* Payment Method Section */}
            <div className="w-full max-w-7xl mx-auto bg-white p-6 md:p-8 lg:p-10 rounded-2xl shadow-lg mt-6">
                <h2 className="text-xl font-semibold mb-4">Payment Method</h2>

                {/* Payment Options */}
                <div className="space-y-3">
                    <button
                        onClick={() => setMethod("card")}
                        className={`flex items-center gap-3 w-full p-4 border rounded-lg transition 
            ${method === "card" ? "border-[#EB9000] shadow-xl" : "border-gray-300"}
          `}
                    >
                        <div className="w-10 h-10 rounded-md bg-[#EB9000] flex justify-center items-center">
                            <Image src='/assets/DashBoard/Checkout/credit-card 1.svg' className="text-yellow-500" width={20} height={20} alt='payment' />
                        </div>
                        <div>
                            <p className="font-semibold text-start">Credit/Debit Card</p>
                            <p className="text-sm text-gray-500">Visa, Mastercard, American Express</p>
                        </div>
                    </button>

                    {/* Card Form */}
                    {method === "card" && (
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mt-7">Card Number*</label>
                                <input
                                    type="text"
                                    placeholder="1234 5678 9012 3456"
                                    className="w-full p-3 border rounded-lg bg-[#00000012]"
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-7">
                                <div>
                                    <label className="block text-sm font-medium">Expiry Date*</label>
                                    <input
                                        type="text"
                                        placeholder="MM/YY"
                                        className="w-full p-3 border rounded-lg bg-[#00000012]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium">CVV*</label>
                                    <input
                                        type="text"
                                        placeholder="123"
                                        className="w-full p-3 border rounded-lg bg-[#00000012]"
                                    />
                                </div>
                            </div>

                            <label className="flex items-center gap-2 text-sm cursor-pointer mb-8">
                                <input type="checkbox" />
                                Save card for future purchases
                            </label>
                        </div>
                    )}

                    <button
                        onClick={() => setMethod("paypal")}
                        className={`flex items-center gap-3 w-full p-4 border rounded-lg transition 
            ${method === "paypal" ? "border-yellow-500 bg-yellow-50" : "border-gray-300"}
          `}
                    >
                        <div className="w-10 h-10 rounded-full bg-gray-200 flex justify-center items-center">
                            <Image src='/assets/DashBoard/Checkout/paypal 1.svg' className="text-gray-700" width={20} height={20} alt='payment' />
                        </div>
                        <div>
                            <p className="font-semibold text-start">PayPal</p>
                            <p className="text-sm text-gray-500">Pay securely with your PayPal account</p>
                        </div>
                    </button>

                    <button
                        onClick={() => setMethod("bank")}
                        className={`flex items-center gap-3 w-full p-4 border rounded-lg transition 
            ${method === "bank" ? "border-yellow-500 bg-yellow-50" : "border-gray-300"}
          `}
                    >
                        <div className="w-10 h-10 rounded-full bg-gray-200 flex justify-center items-center">
                            <Image src='/assets/DashBoard/Checkout/transfer-money 1.svg' className="text-gray-700" width={20} height={20} alt='payment' />
                        </div>
                        <div>
                            <p className="font-semibold text-start">Bank Transfer</p>
                            <p className="text-sm text-gray-500">Direct bank transfer (2–3 days processing)</p>
                        </div>
                    </button>

                    <button
                        onClick={() => setMethod("cod")}
                        className={`flex items-center gap-3 w-full p-4 border rounded-lg transition 
            ${method === "cod" ? "border-yellow-500 bg-yellow-50" : "border-gray-300"}
          `}
                    >
                        <div className="w-10 h-10 rounded-full bg-gray-200 flex justify-center items-center">
                            <Image src='/assets/DashBoard/Checkout/cash-on-delivery 1.svg' className="text-gray-700" width={20} height={20} alt='payment' />
                        </div>
                        <div>
                            <p className="font-semibold text-start">Cash on Delivery</p>
                            <p className="text-sm text-gray-500">Pay when you receive</p>
                        </div>
                    </button>
                </div>

                {/* Secure Message */}
                <div className="p-4 my-10 flex gap-3 text-black bg-[#22C55E1A] border border-[#22C55ECC] rounded-lg text-sm">
                    <Image src='/assets/DashBoard/Checkout/lock 1.svg' className="text-gray-700" width={30} height={30} alt='msg' />
                    <span className="mt-1.5 text-md">
                        Your payment information is encrypted and secure.
                    </span>
                </div>

                {/* Button */}
                <button
                    onClick={toggleModal}
                    className="bg-[#EB9000] cursor-pointer ml-[84.5%] text-white p-3 rounded-lg font-semibold hover:bg-yellow-600 transition">
                    Processing Payment
                </button>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-transparent backdrop-blur-sm flex items-center justify-center z-50 sm:pt-40 pt-[300px] overflow-y-scroll">
                    <div className="bg-white rounded-lg shadow-lg max-w-lg w-full p-6">
                        <div className="flex justify-center mb-4">
                            <div className="rounded-full bg-white flex items-center justify-center">
                                <Image src="/assets/DashBoard/Product-List/success.png" alt="Success" width={80} height={80} />
                            </div>
                        </div>
                        <h2 className="text-2xl font-semibold text-center text-black my-8">
                            Payment Successful!
                        </h2>
                        <p className="text-black  text-center mb-4">
                            Your order has been confirmed. You will receive an email confirmation shortly.
                        </p>
                        {/* Table for Order Details */}
                        <div className="overflow-x-auto w-100 mx-auto p-3 rounded-md bg-[#D9D9D926] my-10">
                            <table className="min-w-full table-auto text-left text-gray-600">
                                <tbody>
                                    <tr>
                                        <td className="px-4 py-2 text-gray-900">Order Number:</td>
                                        <td className="px-4 py-2 font-bold text-black">#ORD-2024-7637</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-2 text-gray-900">Amount Paid:</td>
                                        <td className="px-4 py-2 font-bold text-[#EB9000]">$2944.97</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <div className="flex justify-center">
                            <button
                                onClick={toggleModal}
                                className="bg-[#EB9000] text-white py-2 px-6 rounded-md hover:bg-orange-600 focus:outline-none"
                            >
                                View More
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
