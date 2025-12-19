'use client';
import { useState } from "react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

export default function AddUserForm() {
    const router = useRouter();
    const token = typeof window !== "undefined" ? localStorage.getItem("Token") : null;
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        role: "",
        status: "",
        address: "",
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async () => {
        setLoading(true);

        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/addUser/add-user`, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify(form),
            });

            const data = await res.json();
            if (data.success) {
                console.log(data);
                toast.success("User added successfully!");
                router.push("/dashboard/Buyer/userList")
                setForm({
                    name: "",
                    email: "",
                    phone: "",
                    role: "",
                    status: "",
                    address: "",
                });
            } else {
                console.log("data.message");
                toast.error(data.message || "Something went wrong");
            }
        } catch (err) {
            toast.error(err.message);
        } finally {
            setLoading(false);
        }
    };
    return (
        <div className="p-6 md:p-10 rounded-lg text-black">
            {/* Basic Information */}
            <h2 className="text-lg font-semibold mb-15">Basic Information</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div>
                    <label className="block mb-1 font-medium">Name*</label>
                    <input
                        name="name"
                        onChange={handleChange}
                        type="text"
                        placeholder="Enter full name"
                        className="w-full border border-[#EB9000] rounded-md px-4 py-2 focus:outline-none"
                    />
                </div>

                {/* Email */}
                <div>
                    <label className="block mb-1 font-medium">Email*</label>
                    <input
                        name="email"
                        onChange={handleChange}
                        type="email"
                        placeholder="Enter email address"
                        className="w-full border border-[#EB9000] rounded-md px-4 py-2 focus:outline-none"
                    />
                </div>

                {/* Phone */}
                <div>
                    <label className="block mb-1 font-medium">Phone*</label>
                    <input
                        name="phone"
                        onChange={handleChange}
                        type="text"
                        placeholder="Enter phone number"
                        className="w-full border border-[#EB9000] rounded-md px-4 py-2 focus:outline-none"
                    />
                </div>

                {/* Role */}
                <div className="relative">
                    <label className="block mb-1 font-medium">Role*</label>
                    <select
                        name="role"
                        onChange={handleChange}
                        className="w-full border border-[#EB9000] rounded-md px-4 py-2 bg-white focus:outline-none appearance-none">
                        <option>Select role</option>
                        <option>Customer</option>
                        <option>Vendor</option>
                        <option>Staff</option>
                    </select>

                    {/* SVG Arrow */}
                    <svg
                        className="absolute right-6 top-2/3 -translate-y-1/2 w-5 h-5 pointer-events-none text-gray-800"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                </div>

                {/* Status */}
                <div className="relative">
                    <label className="block mb-1 font-medium">Status*</label>
                    <select
                        name="status"
                        onChange={handleChange}
                        className="w-full border border-[#EB9000] rounded-md px-4 py-2 bg-white focus:outline-none appearance-none">
                        <option>Select status</option>
                        <option>Active</option>
                        <option>Inactive</option>
                        <option>Suspended</option>
                    </select>

                    {/* SVG Arrow */}
                    <svg
                        className="absolute right-6 top-2/3 -translate-y-1/2 w-5 h-5 pointer-events-none text-gray-800"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                </div>
            </div>

            {/* Divider */}
            <div className="my-15 border-t border-[#EB9000]"></div>

            {/* Address Information */}
            <h2 className="text-lg font-semibold mb-6">Address Information</h2>

            {/* Address */}
            <div>
                <label className="block mb-1 font-medium">Address*</label>
                <input
                    name="address"
                    onChange={handleChange}
                    type="text"
                    placeholder="Enter full address"
                    className="w-full h-20 border border-[#EB9000] rounded-md px-4 py-2 focus:outline-none"
                />
            </div>

            {/* Divider */}
            <div className="my-15 border-t border-[#EB9000]"></div>

            {/* Buttons */}
            <div className="flex justify-end gap-4 mt-10">
                <button className="px-6 py-2 border border-black rounded-md">
                    Cancel
                </button>
                <button
                    onClick={handleSubmit}
                    className="px-6 py-2 bg-[#EB9000] font-semibold text-white rounded-md hover:bg-yellow-600">
                    {loading ? (
                        <div className="flex items-center justify-center gap-2">
                            <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                            Adding ...
                        </div>
                    ) : (
                        <div className="flex items-center justify-center gap-2">
                            Add User
                        </div>
                    )}
                </button>
            </div>
        </div>
    );
}
