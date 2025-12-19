// components/ShippingEstimator.js
import { useState } from "react";

const ShippingEstimator = () => {
  const [zipCode, setZipCode] = useState("");
  const [carrier, setCarrier] = useState("");

  return (
    <div className="mx-20 my-10 rounded-lg">
      <h2 className="text-2xl font-semibold text-black mb-4">Shipping Estimator</h2>
      <div className="mb-4">
        <label htmlFor="zipCode" className="block text-sm font-medium text-gray-800">Zip/Postal Code</label>
        <input
          type="text"
          id="zipCode"
          className="mt-1 p-2 w-full border border-[#EB9000] placeholder-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
          placeholder="Enter zip code"
          value={zipCode}
          onChange={(e) => setZipCode(e.target.value)}
        />
      </div>
      <div className="mb-4">
        <label htmlFor="carrier" className="block text-sm font-medium text-gray-800">Shipping Carrier</label>
        <select
          id="carrier"
          className="mt-1 p-2 w-full border border-[#EB9000] rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-500"
          value={carrier}
          onChange={(e) => setCarrier(e.target.value)}
        >
          <option value="">Select carrier</option>
          <option value="Standard (5-7 days)">Standard (5-7 days)</option>
          <option value="Express (2-3 days)">Express (2-3 days)</option>
          <option value="Overnight">Overnight</option>
        </select>
      </div>
      <button className="mt-4 ml-[82%] bg-[#EB9000] w-50 text-white py-2 px-4 rounded-md hover:border hover:text-[#EB9000] hover:border-[#EB9000] hover:bg-white font-semibold">
        Estimate Shipping
      </button>
    </div>
  );
};

export default ShippingEstimator;
