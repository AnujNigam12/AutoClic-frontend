'use client';

import Link from 'next/link';
import React, { useState } from 'react';
import { IoMdSearch } from "react-icons/io";

const ProductCard = () => {
    const products = [
        {
            image: '/assets/DashBoard/Product-List/ad06529a5aa951088b508b8ee8a1b22a92196c80.png',
            title: 'Premium Brake Pad Set',
            text: 'Reliable, durable, OEM-quality brake pads.',
            price: '$89.99',
            link: '/dashboard/Buyer/productDetails'
        },
        {
            image: '/assets/DashBoard/Product-List/9e9f0c8a8ff9c421b071a949b5254f756008feda.png',
            title: 'Ventilated Brake Disc',
            text: 'Durable, high-performance disc with superior heat dissipation.',
            price: '$156.50',
            link: '/dashboard/Buyer/productDetails'
        },
        {
            image: '/assets/DashBoard/Product-List/8f7021f36c3320f745d27c50c48a6c425e2c3746.png',
            title: 'Master Cylinder',
            text: 'High-quality cylinder for consistent hydraulic pressure and smooth braking.',
            price: '$156.50',
            link: '/dashboard/Buyer/productDetails'
        },
        {
            image: '/assets/DashBoard/Product-List/38a8a73658e8c65e0d4eb4d6b94e02d73bde2ab4.png',
            title: 'Brake Caliper Assembly',
            text: 'Reliable caliper assembly for precise braking and long-lasting performance.',
            price: '$234.99',
            link: '/dashboard/Buyer/productDetails'
        },
        {
            image: '/assets/DashBoard/Product-List/d835ba22beeeac27b708ef89f7e547e4c76d2e1f.png',
            title: 'Flexible Brake Hose',
            text: 'Durable hose ensuring safe, efficient brake fluid flow and reliable performance.',
            price: '$45.75',
            link: '/dashboard/Buyer/productDetails'
        },
        {
            image: '/assets/DashBoard/Product-List/49c202fce38517da1c4435dfe808fe8dc09ee590.jpg',
            title: 'SUV / 4x4 Tires',
            text: 'Strong, all-terrain tires built for traction, durability, and smooth off-road performance.',
            price: '$250.00',
            link: '/dashboard/Buyer/productDetails'
        },
        {
            image: '/assets/DashBoard/Product-List/d2efbe0272d3f0fda3cbb61e472a965953a6906f.jpg',
            title: 'Flat-Top Piston',
            text: 'Flat-top pistons provide even compression for consistent and efficient engine performance.',
            price: '$80.00',
            link: '/dashboard/Buyer/productDetails'
        },
        {
            image: '/assets/DashBoard/Product-List/6be4f195339237bc4d3a9b66389db7d711505324.jpg',
            title: 'Alloy Wheels',
            text: 'Lightweight, stylish rims for better performance and sleek look.',
            price: '$350.00',
            link: '/dashboard/Buyer/productDetails'
        },
        {
            image: '/assets/DashBoard/Product-List/188329456e97ce6fa98c6abdfd7fa2919a0847d8.jpg',
            title: 'Forged Wheels',
            text: 'Lightweight, high-strength rims designed for superior performance and durability.',
            price: '$250.00',
            link: '/dashboard/Buyer/productDetails'
        }
    ];


    const [searchQuery, setSearchQuery] = useState('');
    const [sortOption, setSortOption] = useState('Relevance');

    // Handle search input change
    const handleSearchChange = (e) => {
        setSearchQuery(e.target.value);
    };

    // Handle sort dropdown change
    const handleSortChange = (e) => {
        setSortOption(e.target.value);
    };

    return (
        <div className="max-w-screen-xl mx-auto px-4 py-8">
            {/* Search and Sort Section */}
            <div className="flex items-center bg-white rounded-lg shadow-md px-4 py-2 border border-[#EB9000]">
                {/* Search Bar */}
                <button className="text-gray-500 mr-2">
                    <IoMdSearch className=' w-6 h-6' />
                </button>
                <input
                    type="text"
                    value={searchQuery}
                    onChange={handleSearchChange}
                    placeholder="Search products..."
                    className="w-full outline-none bg-transparent text-gray-700 placeholder-gray-400 focus:ring-0"
                />
            </div>

            {/* Sort Dropdown */}
            <div className="mb-5 mt-15 relative w-full">
                <select
                    value={sortOption}
                    onChange={handleSortChange}
                    className="bg-black text-white px-2 py-3 rounded-md shadow-md focus:outline-none focus:ring-2 focus:ring-orange-500 cursor-pointer appearance-none"
                >
                    <option value="Relevance">Sort by Relevance</option>
                    <option value="Price: Low to High">Sort by Price: Low to High</option>
                    <option value="Price: High to Low">Sort by Price: High to Low</option>
                    <option value="Newest">Sort by Newest</option>
                </select>

                {/* SVG Arrow */}
                <svg
                    className="absolute left-40 top-5 -translate-y-1/2 w-5 h-5 pointer-events-none text-white"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
                {products.map((product, index) => (
                    <div key={index} className="flex flex-col w-70 bg-white shadow-md rounded-lg overflow-hidden">
                        {/* Product Image */}
                        <Link href={product.link}>
                            <img src={product.image} alt={product.title} className="w-full h-48 object-cover cursor-pointer" />
                        </Link>

                        <div className='flex flex-col justify-between flex-grow bg-black text-white p-3'>
                            {/* Product Title */}
                            <h3 className="mt-4 text-md font-medium">{product.title}</h3>

                            {/* Product Text */}
                            <h3 className="mt-4 text-sm font-normal">{product.text}</h3>

                            <div className="flex items-center justify-between gap-3">
                                {/* Product Price */}
                                <p className="text-[#EB9000] text-sm mt-5">{product.price}</p>

                                {/* Add to Cart Button */}
                                <Link href="/dashboard/Buyer/cart">
                                    <button className="mt-4 px-3 py-2 bg-[#EB9000] text-white font-semibold rounded-md hover:bg-orange-600 transition-colors cursor-pointer">
                                        Add to Cart
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductCard;
