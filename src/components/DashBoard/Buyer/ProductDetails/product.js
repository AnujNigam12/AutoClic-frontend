'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const ProductPage = () => {
  const [quantity, setQuantity] = useState(1);

  const handleIncrement = () => {
    setQuantity(quantity + 1);
  };

  const handleDecrement = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  return (
    <div className="max-w-screen-xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-16">
        {/* Product Image */}
        <div className="">
          <img
            src="/assets/DashBoard/Product-List/6be4f195339237bc4d3a9b66389db7d711505324.jpg" // Replace with your image path or URL
            alt="Alloy Wheels"
            className="w-100 h-auto rounded-lg shadow-lg object-cover"
          />
        </div>

        {/* Product Details */}
        <div className="flex-1 mr-20">
          <h2 className="text-2xl font-semibold text-black">Alloy Wheels <span className='font-normal'>16" Wheel Cover: 8 Spoke, Silver, High Impact Plastic, 4 Pack</span></h2>
          <p className="text-gray-500 mt-7">Part #: AC229</p>
          <p className="text-gray-700">30-day replacement if defective</p>

          {/* Product Rating */}
          <div className="flex items-center">
            <span className="text-[#EB9000] text-2xl">★★★★★</span>
          </div>

          {/* Product Price */}
          <div className="text-xl font-semibold text-[#EB9000]">$350.00</div>       
        </div>
      </div>

      <div className="flex flex-col lg:flex-row mt-12 gap-36">
        {/* Product Image */}
        <div className="">
          <img
            src="/assets/DashBoard/Product-List/a3a669526e17b1adc6e3b21fd69b9bbb1c912ef7.jpg" // Replace with your image path or URL
            alt="Alloy Wheels"
            className="w-80 h-auto object-cover"
          />
        </div>

        {/* Product Details */}
        <div className="flex-1 mr-20">
          <h2 className="text-xl font-semibold text-gray-800">Description</h2>

          {/* Product Description */}
          <p className="mt-6 text-black">
            The XXR Model 517 <span className='font-bold text-lg'>Alloy Wheel</span> combines strength, precision, and style with its lightweight design and aggressive concave look — perfect for high-performance and everyday driving.
          </p>          
        </div>
      </div>

      <div className="flex flex-col lg:flex-row mt-12 gap-36">
        {/* Product Image */}
        <div className=" bg-white">
          <img
            src="/assets/DashBoard/Product-List/fcfe7089470ee6fbd0b7fb44cd0d8558b975831e.jpg"
            alt="Alloy Wheels"
            className="w-80 h-auto object-cover"
          />
        </div>

        {/* Product Details */}
        <div className="flex-1 mr-20">
          {/* Quantity Selector and Add to Cart Button */}
          <div className="flex items-center mt-6 gap-4">
              <input type='number' className="w-15 border border-[#EB9000] text-black rounded-md px-3 py-2 focus:ring-2 focus:ring-orange-400 outline-none" defaultValue={1} />

              <Link href="/dashboard/Buyer/cart">
            <button className="bg-[#EB9000] text-white font-semibold px-6 py-2 rounded-md shadow-md hover:bg-orange-600 focus:outline-none transition-all">
              Add to Cart
            </button>
            </Link>
          </div>          
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
