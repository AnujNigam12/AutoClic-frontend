'use client';

import { useState } from "react";
import Image from "next/image";
import { useSearchParams, useRouter } from "next/navigation";
import { toast } from "react-toastify";

export default function ResetPassword() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleReset = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/user/reset-password/${token}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ newPassword }),
      });

      const data = await res.json();
      setMessage(data.message);

    if (!res.ok || data.success === false) {
        toast.error(data.message);
      return;
      } else {
        console.log(data)
        toast.success("Password changed successfully!");
    if (data.user?.role === "Supplier") {
        router.push("/pages/Supplier/loginpage");
        } else {
        router.push("/pages/Buyer/loginpage");
        }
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
            src="/assets/HomePage/hero-background.png"
            alt="Background"
            fill
            priority
            quality={80}
            className="object-cover"
          />
    
          {/* Optional overlay */}
          <div className="absolute inset-0 bg-black/30 z-10" />
    
      <div className="relative z-10 w-full sm:w-[850px] bg-black/25 backdrop-blur-lg rounded-lg p-8 sm:p-10 shadow-2xl text-white">
        <h2 className="text-2xl sm:text-3xl font-bold text-center">
          Reset Password
        </h2>

        <p className="mt-2 text-center text-sm sm:text-base">
          Enter your new password below.
        </p>

        <form className="my-16" onSubmit={handleReset}>
          <label className="block mb-2 font-medium">
            New Password
          </label>

          <input
            type="password"
            required
            placeholder="Enter new password"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />

          <button
            type="submit"
            className="w-full mt-10 bg-[#EB9000] text-white py-2 rounded-lg hover:border hover:border-[#EB9000] hover:text-[#EB9000] hover:bg-transparent transition-all"
          >
            {loading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                Reseting
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2">
                Reset Password
              </div>
            )}
          </button>
        </form>

        {message && (
          <p className="text-center text-red-600 mt-4">{message}</p>
        )}

        <hr className="border border-gray-400 opacity-40 my-3 sm:my-4 md:my-6" />

        {/* Links */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-2 mt-3 sm:mt-4 md:mt-6 text-xs sm:text-sm md:text-base">
          <a href="/" className="hover:underline hover:text-[#EB9000] cursor-pointer">
            Back to Home page
          </a>
        </div>
      </div>
    </div>
  );
}