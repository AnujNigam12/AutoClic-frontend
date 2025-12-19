'use client';
import React, { useState } from "react";
import Image from "next/image";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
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
    setLoading(true);

    if (!formData.email || !formData.password || !formData.agree) {
      toast.error("Fill the Email, Password and Agree with Terms");
      return;
    }

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/user/login`, {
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
      } else {
        toast.success("OTP Sent Email");
        router.push(`/pages/Supplier/otppage?email=${formData.email}`);
        setFormData({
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
        src="/assets/Reg-Log/Sup-otp.jpg"
        alt="Background"
        fill
        priority
        quality={80}
        className="object-cover"
      />

      {/* Optional overlay */}
      <div className="absolute inset-0 bg-black/30 z-10" />
      
      {/* Glassmorphic Form */}
      <div className="relative z-10 w-full sm:w-[850px] bg-black/25 backdrop-blur-lg rounded-lg p-8 sm:p-10 shadow-2xl text-white">
        <div className="mb-20">
          <h2 className="text-3xl font-semibold text-center mb-2">Supplier Login</h2>
          <p className="text-center text-gray-200 mb-8">
            Power your business with smart automotive sourcing.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 mx-15">
          <label className="block text-[#EB9000] font-bold text-md mb-2">Login</label>
          <div>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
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
          <div className="flex items-center justify-between mt-4 mb-20">
            {/* Remember Me Checkbox */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                name="agree"
                checked={formData.agree}
                onChange={handleChange}
                className="h-5 w-5 accent-[#EB9000] cursor-pointer"
                required
              />
              <label className="text-sm text-gray-200 leading-snug">
                Remember me
              </label>
            </div>

            {/* Forgot Password Link */}
            <a
              href='/pages/Supplier/forgot-password'
              className="text-md text-white font-bold hover:text-[#EB9000] transition-colors duration-200"
            >
              Forgot password?
            </a>
          </div>


          <button
            type="submit"
            className="w-full cursor-pointer mt-4 bg-[#EB9000] hover:bg-yellow-600 text-white font-semibold py-2 rounded-md transition-all"
          >
            {loading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                Loging
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2">
                Login Account
              </div>
            )}
          </button>

          <hr className="border border-gray-400 opacity-40" />

          <p className="text-center text-sm text-gray-200 mt-3">
            Don’t have an account yet? <br />
            <a href="/pages/Supplier/registerpage" className="hover:text-[#EB9000] underline">Sign up here</a>
          </p>
        </form>
      </div>
    </div >
  );
}
