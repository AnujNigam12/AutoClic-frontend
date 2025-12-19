'use client';

import { useSearchParams, useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { toast } from "react-toastify";
import Link from "next/link";
import Image from "next/image";

export default function OTPForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email");
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(30);
  const [isResending, setIsResending] = useState(false);

  useEffect(() => {
    if (!email) {
      toast.error("Email is required for OTP verification.");
      router.push("/pages/Supplier/loginpage");
    }
  }, [email, router]);

  const inputsRef = useRef([]);

  const handleChange = (value, index) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  // Countdown logic
  useEffect(() => {
    if (timer > 0) {
      const countdown = setInterval(() => setTimer(timer - 1), 1000);
      return () => clearInterval(countdown);
    }
  }, [timer]);

  const handleSubmit = async(e) => {
    e.preventDefault();

    const fullOtp = otp.join("");
    if (fullOtp.length < 6) return toast.error("Enter the OTP");

    setLoading(true);
    try {
      const requestBody = { otp: fullOtp };
      if (email) {
        requestBody.email = email;
      }
      console.log(requestBody)
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/user/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      });

      const data = await res.json();
      const id = data.user._id

      if (!res.ok) {
        toast.error(data.error || "OTP verification failed");
      } else {
        console.log(`Response data:`, data);
        toast.success("OTP Verified!");
        localStorage.setItem("Token", data.token);
        localStorage.setItem('User', JSON.stringify(data.user));
        router.push(`/dashboard/Supplier/home?id=${id}`);
      }
    }
    catch (err) {
      toast.error("Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (timer === 0) return;
    const interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    return () => clearInterval(interval);
  }, [timer]);

 const handleResend = async (contact) => {
  if (timer > 0 || isResending) return;
  setIsResending(true);

  try {
    const payload = {
      email: contact,   // ALWAYS send email
    };
    console.log(payload)

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/user/resend`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (!res.ok) {
      toast.error(data.message || "Failed to resend OTP");
      return;
    }

    console.log("Resend OTP success:", data);

    // Success Toast
    toast.success(data.message || "OTP resent successfully");

    // Restart timer
    setTimer(30);

  } catch (err) {
    console.error("Resend error:", err);
    toast.error(err.message || "Something went wrong");
  } finally {
    setIsResending(false);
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
      <div className="relative z-10 max-w-sm sm:max-w-md md:max-w-lg lg:max-w-2xl w-full bg-black/25 backdrop-blur-md rounded-lg p-4 sm:p-5 md:p-6 lg:p-8 shadow-2xl text-white">
        <h2 className="text-base sm:text-lg md:text-xl font-semibold text-center mb-3 sm:mb-4 md:mb-6">
          Verify Your Email Address
        </h2>
        <p className="text-center text-gray-200 text-sm sm:text-base mb-2 sm:mb-3 md:mb-4">
          A 6 Digit OTP code has been sent to
        </p>
        <p className="text-center font-medium text-white text-sm sm:text-base mb-2 sm:mb-3 md:mb-6">
          {email &&
            <span className="text-black font-semibold">{email}</span>
          }
        </p>

        <p className="text-start text-xs sm:text-sm md:text-base text-gray-300 mb-3 sm:mb-4 md:mb-6">
          Please check your email and enter the verification code below to
          verify your email address.
        </p>

        {/* OTP Inputs */}
        <form onSubmit={handleSubmit} className="flex flex-col items-center space-y-3 sm:space-y-4 md:space-y-6 mb-4">
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4">
            {otp.map((value, index) => (
              <input
              key={index}
              type="text"
              maxLength={1}
              value={value}
              onChange={(e) => handleChange(e.target.value, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              ref={(el) => (inputsRef.current[index] = el)}
                className="w-8 h-10 sm:w-10 sm:h-12 md:w-12 md:h-14 text-center text-sm sm:text-base md:text-lg font-semibold rounded-md bg-white text-black border border-[#EB9000] border-2 focus:ring-2 focus:ring-yellow-500 focus:outline-none"
              />
            ))}
          </div>

          <div className="text-center text-xs sm:text-sm md:text-base text-gray-300 mt-3 sm:mt-4 md:mt-8">
            <p>Didn’t receive the code?</p>
            <p className="mt-1 mb-3 sm:mb-4 md:mb-6">
              Expire in
          <span
            className="font-semibold text-xs sm:text-sm md:text-base text-gray-400 cursor-not-allowed"
          >
            {` Resend in ${timer}s`}
          </span>
            </p>
          </div>

          <button
            type="submit"
            className="cursor-pointer font-semibold w-full bg-[#EB9000] hover:bg-yellow-600 text-white font-medium py-2 sm:py-3 text-sm sm:text-base md:text-lg rounded-md transition-all"
          >
            Verify & Login
          </button>
        </form>

        <hr className="border border-gray-400 opacity-40 my-3 sm:my-4 md:my-6" />

        {/* Links */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-2 mt-3 sm:mt-4 md:mt-6 text-xs sm:text-sm md:text-base">
          <button
            onClick={() => handleResend(email)}
            className={`${timer === 0 && "hover:underline hover:text-[#EB9000] cursor-pointer"
              }`}
          >
            Resend code
          </button>
          <a href="#" className="hover:underline hover:text-[#EB9000] cursor-pointer">
            Back to previous page
          </a>
        </div>
      </div>
    </div>
  );
}
