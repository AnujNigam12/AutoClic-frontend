"use client";

export default function TopSellingProducts() {
  const products = [
    { id: 1, name: "Premium Brake Pads", amount: 12450, percent: 22 },
    { id: 2, name: "Engine Oil Filter", amount: 9680, percent: 18 },
    { id: 3, name: "LED Headlight Assembly", amount: 8120, percent: 15 },
    { id: 4, name: "Timing Belt Kit", amount: 6340, percent: 12 },
    { id: 5, name: "Spark Plug Set", amount: 5200, percent: 10 },
  ];

  return (
    <div className="w-full mt-10 px-4 lg:px-6 pb-25 text-black">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">Top Selling Products</h2>

        <button className="bg-black text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-900">
          View All
        </button>
      </div>

      {/* PRODUCTS LIST */}
      <div className="space-y-6">
        {products.map((item) => (
          <div key={item.id} className="flex flex-col gap-2 w-full">
            {/* NUM + NAME + PRICE */}
            <div className="flex justify-between items-start w-full">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-lg font-semibold">
                  {item.id}
                </div>
                <p className="font-semibold text-lg">{item.name}</p>
              </div>

              <div className="text-right">
                <p className="text-lg font-semibold">
                  ${item.amount.toLocaleString()}
                </p>
                <p className="text-gray-500 text-sm">{item.percent}%</p>
              </div>
            </div>

            {/* PROGRESS BAR */}
            <div className="w-full bg-gray-300 rounded-full h-2 overflow-hidden">
              <div
                className="h-2 bg-orange-500 rounded-full transition-all"
                style={{ width: `${item.percent}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
