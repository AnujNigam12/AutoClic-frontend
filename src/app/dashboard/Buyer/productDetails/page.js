"use client";

import { useRouter } from "next/navigation";
import { IoIosArrowBack } from "react-icons/io";
import ProductPage from "@/components/DashBoard/Buyer/ProductDetails/product";
import OtherProducts from "@/components/DashBoard/Buyer/ProductDetails/OtherProducts";

export default function HomePage() {
  const router = useRouter();
  return (
    <div className='gap-20'>
    <button
      onClick={() => router.back()}
      className="text-black mt-6 mb-2 mx-16 flex flex-row gap-2 cursor-pointer"
    >
      <IoIosArrowBack className="mt-0.5" /> <span>Go Back</span>
    </button>
      <div className='p-16 m-16 rounded-2xl shadow-2xl'>
        <ProductPage />
        <hr className="my-8 border-[#EB9000]" />
        <OtherProducts />
      </div>
    </div>
  )
};