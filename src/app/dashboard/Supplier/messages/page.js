"use client";

import ChatList from "@/components/DashBoard/Supplier/Messages/ChatList";
import ChatWindow from "@/components/DashBoard/Supplier/Messages/ChatWindow";
import { useRouter } from "next/navigation";
import { IoIosArrowBack } from "react-icons/io";

export default function HomePage() {
  const router = useRouter();
  return (
    <div>
      <button
        onClick={() => router.back()}
        className="text-black mt-6 mb-2 flex flex-row gap-2 cursor-pointer"
      >
        <IoIosArrowBack className="mt-0.5" /> <span>Go Back</span>
      </button>
      <div className="flex h-screen bg-gray-50 gap-5">
        {/* Left Panel */}
        <div className="hidden lg:block w-1/3 border shadow-lg rounded-lg bg-white">
          <ChatList />
        </div>

        {/* Mobile toggle & content */}
        <div className="flex-1 w-full shadow-lg">
          <ChatWindow />
        </div>
      </div>
    </div>
  )
};