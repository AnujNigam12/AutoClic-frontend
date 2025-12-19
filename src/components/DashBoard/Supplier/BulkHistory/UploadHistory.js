import { EyeIcon, ArrowDownTrayIcon } from "@heroicons/react/24/outline";
import { IoIosArrowForward, IoIosArrowBack } from "react-icons/io";

export default function UploadHistory() {
  const data = [
    {
      date: "Oct 24, 2025 10:30 AM",
      file: "products_batch_001.xlsx",
      user: "Admin User",
      total: 115,
      success: 148,
      failed: 2,
      status: "Delivered",
    },
    {
      date: "Oct 20, 2025 9:25 PM",
      file: "products_batch_002.csv",
      user: "John Doe",
      total: 200,
      success: 200,
      failed: 0,
      status: "Delivered",
    },
    {
      date: "Oct 18, 2025 9:00 AM",
      file: "products_batch_003.xlsx",
      user: "Admin User",
      total: 75,
      success: 60,
      failed: 15,
      status: "Delivered",
    },
  ];

  return (
    <div className="p-6 md:p-10 text-black">

      {/* Title */}
      <div>
        <h2 className="text-2xl font-bold">Upload History</h2>
        <p className="text-gray-500">Set pricing and manage stock levels</p>
      </div>

      {/* Table */}
      <div className="overflow-x-auto mt-6 rounded-xl border border-[#EB9000]">
        <table className="min-w-full border-collapse">
          <thead>
            <tr className="bg-[#EB9000] text-white">
              <th className="py-6 px-4 text-left">Upload Date</th>
              <th className="py-6 px-4 text-left">File Name</th>
              <th className="py-6 px-4 text-left">Uploaded By</th>
              <th className="py-6 px-4 text-center">Total Records</th>
              <th className="py-6 px-4 text-center">Success</th>
              <th className="py-6 px-4 text-center">Failed</th>
              <th className="py-6 px-4 text-center">Status</th>
              <th className="py-6 px-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {data.map((row, idx) => (
              <tr
                key={idx}
                className="border-b border-[#EB9000] hover:bg-gray-50 transition"
              >
                <td className="py-8 px-4">{row.date}</td>
                <td className="py-8 px-4">{row.file}</td>
                <td className="py-8 px-4">{row.user}</td>
                <td className="py-8 px-4 text-center">{row.total}</td>
                <td className="py-8 px-4 text-center text-green-500 font-semibold">
                  {row.success}
                </td>
                <td className="py-3 px-4 text-center text-red-500 font-semibold">
                  {row.failed}
                </td>
                <td className="py-3 px-4 text-center">
                  <span className="bg-green-100 text-green-600 py-1 px-3 rounded-full text-sm">
                    {row.status}
                  </span>
                </td>
                <td className="py-9 px-4 text-center flex justify-center gap-3">
                  <button className="text-orange-500 hover:text-orange-600">
                    <EyeIcon className="w-5 h-5" />
                  </button>
                  <button className="text-gray-600 hover:text-gray-800">
                    <ArrowDownTrayIcon className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className='mt-10'>Showing 1 to 10 of 12 roles</p>

      {/* Pagination */}
      <div className="flex justify-center mb-10 gap-3">
        <button
          //   onClick={() => setCurrentPage(Math.max(currentPage - 1, 1))}
          className="px-4 py-2 border border-[#EB9000] text-black rounded-full hover:bg-[#EB9000] hover:text-white"
        >
          <IoIosArrowBack />
        </button>
        {/* <span className="px-4 py-2 text-lg">{currentPage}</span> */}
        <span className="px-4 py-2 text-lg bg-[#EB9000] text-white rounded-full">1</span>
        <span className="px-4 py-2 text-lg border border-[#EB9000] hover:bg-[#EB9000] hover:text-white text-black rounded-full">2</span>
        <span className="px-4 py-2 text-lg border border-[#EB9000] hover:bg-[#EB9000] hover:text-white text-black rounded-full">3</span>
        <button
          //   onClick={() => setCurrentPage(Math.min(currentPage + 1, Math.ceil(products.length / itemsPerPage)))}
          className="px-4 py-2 border border-[#EB9000] text-black rounded-full hover:bg-[#EB9000] hover:text-white"
        >
          <IoIosArrowForward />
        </button>
      </div>

    </div>
  );
}
