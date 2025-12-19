export default function FilterSidebar() {
    return (
        <div className="w-full max-w-sm bg-white p-10 rounded-lg shadow-sm border border-gray-200">

            {/* ---------------- Brand ---------------- */}
            <div className="mb-6 mx-5">
                <h3 className="font-semibold text-gray-800 mb-3">Brand</h3>

                <div className="space-y-2 text-gray-700">
                    <label className="flex items-center gap-2">
                        <input type="checkbox" className="w-4 h-4 accent-[#EB9000]" />
                        Bosch
                    </label>

                    <label className="flex items-center gap-2">
                        <input type="checkbox" className="w-4 h-4 accent-[#EB9000]" defaultChecked />
                        Continental
                    </label>

                    <label className="flex items-center gap-2">
                        <input type="checkbox" className="w-4 h-4 accent-[#EB9000]" />
                        Denso
                    </label>
                </div>
            </div>

            <hr className="border-[#EB9000] my-10" />

            {/* ---------------- Vehicle ---------------- */}
            <div className="mb-6 mx-5">
                <h3 className="font-semibold text-gray-800 mb-3">Vehicle</h3>

                {/* Model */}
                <div className="relative w-full">
                    <select className="w-full border border-[#EB9000] text-black rounded-md px-3 py-2 mb-4 focus:ring-2 focus:ring-orange-400 outline-none appearance-none">
                        <option>Select Model</option>
                    </select>

                    {/* SVG Arrow */}
                    <svg
                        className="absolute right-6 top-1/3 -translate-y-1/2 w-5 h-5 pointer-events-none text-gray-800"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                </div>

                {/* Year */}
                <div className="relative w-full">
                    <select className="w-full border border-[#EB9000] text-black rounded-md px-3 py-2 focus:ring-2 focus:ring-orange-400 outline-none appearance-none">
                        <option>Select Year</option>
                    </select>

                    {/* SVG Arrow */}
                    <svg
                        className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 pointer-events-none text-gray-800"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                </div>
            </div>

            <hr className="border-[#EB9000] my-10" />

            {/* ---------------- Price Range ---------------- */}
            <div className="mb-6 mx-5">
                <h3 className="font-semibold text-gray-800 mb-3">Price Range</h3>

                <input
                    type="range"
                    min="0"
                    max="1000"
                    className="w-full accent-[#EB9000] bg-gray-100"
                />

                <div className="flex justify-between text-sm text-gray-600 mt-2">
                    <span>$0</span>
                    <span>$500</span>
                    <span>$1000+</span>
                </div>
            </div>

            <hr className="border-[#EB9000] my-10" />

            {/* ---------------- Compatibility ---------------- */}
            <div className="mb-6 mx-5">
                <h3 className="font-semibold text-gray-800 mb-3">Compatibility</h3>

                <label className="flex items-center gap-2 text-gray-700">
                    <input type="checkbox" className="w-4 h-4 mr-2 accent-[#EB9000]" defaultChecked />
                    Show only compatible products
                </label>
            </div>

            <hr className="border-[#EB9000] my-10" />

            {/* ---------------- Rating ---------------- */}
            <div className="mb-6 mx-5">
                <h3 className="font-semibold text-gray-800 mb-3">Rating</h3>

                <div className="flex text-[#EB9000] text-xl">
                    {Array(5).fill(0).map((_, i) => (
                        <span key={i}>★</span>
                    ))}
                </div>
            </div>

            <hr className="border-[#EB9000] my-10" />

            {/* ---------------- Apply Button ---------------- */}
            <button className="w-full bg-[#EB9000] hover:bg-orange-600 text-white font-semibold py-3 rounded-md transition">
                Apply Filters
            </button>
        </div>
    );
}
