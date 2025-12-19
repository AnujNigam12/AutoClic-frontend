import CompanyInfoForm from "@/components/DashBoard/Supplier/Profile/CompanyInfoForm";
import Sidebar from "@/components/DashBoard/Supplier/Sidebar";

export default function HomePage() {
  return (
    <div className='flex gap-12'>
      {/* Sidebar (fixed width) */}
      <div className="">
        <Sidebar />
      </div>
      <div className='w-full px-5 rounded-2xl shadow-2xl'>
        <CompanyInfoForm />
      </div>
    </div>
  )
};