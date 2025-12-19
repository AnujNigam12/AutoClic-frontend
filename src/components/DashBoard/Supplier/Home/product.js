'use client'

import Image from 'next/image';
import { useState } from 'react';
import { IoArrowForward, IoArrowBackSharp } from "react-icons/io5";

const Product = () => {
  const handleArrowClick = (direction) => {
    // Handle the carousel scrolling logic here
    console.log(`Scrolling ${direction}`);
  };

  return (
    <section className="">
      <div className="flex items-center justify-between mb-6">
        {/* Product Title and Counter */}
        <div className="text-2xl font-semibold text-black">Product</div>
        <div className="flex items-center space-x-2">
          <button className="bg-black rounded-md px-5 py-2 text-white font-semibold text-md">View All</button>
        </div>
      </div>

      {/* Product Carousel */}
      <div className="relative flex items-center space-x-4">
        {/* Left Arrow */}
        <button
          onClick={() => handleArrowClick('left')}
          className="absolute left-0 z-10 -mt-5 bg-white p-2 rounded-full shadow-lg border border-[#EB9000] hover:bg-gray-200 focus:outline-none"
        >
          <span className="text-[#EB9000]"><IoArrowBackSharp /></span>
        </button>

        <div className="flex overflow-x-auto no-scrollbar mx-20">
          <div className="flex-shrink-0 w-64 sm:w-72 lg:w-70 bg-gray-100 p-4 rounded-lg shadow-md">
            <Image src="/assets/DashBoard/Supplier/product.jpg" alt="Rims" width={150} height={100} className="rounded-lg w-full h-[150px]" />
            <div className="text-center mt-2 font-medium text-gray-700">Rims</div>
          </div>
          <div className="flex-shrink-0 w-64 sm:w-72 lg:w-70 bg-gray-100 p-4 rounded-lg shadow-md">
            <Image src="/assets/DashBoard/Supplier/product2.jpg" alt="Tires" width={150} height={100} className="rounded-lg w-full h-[150px]" />
            <div className="text-center mt-2 font-medium text-gray-700">Tires</div>
          </div>
          <div className="flex-shrink-0 w-64 sm:w-72 lg:w-70 bg-gray-100 p-4 rounded-lg shadow-md">
            <Image src="/assets/DashBoard/Supplier/product3.jpg" alt="Accessories" width={150} height={100} className="rounded-lg w-full h-[150px]" />
            <div className="text-center mt-2 font-medium text-gray-700">Car Spare Parts</div>
          </div>
        </div>

        {/* Right Arrow */}
        <button
          onClick={() => handleArrowClick('right')}
          className="absolute right-0 z-10 -mt-5 bg-white p-2 rounded-full shadow-lg border border-[#EB9000] hover:bg-gray-200 focus:outline-none"
        >
          <span className="text-[#EB9000]"><IoArrowForward /></span>
        </button>
      </div>
    </section>
  );
}

export default Product;
