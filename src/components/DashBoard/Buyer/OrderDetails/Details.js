'use client';

import Image from "next/image";
import React from "react";
import { MdOutlineFileDownload } from "react-icons/md";
import { FaCloudUploadAlt } from "react-icons/fa";

export default function Details() {
    const items = [
        {
            img: '/assets/DashBoard/Product-List/9e9f0c8a8ff9c421b071a949b5254f756008feda.png',
            title: "Premium All-Season Tires",
            part: "TIRE-AS-2023",
            qty: 4,
            unit: 175,
            total: 700,
        },
        {
            img: '/assets/DashBoard/Product-List/6be4f195339237bc4d3a9b66389db7d711505324.jpg',
            title: "Premium All-Season Tires",
            part: "BRK-DISC-PRO",
            qty: 2,
            unit: 125,
            total: 250,
        },
        {
            img: '/assets/DashBoard/Product-List/49c202fce38517da1c4435dfe808fe8dc09ee590.jpg',
            title: "Premium All-Season Tires",
            part: "ENG-FILTER-001",
            qty: 2,
            unit: 100,
            total: 200,
        },
    ];

    return (
        <div className="text-black max-w-7xl bg-white mx-auto">
            <div className="w-full max-w-7xl mx-auto mt-6 rounded-xl overflow-hidden border border-gray-200">

                {/* Top Header */}
                <div className="bg-[#e48b00] text-white px-6 py-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-3 relative">

                    {/* Order ID & Date */}
                    <div className="flex flex-col md:flex-row md:items-center md:gap-16">
                        <div>
                            <p className="text-sm opacity-80">Order ID</p>
                            <p className="font-semibold text-lg">#ORD-24567</p>
                        </div>

                        <div className="mt-3 md:mt-0">
                            <p className="text-sm opacity-80">Order Date</p>
                            <p className="font-semibold text-lg">Placed on 12 Oct 2025</p>
                        </div>
                    </div>

                    {/* Delivered Badge */}
                    <span className="absolute top-4 right-4 bg-blue-200 text-blue-800 px-3 py-1 my-3 rounded-full text-sm">
                        Delivered
                    </span>
                </div>

                {/* Body Section */}
                <div className="flex flex-col md:flex-row justify-between gap-8 px-6 py-8">

                    {/* Left Section */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-10">

                        <div>
                            <p className="text-gray-600 text-sm">Total Order</p>
                            <p className="text-[#d47b00] font-semibold mt-1">$1245.00</p>
                        </div>

                        <div>
                            <p className="text-gray-600 text-sm"></p>
                            <p className="font-semibold mt-1"></p>
                        </div>

                        <div>
                            <p className="text-gray-600 text-sm">Payment Status</p>
                            <p className="font-semibold mt-1 text-black">Paid</p>
                        </div>

                        <div>
                            <p className="text-gray-600 text-sm">Payment Method</p>
                            <p className="font-semibold mt-1 text-black">Credit Card</p>
                        </div>

                        <div>
                            <p className="text-gray-600 text-sm">Delivery Type</p>
                            <p className="font-semibold mt-1 text-black">Express</p>
                        </div>

                        <div>
                            <p className="text-gray-600 text-sm">Expected Delivery</p>
                            <p className="font-semibold mt-1 text-black">Arriving by 20 Oct 2025</p>
                        </div>
                    </div>

                    {/* Right Buttons */}
                    <div className="flex flex-col gap-3 w-full md:w-72">

                        <button className="border border-[#e48b00] text-[#e48b00] font-medium px-4 py-2 rounded-lg flex items-center gap-2 justify-center hover:bg-orange-50 transition">
                            <Image src='\assets\DashBoard\Order-Details\Invoice.svg' alt='invoice' width={20} height={20} /> Download Invoice
                        </button>

                        <button className="bg-[#e48b00] text-white font-medium px-4 py-2 rounded-lg flex items-center gap-2 justify-center hover:bg-orange-600 transition">
                            <Image src='\assets\DashBoard\Order-Details\Truck.svg' alt='Truck Weight Max Loading' width={20} height={20} /> Track Shipment
                        </button>

                        <button className="border border-[#e48b00] text-[#e48b00] font-medium px-4 py-2 rounded-lg flex items-center gap-2 justify-center hover:bg-orange-50 transition">
                            <Image src='\assets\DashBoard\Order-Details\Contact.svg' alt='Contact' width={20} height={20} /> Contact Supplier
                        </button>
                    </div>

                </div>
            </div>

            <hr className="my-8 border-[#EB9000]" />

            {/* Ordered Items */}
            <div className="w-full max-w-7xl mx-auto mt-10 bg-white rounded-xl overflow-hidden border border-gray-200">

                {/* Title */}
                <div className="px-6 pt-6">
                    <h2 className="text-xl font-semibold">Ordered Items</h2>
                    <p className="text-gray-500 text-sm">Review the items in your order</p>
                </div>

                {/* Table Header */}
                <div className="mt-4 bg-[#e48b00] text-white font-medium grid grid-cols-4 md:grid-cols-6 px-6 py-3 text-sm rounded-t-xl">
                    <span className="col-span-2">Product Details</span>
                    <span className="text-center hidden md:block">Quantity</span>
                    <span className="text-center">Unit Price</span>
                    <span className="text-center">Total Price</span>
                    <span className="text-center hidden md:block">Status</span>
                </div>

                {/* Table Items */}
                {items.map((item, index) => (
                    <div
                        key={index}
                        className="grid grid-cols-4 md:grid-cols-6 px-6 py-4 items-center border-b"
                    >
                        {/* Product Image + Details */}
                        <div className="flex items-center gap-4 col-span-2">
                            <div className="w-12 h-12 relative">
                                <Image
                                    src={item.img}
                                    alt="product"
                                    fill
                                    className="object-cover rounded-full"
                                />
                            </div>
                            <div>
                                <p className="font-medium">{item.title}</p>
                                <p className="text-sm text-gray-500">Part #: {item.part}</p>
                            </div>
                        </div>

                        {/* Quantity */}
                        <p className="text-center hidden md:block">{item.qty}</p>

                        {/* Unit Price */}
                        <p className="text-center">${item.unit.toFixed(2)}</p>

                        {/* Total Price */}
                        <p className="text-center">${item.total.toFixed(2)}</p>

                        {/* Status */}
                        <div className="hidden md:flex justify-center">
                            <span className="bg-green-100 text-green-700 px-3 py-1 text-sm rounded-full">
                                In Stock
                            </span>
                        </div>
                    </div>
                ))}

                {/* Totals Section */}
                <div className="px-6 py-6">

                    <div className="flex justify-between py-2 text-gray-700 border-b">
                        <span>Subtotal</span>
                        <span>$1150.00</span>
                    </div>

                    <div className="flex justify-between py-2 text-gray-700 border-b">
                        <span>Shipping Fee</span>
                        <span>$75.00</span>
                    </div>

                    <div className="flex justify-between py-2 text-gray-700 border-b">
                        <span>Tax</span>
                        <span>$20.00</span>
                    </div>

                    <div className="flex justify-between py-3 font-semibold text-lg">
                        <span>Grand Total</span>
                        <span className="text-[#e48b00]">$1245.00</span>
                    </div>

                </div>

            </div>

            <hr className="my-8 border-[#EB9000]" />

            {/* Shipment Tracking */}
            <div className="w-full bg-white p-6 md:p-10 rounded-lg shadow-sm">
                {/* Title */}
                <div>
                    <h2 className="text-2xl font-semibold">Shipment Tracking</h2>
                    <p className="text-gray-500 text-sm">Track your order delivery progress</p>
                </div>

                {/* Tracking Bar + Info */}
                <div className="mt-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <p className="text-sm font-medium">
                        Tracking Number: <span className="font-semibold">TRK-987654321</span>
                    </p>

                    <p className="text-sm text-gray-600">
                        Estimated Delivery: <span className="font-semibold">20 Oct 2025</span>
                    </p>
                </div>

                {/* Progress bar */}
                <div className="mt-4 w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                    <div className="bg-orange-500 h-full w-1/2"></div>
                </div>

                {/* Icons row */}
                                <div className="mt-6 flex justify-between text-center">
                                    {[
                                        { label: "Order Placed", active: true },
                                        { label: "Processing", active: true },
                                        { label: "Shipped", active: true },
                                        { label: "Out for Delivery", active: false, img: '/assets/DashBoard/Supplier/outOFF.svg' },
                                        { label: "Delivered", active: false, img: '/assets/DashBoard/Supplier/Delivered.svg' },
                                    ].map((step, index) => (
                                        <div key={index} className="flex flex-col items-center w-1/5">
                                            <div
                                                className={`w-12 h-12 flex items-center justify-center rounded-full border ${step.active
                                                    ? "bg-[#EB9000] text-white border-orange-500"
                                                    : "text-gray-400 border-gray-300"
                                                    }`}
                                            >
                                                {step.active ? (
                                                <span className="text-xl">✔</span>
                                                ) : (
                                                <Image src={step.img} width={30} height={30} alt="tag" className="text-xl" />
                                                )}
                                            </div>
                                            <span
                                                className={`mt-2 text-sm ${step.active ? "text-black" : "text-gray-400"
                                                    }`}
                                            >
                                                {step.label}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                {/* Addresses Section */}
                <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Shipping Address */}
                    <div className="bg-white p-6 rounded-lg shadow">
                        <h3 className="text-xl font-semibold mb-4">Shipping Address</h3>
                        <div className="space-y-1 text-gray-700 text-sm bg-gray-200 p-4">
                            <p>John Smith</p>
                            <p>123 Main Street</p>
                            <p>Suite 400</p>
                            <p>New York, NY 10001</p>
                            <p>United States</p>
                            <p className="mt-3 font-medium">+1 (555) 123-4567</p>
                            <div className="mt-4">
                                <p className="font-semibold">Delivery Notes:</p>
                                <p>Please leave at reception desk</p>
                            </div>
                        </div>
                    </div>

                    {/* Billing Address */}
                    <div className="bg-white p-6 rounded-lg shadow">
                        <h3 className="text-xl font-semibold mb-4">Billing Address</h3>
                        <div className="space-y-2 text-gray-700 text-sm bg-gray-200 p-4">
                            <p>Same as shipping address</p>
                            <p>
                                Tax ID: <span className="font-semibold">TAX-12345</span>
                            </p>
                            <p>
                                VAT Number: <span className="font-semibold">VAT-US-67890</span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <hr className="my-8 border-[#EB9000]" />

            <div className="w-full bg-white p-6 md:p-10 rounded-lg">

                {/* Payment Details */}
                <div>
                    <h2 className="text-xl font-semibold mb-6">Payment Details</h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">

                        {/* Column 1 */}
                        <div className="space-y-4 text-sm">
                            <div>
                                <p className="text-gray-600">Payment Method</p>
                                <p className="font-semibold">Credit Card</p>
                            </div>

                            <div>
                                <p className="text-gray-600">Payment Date</p>
                                <p className="font-semibold">12 Oct 2025</p>
                            </div>
                        </div>

                        {/* Column 2 */}
                        <div className="space-y-4 text-sm">
                            <div>
                                <p className="text-gray-600">Transaction ID</p>
                                <p className="font-semibold">TXN4578823</p>
                            </div>

                            <div>
                                <p className="text-gray-600">Total Amount Paid</p>
                                <p className="font-semibold text-orange-500">$1245.00</p>
                            </div>
                        </div>

                        {/* Column 3 - Payment Status & Button */}
                        <div className="flex flex-col items-start md:items-end gap-3">
                            <div className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full font-semibold">
                                Paid
                            </div>

                            <button className="flex items-center gap-2 px-4 py-2 border border-gray-400 rounded-lg hover:bg-gray-100 transition text-sm">
                                <span className="text-lg"><MdOutlineFileDownload /></span>
                                <span className="font-medium">Download Receipt</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-[#EB9000] my-10"></div>

                {/* Order Notes Section */}
                <div>
                    <h2 className="text-xl font-semibold">Order Notes & Attachments</h2>
                    <p className="text-gray-500 text-sm mb-6">
                        Add notes or attach documents related to this order
                    </p>

                    <div className="mb-2 text-sm font-medium">Add Note</div>

                    {/* Note Input */}
                    <textarea
                        rows="4"
                        placeholder="Enter your note here....."
                        className="w-full bg-gray-100 p-4 rounded-lg outline-none"
                    ></textarea>

                    <button className="mt-4 px-5 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 text-sm font-medium">
                        Save Note
                    </button>
                </div>
            </div>

            {/* Divider */}
            <div className="border-t border-[#EB9000] my-10"></div>

            <div className="w-full bg-white p-6 md:p-10">

                {/* Title */}
                <h2 className="text-xl font-semibold mb-4">Attachments</h2>

                {/* Upload Box */}
                <div className="border-2 border-dashed border-orange-300 rounded-lg p-10 flex flex-col items-center justify-center text-center">

                    {/* Icon */}
                    <FaCloudUploadAlt className="mx-auto text-gray-400 text-4xl" />

                    <p className="text-gray-600 mb-4">Upload documents or images</p>

                    {/* Browse Button */}
                    <label className="px-4 py-2 border border-gray-400 rounded-lg cursor-pointer hover:bg-gray-100 transition text-sm font-medium">
                        <input type="file" className="hidden" multiple />
                        Browse files
                    </label>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap justify-end gap-3 mt-8">

                    <button className="px-5 py-2 border border-gray-400 rounded-lg text-sm font-medium hover:bg-gray-100 transition">
                        Cancel Order
                    </button>

                    <button className="px-5 py-2 border border-gray-400 rounded-lg text-sm font-medium hover:bg-gray-100 transition">
                        Contact Supplier
                    </button>

                    <button className="px-5 py-2 bg-orange-500 text-white rounded-lg text-sm font-medium hover:bg-orange-600 transition">
                        Reorder Items
                    </button>
                </div>
            </div>
        </div>
    );
}
