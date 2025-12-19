"use client";

import { useRouter } from "next/navigation";
import { IoIosArrowBack } from "react-icons/io";
import FilterSidebar from "@/components/DashBoard/Buyer/ProductList/FilterSidebar";
import ProductCard from "@/components/DashBoard/Buyer/ProductList/ProductCard";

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
      <div className='flex gap-20'>
        {/* Sidebar (fixed width) */}
        <div className="w-90">
          <FilterSidebar />
        </div>
        <div className='px-10 rounded-2xl shadow-2xl'>
          <ProductCard />
        </div>
      </div>
    </div>
  )
};