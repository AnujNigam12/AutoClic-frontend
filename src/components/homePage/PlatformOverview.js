"use client";
import Image from "next/image";
import { ArrowRight, ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";

export default function PlatformOverview() {
    return (
        <>
            <section className="w-full bg-[#f7f7f7] border-t border-b border-gray-200 flex items-center justify-between px-3 sm:px-6 py-2 rounded-full">
                {/* Left Logo Section */}
                <div className="flex items-center gap-2">
                    <a
                        href="#"
                        className="bg-white border border-gray-200 rounded-full px-4 py-1 text-xs sm:text-sm font-medium shadow-sm flex items-center gap-1 hover:bg-gray-50 transition"
                    >
                        <span className="text-[#004aad] font-semibold">www.</span>
                        <span className="text-black font-semibold">sarl</span>
                        <span className="text-[#f7a600] font-semibold">.news</span>
                    </a>
                    <span className="bg-black text-white text-[10px] sm:text-xs px-2 py-[2px] rounded-md">
                        News
                    </span>
                </div>

                {/* News Text (Ticker) */}
                <div className="flex items-center justify-center flex-1 text-center text-gray-700 text-xs sm:text-sm font-medium whitespace-nowrap overflow-hidden">
                    <ChevronLeft className="hidden sm:block w-4 h-4 text-gray-500 mr-2" />
                    <p className="truncate">+++ Inter Milan and Pirelli celebrate 30 years of partnership +++</p>
                    <ChevronRight className="hidden sm:block w-4 h-4 text-gray-500 ml-2" />
                </div>

                {/* Right "More" Button */}
                <div className="hidden sm:flex items-center gap-1 text-gray-600 text-xs sm:text-sm cursor-pointer hover:text-black transition">
                    <ChevronRight className="w-4 h-4" />
                    <span>More</span>
                </div>
            </section>

            <section className="w-full bg-white pb-16 pt-35 px-6 sm:px-12 lg:px-20">
                {/* Header */}
                <div className="max-w-5xl mx-auto text-center sm:text-left">
                    <p className="text-[#EB9000] text-sm font-semibold tracking-wider mb-2">
                        YOUR GROWTH OUR PLATFORM
                    </p>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-snug mb-4">
                        The Smarter Way to Source & Sell
                    </h2>
                    <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-3xl">
                        We bring together the widest product range and a network of trusted suppliers,
                        making it easier for dealers and workshops to find everything they need in one
                        place. With a seamless ordering experience and Europe-wide coverage, our platform
                        ensures fast, reliable, and efficient trade for businesses of every size.
                    </p>
                </div>

                {/* Navigation Arrows */}
                <div className="flex justify-end max-w-5xl mx-auto mt-6">
                    <div className="flex items-center gap-4">
                        <button className="p-2 border border-gray-300 rounded-full hover:bg-gray-100 transition">
                            <ArrowLeft className="cursor-pointer w-4 h-4 text-gray-700" />
                        </button>
                        <button className="p-2 border border-[#EB9000] bg-[#EB9000] rounded-full hover:bg-[#d39c12] transition">
                            <ArrowRight className="cursor-pointer w-4 h-4 text-white" />
                        </button>
                    </div>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mt-10">
                    {/* Card 1 */}
                    <div className="bg-white shadow-sm hover:shadow-md transition overflow-hidden">
                        <Image
                            src="/assets/HomePage/Overview3.jpg"
                            alt="Huge Product Range"
                            width={400}
                            height={250}
                            className="cursor-pointer w-full h-48 object-cover rounded-2xl"
                        />
                        <div className="p-5">
                            <h3 className="text-lg font-bold text-gray-900 mb-2">
                                Huge Product Range
                            </h3>
                            <p className="text-gray-600 text-sm mb-3">
                                38M+ automotive products from verified suppliers
                            </p>
                            <a
                                href="#"
                                className="text-[#EB9000] text-sm font-medium hover:underline"
                            >
                                Discover more ›
                            </a>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-white shadow-sm hover:shadow-md transition overflow-hidden">
                        <Image
                            src="/assets/HomePage/Overview2.jpg"
                            alt="Verified Suppliers"
                            width={400}
                            height={250}
                            className="cursor-pointer w-full h-48 object-cover rounded-2xl"
                        />
                        <div className="p-5">
                            <h3 className="text-lg font-bold text-gray-900 mb-2">
                                Verified Suppliers
                            </h3>
                            <p className="text-gray-600 text-sm mb-3">
                                2,000+ trusted suppliers across Europe
                            </p>
                            <a
                                href="#"
                                className="text-[#EB9000] text-sm font-medium hover:underline"
                            >
                                Discover more ›
                            </a>
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-white shadow-sm hover:shadow-md transition overflow-hidden">
                        <Image
                            src="/assets/HomePage/Overview1.jpg"
                            alt="Easy Ordering"
                            width={400}
                            height={250}
                            className="cursor-pointer w-full h-48 object-cover rounded-2xl"
                        />
                        <div className="p-5">
                            <h3 className="text-lg font-bold text-gray-900 mb-2">
                                Easy Ordering
                            </h3>
                            <p className="text-gray-600 text-sm mb-3">
                                Streamlined ordering process in minutes
                            </p>
                            <a
                                href="#"
                                className="text-[#EB9000] text-sm font-medium hover:underline"
                            >
                                Discover more ›
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
