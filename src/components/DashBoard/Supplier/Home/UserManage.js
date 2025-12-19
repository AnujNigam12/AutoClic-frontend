"use client";
import { Eye } from "lucide-react";

export default function RecentOrders() {
  const orders = [
    {
      id: "#ORD-12500",
      buyer: "Garage Martin",
      product: "Brake Pads Set",
      qty: "4 Items",
      date: "2025-10-27",
      status: "Pending",
    },
    {
      id: "#ORD-12500",
      buyer: "Auto Service Plus",
      product: "Engine Oil 5W-30",
      qty: "12 Items",
      date: "2025-10-20",
      status: "Delivered",
    },
    {
      id: "#ORD-12500",
      buyer: "Mécanique Pro",
      product: "Air Filter",
      qty: "8 Items",
      date: "2025-10-18",
      status: "Shipped",
    },
    {
      id: "#ORD-12500",
      buyer: "Garage Dupont",
      product: "Spark Plugs",
      qty: "16 Items",
      date: "2025-10-22",
      status: "Delivered",
    },
  ];

  const statusColor = {
    Pending: "bg-orange-100 text-orange-600",
    Delivered: "bg-green-100 text-green-600",
    Shipped: "bg-blue-100 text-blue-600",
  };

  return (
    <div className="w-full mt-10 px-4 lg:px-6 text-black">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">Recent Orders</h2>
        <button className="bg-black text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-900">
          View All
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="py-4 px-4 font-semibold">Order ID</th>
              <th className="py-4 px-4 font-semibold">Buyer</th>
              <th className="py-4 px-4 font-semibold">Product</th>
              <th className="py-4 px-4 font-semibold">Qty</th>
              <th className="py-4 px-4 font-semibold">Date</th>
              <th className="py-4 px-4 font-semibold">Status</th>
              <th className="py-4 px-4 font-semibold">Details</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order, index) => (
              <tr
                key={index}
                className="border-b border-gray-200 hover:bg-gray-50 transition"
              >
                <td className="py-4 px-4">{order.id}</td>
                <td className="py-4 px-4">{order.buyer}</td>
                <td className="py-4 px-4">{order.product}</td>
                <td className="py-4 px-4">{order.qty}</td>
                <td className="py-4 px-4">{order.date}</td>

                <td className="py-4 px-4">
                  <span
                    className={`px-4 py-1 rounded-full text-xs font-semibold ${statusColor[order.status]}`}
                  >
                    {order.status}
                  </span>
                </td>

                <td className="py-4 px-4">
                  <button className="flex items-center gap-2 bg-black text-white px-4 py-1 rounded-full text-sm hover:bg-gray-900">
                    <Eye size={16} />
                    View Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
