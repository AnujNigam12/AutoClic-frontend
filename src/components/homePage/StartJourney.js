import React from "react";

export default function StartJourney() {
  return (
    <div className="py-30 bg-white font-poppins">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="sm:text-start sm:w-[50%] ml-7">
          <h2 className="text-3xl font-extrabold text-gray-900">
            Your Journey Made Simple
          </h2>
          <p className="mt-4 text-lg text-gray-700 font-light">
            From signup to delivery, our platform makes every step simple
            and efficient. Getting started takes only a few minutes, and
            you’ll instantly gain access to thousands of products and
            verified suppliers across Europe.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Step 1 */}
          <div className="flex flex-col items-center bg-gray-50 p-6 rounded-lg shadow-lg">
            <div className="h-12 w-12 flex items-center justify-center bg-black text-white rounded-full mb-4">
              1
            </div>
            <h3 className="text-xl font-semibold text-gray-900">Register</h3>
            <p className="text-center text-gray-500">
              Create your account as buyer or supplier.
            </p>
          </div>

          {/* Step 2 */}
          <div className="flex flex-col items-center bg-gray-50 p-6 rounded-lg shadow-lg">
            <div className="h-12 w-12 flex items-center justify-center bg-black text-white rounded-full mb-4">
              2
            </div>
            <h3 className="text-xl font-semibold text-gray-900">Search Products</h3>
            <p className="text-center text-gray-500">
              Browse millions of automotive parts.
            </p>
          </div>

          {/* Step 3 */}
          <div className="flex flex-col items-center bg-gray-50 p-6 rounded-lg shadow-lg">
            <div className="h-12 w-12 flex items-center justify-center bg-black text-white rounded-full mb-4">
              3
            </div>
            <h3 className="text-xl font-semibold text-gray-900">Compare & Order</h3>
            <p className="text-center text-gray-500">
              Compare prices and place orders.
            </p>
          </div>

          {/* Step 4 */}
          <div className="flex flex-col items-center bg-gray-50 p-6 rounded-lg shadow-lg">
            <div className="h-12 w-12 flex items-center justify-center bg-black text-white rounded-full mb-4">
              4
            </div>
            <h3 className="text-xl font-semibold text-gray-900">Get Delivery</h3>
            <p className="text-center text-gray-500">
              Fast delivery to your location.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
