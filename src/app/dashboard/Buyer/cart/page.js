"use client";

import { useRouter } from "next/navigation";
import Add from "@/components/DashBoard/Buyer/Cart/Add";
import { IoIosArrowBack } from "react-icons/io";
import ShippingEstimator from "@/components/DashBoard/Buyer/Cart/ShippingEstimator";
import OrderSummary from "@/components/DashBoard/Buyer/Cart/OrderSummary";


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
      <div className='mx-20 my-22 rounded-2xl shadow-2xl'>
        <Add />
      </div>
      <div className='mx-20 rounded-2xl shadow-2xl'>
        <ShippingEstimator />
      </div>
      <div className='mx-20 my-22 rounded-2xl shadow-2xl'>
        <OrderSummary />
      </div>
    </div>
  )
};