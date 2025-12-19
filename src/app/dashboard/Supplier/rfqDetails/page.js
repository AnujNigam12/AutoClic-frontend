"use client";

import RFQDetails from "@/components/DashBoard/Supplier/RFQDetails/RFQDetails";
import { useRouter } from "next/navigation";
import { IoIosArrowBack } from "react-icons/io";

export default function HomePage() {
  const router = useRouter();
  return (
      <div>
        <button
          onClick={() => router.back()}
          className="text-black mt-6 mb-2 mx-16 flex flex-row gap-2 cursor-pointer"
        >
          <IoIosArrowBack className="mt-0.5" /> <span>Go Back</span>
        </button>
        <div className=''>
          <RFQDetails />
        </div>
      </div>
  )
};