'use client'
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { RiDeleteBin5Line } from "react-icons/ri";
import { LiaEdit } from "react-icons/lia";
import { FaEye } from "react-icons/fa";

export default function RoleTable() {
    const token = typeof window !== "undefined" ? localStorage.getItem("Token") : null;
    const [roles, setRoles] = useState([])

    const formatDate = (isoDate) => {
        const date = new Date(isoDate);

        const options = {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true
        };

        return date.toLocaleString("en-GB", options).replace(",", "");
    };

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/addUser/all`, {
                    method: "GET",
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`,
                    },
                });

                const data = await res.json();
                if (data.success) {
                    console.log(data);
                    // Format date here
                    const formattedUsers = data.data.map(user => ({
                        ...user,
                        createdAtFormatted: formatDate(user.createdAt),
                        updatedAtFormatted: formatDate(user.updatedAt)
                    }));

                    setRoles(formattedUsers);
                } else {
                    console.log("data.message");
                    toast.error(data.message || "Something went wrong");
                }
            } catch (err) {
                toast.error(err.message);
            }
        }

        fetchUser();
    }, [token])
    return (
        <section className="p-6 text-black">
            <div className="flex justify-between items-center mb-6">
                <div className="p-4 space-y-4 w-full">
                    {/* Search Bar */}
                    <div className="relative flex items-center">
                        {/* left search icon (decorative) */}
                        <svg
                            className="absolute left-3 w-4 h-4 text-gray-500 pointer-events-none"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            aria-hidden="true"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z"
                            />
                        </svg>

                        <input
                            type="text"
                            placeholder="Search by order ID or product name"
                            className="w-full pl-10 p-2 border border-[#EB9000] rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                            aria-label="Search by order ID or product name"
                        />
                    </div>

                    {/* Tab Navigation */}
                    <div className="flex space-x-4 text-sm font-medium gap-10">
                        <div className="relative w-50">
                            <select className="w-full border border-[#EB9000] text-black rounded-md px-3 py-2 focus:ring-2 focus:ring-orange-400 outline-none appearance-none">
                                <option>All Status</option>
                            </select>

                            {/* SVG Arrow */}
                            <svg
                                className="absolute right-2 top-2/6 -translate-y-1/2 w-5 h-5 pointer-events-none text-gray-800"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                        <div className="relative w-55">
                            <select className="w-full border border-[#EB9000] text-black rounded-md px-3 py-2 focus:ring-2 focus:ring-orange-400 outline-none appearance-none">
                                <option>Newest</option>
                                <option>Oldest</option>
                                <option>A to Z</option>
                            </select>

                            {/* SVG Arrow */}
                            <svg
                                className="absolute right-2 top-2/6 -translate-y-1/2 w-5 h-5 pointer-events-none text-gray-800"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>

                        <div className="mb-5 relative ml-[50%]">
                            <Link href='/dashboard/Buyer/addRole'>
                                <p
                                    className="bg-[#EB9000] text-white px-3 py-2 w-25 rounded-md shadow-md semibold"
                                >
                                    + Add Role
                                </p>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            <table className="w-full table-auto border-collapse text-left text-sm">
                <thead>
                    <tr className="bg-[#EB9000] text-white">
                        <th className="p-3 py-5 rounded-l-lg">Role Name</th>
                        <th className="p-3 py-5">Description</th>
                        <th className="p-3 py-5">Permissions</th>
                        <th className="p-3 py-5">Assigned Users</th>
                        <th className="p-3 py-5 rounded-r-lg">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        roles.length > 0 && (
                            roles.map((role, index) => (
                                <tr key={index} className="border-b border-[#EB9000]">
                                    <td className="p-3 my-3">{role.name}</td>
                                    <td className="p-3 my-3">{role.description}</td>
                                    <td className="p-3 my-3">
    {role.permissions.map((per, idx) => (
        <div key={idx} className="border-b py-1">
            <strong>{per.group}</strong>: {per.permission.join(', ')}
        </div>
    ))}
</td>

                                    <td className="p-3 my-3">{role.assignedUsers}</td>
                                    <td className="p-3 my-3 flex gap-1"><FaEye className='text-[#EB9000]' /><LiaEdit className='text-[#EB9000]' /><RiDeleteBin5Line className='text-[#DC2626]' /></td>
                                </tr>
                            ))
                        )
                    }
                </tbody>
                <p className='mt-10'>Showing 1 to 10 of 12 roles</p>
            </table>

            {/* Pagination */}
            <div className="flex justify-center mb-10 gap-3">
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
