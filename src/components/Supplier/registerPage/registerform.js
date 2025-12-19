'use client';
import React, { useState } from "react";
import Image from "next/image";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

export default function RegisterForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    companyName: "",
    regNumber: "",
    vatId: "",
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    role: "Supplier",
    agree: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(formData);

    if (!formData.email || !formData.password || !formData.agree) {
      toast.error("Fill the Email, Password and Agree with Terms");
      return;
    }
    setLoading(true);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/user/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      console.log(data)

      if (!res.ok) {
        toast.error(data.message);
      }
      else {
        toast.success("Register Successfully!");
        router.push("/pages/Supplier/loginpage");
        setFormData({
          companyName: "",
          regNumber: "",
          vatId: "",
          firstName: "",
          lastName: "",
          email: "",
          password: "",
          role: "Supplier",
          agree: false,
        })
      }
    } catch (err) {
      toast.error("Failed Connection");
    } finally {
      setLoading(false);
    }
  };

  return (
      <div className="relative min-h-screen flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        
        {/* Background Image */}
        <Image
          src="/assets/Reg-Log/Sup-reg.jpg"
          alt="Background"
          fill
          priority
          quality={80}
          className="object-cover"
        />
  
        {/* Optional overlay */}
        <div className="absolute inset-0 bg-black/30 z-10" />
  
      {/* Glassmorphic Form */}
      <div className="relative z-10 w-full sm:w-[950px] bg-black/25 backdrop-blur-lg rounded-4xl p-8 sm:p-10 shadow-2xl text-white">
        <h2 className="text-3xl font-semibold text-center mb-2">Supplier Registration</h2>
        <p className="text-center text-gray-200 mb-8">
          Welcome to the platform where suppliers grow — list your products, reach new buyers, and boost your sales effortlessly.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4 mx-15">
          <label className="block text-[#EB9000] font-bold text-md mb-2">Company Details</label>
          {/* Company Details */}
          <div>
            <input
              type="text"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              placeholder="Company Name"
              className="w-full px-3 py-2 rounded-md bg-white text-black placeholder-black focus:ring-2 focus:ring-yellow-500 focus:outline-none"
              required
            />
          </div>

          <div>
            <input
              type="text"
              name="regNumber"
              value={formData.regNumber}
              onChange={handleChange}
              placeholder="Registration Number"
              className="w-full px-3 py-2 rounded-md bg-white text-black placeholder-black focus:ring-2 focus:ring-yellow-500 focus:outline-none"
              required
            />
          </div>

          <div>
            <input
              type="text"
              name="vatId"
              value={formData.vatId}
              onChange={handleChange}
              placeholder="VAT ID"
              className="w-full px-3 py-2 rounded-md bg-white text-black placeholder-black focus:ring-2 focus:ring-yellow-500 focus:outline-none"
              required
            />
          </div>

          {/* User Details */}
          <label className="block text-[#EB9000] font-bold text-md mb-2 mt-7">User Details</label>

          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="First name"
                className="w-full px-3 py-2 rounded-md bg-white text-black placeholder-black focus:ring-2 focus:ring-yellow-500 focus:outline-none"
                required
              />
            </div>
            <div className="flex-1">
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Last name"
                className="w-full px-3 py-2 rounded-md bg-white text-black placeholder-black focus:ring-2 focus:ring-yellow-500 focus:outline-none"
                required
              />
            </div>
          </div>

          <div>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email address"
              className="w-full px-3 py-2 rounded-md bg-white text-black placeholder-black focus:ring-2 focus:ring-yellow-500 focus:outline-none"
              required
            />
          </div>

          <div>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              className="w-full px-3 py-2 rounded-md bg-white text-black placeholder-black focus:ring-2 focus:ring-yellow-500 focus:outline-none"
              required
            />
          </div>

          {/* Terms */}
          <div className="flex items-start gap-2 mt-4">
            <input
              type="checkbox"
              name="agree"
              checked={formData.agree}
              onChange={handleChange}
              className="mt-1 h-6 w-6 accent-yellow-100 cursor-pointer"
              required
            />
            <label className="text-md text-gray-200 leading-snug mt-1.5">
              I agree to the{" "}
              <a href="#" className="underline">Terms & Conditions</a> and{" "}
              <a href="#" className="underline">Privacy Policy</a>.
            </label>
          </div>

          <button
            type="submit"
            className="w-full cursor-pointer mt-4 bg-[#EB9000] hover:bg-yellow-600 text-white font-semibold py-2 rounded-md transition-all"
          >
            {loading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                Creating
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2">
                Create Account
              </div>
            )}
          </button>

          <hr className="border border-gray-400 opacity-40" />

          <p className="text-center text-sm text-gray-200 mt-3">
            Already have an account? <br />
            <a href="/pages/Supplier/loginpage" className="hover:text-[#EB9000] underline">Login here</a>
          </p>
        </form>
      </div>
    </div>
  );
}
