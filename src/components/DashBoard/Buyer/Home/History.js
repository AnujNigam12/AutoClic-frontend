
export default function History() {
    return (
        <div className="mb-15">
            <h2 className="text-2xl font-semibold text-black">Order History</h2>
            <div className="overflow-x-auto mt-5">
                <table className="min-w-full text-md text-black">
                    <thead className="bg-gray-100 border-b-2 border-gray-300">
                        <tr>
                            <th className="px-6 py-3 text-lg text-left">Order ID</th>
                            <th className="px-6 py-3 text-lg text-left">Date</th>
                            <th className="px-6 py-3 text-lg text-left">Status</th>
                            <th className="px-6 py-3 text-lg text-left">Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="px-6 py-4">202658</td>
                            <td className="px-6 py-4">2025-06-23</td>
                            <td className="px-6 py-4 text-yellow-500"><span className="bg-[#EB900033] px-5 py-2 rounded-full">Pending</span></td>
                            <td className="px-6 py-4">$250.00</td>
                        </tr>
                        <tr>
                            <td className="px-6 py-4">236708</td>
                            <td className="px-6 py-4">2025-02-23</td>
                            <td className="px-6 py-4 text-green-500"><span className="bg-[#CDFFDF] px-5 py-2 rounded-full">Delivered</span></td>
                            <td className="px-6 py-4">$210.00</td>
                        </tr>
                        <tr>
                            <td className="px-6 py-4">962580</td>
                            <td className="px-6 py-4">2025-02-23</td>
                            <td className="px-6 py-4 text-red-500"><span className="bg-[#DC262633] px-5 py-2 rounded-full">Cancelled</span></td>
                            <td className="px-6 py-4">$300.00</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    )
}