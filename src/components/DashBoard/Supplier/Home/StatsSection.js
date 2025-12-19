"use client";

import Image from "next/image";

const stats = [
  { id: 1, title: "Total Products", icon: '/assets/DashBoard/Home/order.svg', value: 3, progressPercent: 50, highlighted: true },
  { id: 2, title: "Pending Orders", icon: '/assets/DashBoard/Home/order1.svg', value: 1, progressPercent: 50 },
  { id: 3, title: "Revenue This Month", icon: '/assets/DashBoard/Home/package.svg', value: 1, progressPercent: 50 },
  { id: 4, title: "New Messages", icon: '/assets/DashBoard/Home/activities.svg', value: 2, progressPercent: 50 },
];

// 🔸 Circular Indicator Component (progress ring with white center)
const CircularIndicator = ({ progressPercent = 50, value }) => {
  const radius = 12; // circle radius
  const circumference = 2 * Math.PI * radius;
  const progress = circumference - (progressPercent / 100) * circumference;

  return (
    <div className="relative w-10 h-10 flex items-center justify-center">
      <svg className="w-full h-full  transform -rotate-90" viewBox="0 0 36 36">
        {/* Gray background ring */}
        <circle
          stroke="#bdb6b6ff"
          strokeWidth="7"
          fill="transparent"
          r={radius}
          cx="18"
          cy="18"
        />
        {/* Orange progress ring */}
        <circle
          stroke="#EB9000"
          strokeWidth="7"
          fill="transparent"
          r={radius}
          strokeDasharray={circumference}
          strokeDashoffset={progress}
          strokeLinecap="round"
          cx="18"
          cy="18"
        />
      </svg>

      {/* Center white circle and value */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-7 h-7 bg-white rounded-full flex items-center justify-center text-[12px] font-semibold text-gray-900 shadow-inner">
          {value}
        </div>
      </div>
    </div>
  );
};

export default function StatsSection() {
  return (
    <div className="flex flex-wrap justify-start gap-5 sm:gap-10 md:gap-14 p-6">
      {stats.map((item) => (
        <div
          key={item.id}
          className={`flex w-50 flex-col items-center justify-center p-6 rounded-xl transition-all duration-300 ${
            item.highlighted
              ? "bg-white shadow-[0_4px_20px_#023C4C33]"
              : "bg-gray-50 shadow-sm hover:shadow-md"
          }`}
        >
          {/* Icon */}
          <Image width={50} height={50} src={item.icon} className="w-10 h-10 text-gray-900" alt="Activity" />

          {/* Title */}
          <h3 className="mt-3 text-base font-semibold text-gray-800 text-center">
            {item.title}
          </h3>

          {/* Circular progress indicator */}
          <div className="mt-3">
            <CircularIndicator value={item.value} progressPercent={item.progressPercent} />
          </div>
        </div>
      ))}
    </div>
  );
}
