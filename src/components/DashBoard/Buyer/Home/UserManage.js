
export default function UserManage() {
    return (
        <div className="mb-8">
      <div className="flex items-center justify-between mb-6">
        {/* Product Title and Counter */}
        <div className="text-2xl font-semibold text-black">User Management</div>
        <div className="flex items-center space-x-2">
          <button className="bg-black rounded-md px-5 py-2 font-semibold text-md">View All</button>
        </div>
      </div>
            <div className="overflow-x-auto shadow-md rounded-lg">
                <table className="min-w-full text-sm text-gray-700">
                    <thead className="bg-gray-100">
                        <tr className="border-b border-gray-300">
                            <th className="px-6 py-3 text-left">User</th>
                            <th className="px-6 py-3 text-left">Role</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="border-b border-gray-300">
                            <td className="px-6 py-4">Jane Deo</td>
                            <td className="px-6 py-4">Admin</td>
                        </tr>
                        <tr className="border-b border-gray-300">
                            <td className="px-6 py-4">John Smith</td>
                            <td className="px-6 py-4">User</td>
                        </tr>
                        <tr className="border-b border-gray-300">
                            <td className="px-6 py-4">Emily Johnsen</td>
                            <td className="px-6 py-4">User</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    )
}