'use client';
import React, { useState } from "react";
import Image from "next/image";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

export default function ForgetPasswordForm() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [formData, setFormData] = useState({
    email: "",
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

    if (!formData.email || !formData.agree) {
      toast.error("Fill the Email Agree with Terms");
      return;
    }
    
        try {
          const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/user/forgot-password`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
          });
    
          const data = await res.json();
          console.log(data)
          setMessage(data.message);
    
          if (!res.ok) {
            toast.error(data.message);
          } else {
            toast.success("Successfully Email sent!");
            setFormData({
              email: "",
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
          <h2 className="text-3xl font-semibold text-center mb-2">Forget Password</h2>
          <p className="text-center text-gray-200 mb-8">
            Enter your email address and we will send you a reset link.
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
          </div>


          <button
            type="submit"
            className="w-full cursor-pointer mt-4 bg-[#EB9000] hover:bg-yellow-600 text-white font-semibold py-2 rounded-md transition-all"
          >
            {loading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                Sending
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2">
                Send Reset Link
              </div>
            )}
          </button>
        </form>

        {message && (
          <p className="text-center text-green-600 mt-4">{message}</p>
        )}

        <hr className="border border-gray-400 opacity-40 my-3 sm:my-4 md:my-6" />

        {/* Links */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-2 mt-3 sm:mt-4 md:mt-6 text-xs sm:text-sm md:text-base">
          <a href="/pages/Supplier/loginpage" className="hover:underline hover:text-[#EB9000] cursor-pointer">
            Back to Login page
          </a>
        </div>
      </div>
    </div >
  );
}
