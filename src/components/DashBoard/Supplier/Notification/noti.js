'use client'
const noti = [
    { message: "Order #125686 has been shipped", date: "April 17, 2025" },
    { message: "Special offer on brake pads valid through April 30", date: "April 15, 2025" },
    { message: "Your RFO #256984 has been received a new quote", date: "April 17, 2025" },
    { message: "Order #256894 has been delivered", date: "April 12, 2025" },
    { message: "Order #115684 has been confirmed", date: "April 5, 2025" },
    { message: "Don’t miss our spring sale on filters!", date: "May 17, 2025" },
    { message: "Your profile information was updated", date: "June 17, 2025" },
];

export default function NotiForm() {
    return (
        <section className="p-6 text-black">
            <div className="border border-orange-400 rounded-xl p-4 md:p-6 w-full">
                <div className="divide-y divide-orange-300">
                    {noti.map((item, index) => (
                        <div
                            key={index}
                            className={`flex flex-col md:flex-row justify-between items-start md:items-center px-3 py-4 
            ${index === 0 ? "bg-[#D9D9D933] rounded-md" : ""}
            `}
                        >
                            <p className="text-gray-800 text-sm md:text-base">{item.message}</p>
                            <p className="text-gray-700 mt-1 md:mt-0 text-sm md:text-base">{item.date}</p>
                        </div>
                    ))}
                </div>
            </div>

            <p className=' mx-4 mt-5'>Showing 1 to 10 of 12 notifications</p>

            {/* Pagination */}
            <div className="flex justify-center mb-10 mt-5 gap-3">
                <button
                    //   onClick={() => setCurrentPage(Math.max(currentPage - 1, 1))}
                    className="px-4 py-2 border border-[#EB9000] text-black rounded-full hover:bg-[#EB9000] hover:text-white"
                >
                    &lt;
                </button>
                {/* <span className="px-4 py-2 text-lg">{currentPage}</span> */}
                <span className="px-4 py-1 text-lg bg-[#EB9000] text-white rounded-full">1</span>
                <span className="px-4 py-1 text-lg border border-[#EB9000] hover:bg-[#EB9000] hover:text-white text-black rounded-full">2</span>
                <span className="px-4 py-1 text-lg border border-[#EB9000] hover:bg-[#EB9000] hover:text-white text-black rounded-full">3</span>
                <button
                    //   onClick={() => setCurrentPage(Math.min(currentPage + 1, Math.ceil(products.length / itemsPerPage)))}
                    className="px-4 py-2 border border-[#EB9000] text-black rounded-full hover:bg-[#EB9000] hover:text-white"
                >
                    &gt;
                </button>
            </div>
        </section>
    );
}
