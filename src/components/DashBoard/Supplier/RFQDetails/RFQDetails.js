import Image from "next/image";
import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";

export default function RFQDetails() {
  const [openItem, setOpenItem] = useState(null);

  const toggleItem = (index) => {
    setOpenItem(openItem === index ? null : index);
  };

  const products = [
    {
      name: "Industrial Sensors (Model X200)",
      quantity: 500,
      tags: ["Electrical Components", "Car Battery SW"],
      img: "/assets/DashBoard/Product-List/6be4f195339237bc4d3a9b66389db7d711505324.jpg", // Replace with actual path
    },
    {
      name: "Mounting Brackets (Stainless Steel)",
      quantity: 500,
      tags: ["Body Parts", "Alternator"],
      img: "/assets/DashBoard/Product-List/49c202fce38517da1c4435dfe808fe8dc09ee590.jpg",
    },
    {
      name: "Break Discs",
      quantity: 500,
      tags: ["Brakes & Suspension", "Tools & Equipment"],
      img: "/assets/DashBoard/Product-List/d835ba22beeeac27b708ef89f7e547e4c76d2e1f.png",
    },
  ];

  const productivity = [
    { id: 1, name: "Industrial Sensors (Model X200)", qty: 500 },
    { id: 2, name: "Mounting Brackets (Stainless Steel)", qty: 500 },
    { id: 3, name: "Break Discs", qty: 500 },
  ];

  const [prices, setPrices] = useState({
    1: 0,
    2: 0,
    3: 0,
  });

  const handlePriceChange = (id, value) => {
    setPrices({ ...prices, [id]: parseFloat(value) || 0 });
  };

  const total = Object.entries(prices).reduce((sum, [id, price]) => {
    const product = productivity.find(p => p.id == id);
    return sum + product.qty * price;
  }, 0);

  return (
    <div className="text-black">

        {/* Top Card */}
        <div className="mx-10 bg-white shadow rounded-xl p-10 mb-6">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">

            {/* Left section */}
            <div className="flex items-start gap-4">
              <Image
                src="/assets/HomePage/testimonial-user.jpg"
                width={60}
                height={60}
                alt="profile"
                className="rounded-full h-14"
              />

              <div>
                <h3 className="text-xl font-semibold">Tech Solutions Inc.</h3>
                <p className="text-gray-600">John Anderson</p>
              </div>
            </div>

            {/* Status badge */}
            <span className="bg-blue-100 text-blue-700 text-sm px-4 py-1 rounded-full">
              New
            </span>
          </div>

          {/* Contact Info */}
          <div className="mt-6 p-5 space-y-4 text-gray-700">
            <div>
              <p className="font-medium">Email</p>
              <a
                className="text-blue-600 underline"
                href="mailto:j.anderson@techsolutions.com"
              >
                j.anderson@techsolutions.com
              </a>
            </div>

            <div>
              <p className="font-medium">Phone</p>
              <p>+1 (555) 123-4567</p>
            </div>

            <div>
              <p className="font-medium">Address</p>
              <p>1234 Innovation Drive, San Francisco, CA 94105, USA</p>
            </div>

            <div>
              <p className="font-medium">RFQ Received</p>
              <p>October 28, 2025 at 05:30</p>
            </div>
          </div>
        </div>

        {/* Requested Products */}
        <div className="mx-10 bg-white p-15 shadow rounded-xl mb-6">
          <h3 className="text-xl font-bold mb-4">Requested Products</h3>

          {/* Product rows */}
          <div className="space-y-4">
            {products.map((product, index) => (
              <div
                key={index}
                className="border border-amber-400 rounded-lg overflow-hidden"
              >
                <button
                  className="w-full flex items-center justify-between p-4"
                  onClick={() => toggleItem(index)}
                >
                  {/* Left side */}
                  <div className="flex items-center gap-4">
                    <Image
                      src={product.img}
                      width={55}
                      height={55}
                      alt="product"
                      className="rounded-full border h-15"
                    />

                    <div>
                      <p className="font-semibold text-start">{product.name}</p>

                      <div className="flex flex-wrap gap-2 mt-1">
                        {product.tags.map((tag, i) => (
                          <span
                            key={i}
                            className="bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded-md"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right side */}
                  <div className="text-right pr-4">
                    <p className="text-gray-500 text-sm">Quantity</p>
                    <p className="font-semibold">{product.quantity} units</p>
                  </div>

                  <FiChevronDown
                    className={`text-2xl transition-transform ${openItem === index ? "rotate-180" : ""
                      }`}
                  />
                </button>

                {/* Collapsible body */}
                {openItem === index && (
                  <div className="p-4 border-t bg-gray-50 text-gray-700">
                    <p className="text-sm">Additional product details here…</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="bg-gray-100 mt-6 rounded-lg p-4">
            <div className="flex justify-between py-2">
              <span>Total Products</span>
              <span className="font-semibold">3 items</span>
            </div>

            <div className="flex justify-between py-2">
              <span>Total Quantity</span>
              <span className="font-semibold">1,500 units</span>
            </div>
          </div>
        </div>

      <div className="mx-10 p-15 bg-white rounded-lg shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Submit Quotation</h2>

        {/* Product Pricing */}
        <h3 className="text-md font-semibold mb-3">Product Pricing</h3>

        {productivity.map(product => (
          <div
            key={product.id}
            className="border border-[#EB9000] rounded-lg p-4 mb-4 "
          >
            <h4 className="font-semibold">{product.name}</h4>
            <p className="text-sm text-gray-600 mb-3">
              Quantity: {product.qty} units
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              {/* Price per unit */}
              <div>
                <label className="text-sm font-medium">Price Per Unit ($)</label>
                <input
                  type="number"
                  step="0.01"
                  className="w-full border border-[#EB9000] rounded-lg px-3 py-2 mt-1"
                  value={prices[product.id]}
                  onChange={(e) => handlePriceChange(product.id, e.target.value)}
                />
              </div>

              {/* Total price */}
              <div>
                <label className="text-sm font-medium">Total Price ($)</label>
                <input
                  disabled
                  className="w-full border border-[#EB9000] rounded-lg px-3 py-2 mt-1 bg-gray-100"
                  value={(product.qty * prices[product.id]).toFixed(2)}
                />
              </div>
            </div>
          </div>
        ))}

        {/* Grand Total */}
        <div className="bg-blue-50 p-4 rounded-lg flex justify-between items-center mb-6">
          <h3 className="font-semibold">Grand Total</h3>
          <span className="text-blue-600 font-bold text-lg">${total.toFixed(2)}</span>
        </div>

        {/* Delivery + Payment */}
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="text-sm font-medium">Estimated Delivery (Days)</label>
            <input
              type="number"
              className="w-full border border-[#EB9000] rounded-lg px-3 py-2 mt-1"
              placeholder="e.g. 30"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Payment Terms</label>
            <select
              className="w-full border border-[#EB9000] rounded-lg px-3 py-2 mt-1"
            >
              <option>Select payment terms</option>
              <option>Net 30</option>
              <option>Net 45</option>
              <option>Net 60</option>
            </select>
          </div>
        </div>

        {/* Remarks */}
        <label className="text-sm font-medium">Additional Note / Remarks</label>
        <textarea
          className="w-full border border-[#EB9000] rounded-lg px-3 py-2 mt-1 mb-6"
          rows={3}
          placeholder="Add any additional information, terms, or conditions..."
        ></textarea>

        {/* Buttons */}
        <div className="flex justify-end gap-4">
          <button className="px-6 py-2 border rounded-lg text-gray-600 bg-gray-100">
            Decline
          </button>
          <button className="px-6 py-2 bg-[#EB9000] text-white rounded-lg">
            Submit Quotation
          </button>
        </div>
      </div>
    </div>
  );
}
