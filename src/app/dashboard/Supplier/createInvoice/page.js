"use client";

import CreateInvoiceForm from "@/components/DashBoard/Supplier/CreateInvoice/CreateInvoiceForm";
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
        <div className='mx-15 p-5 rounded-2xl shadow-2xl'>
          <CreateInvoiceForm />
      </div>
    </div>
  )
};