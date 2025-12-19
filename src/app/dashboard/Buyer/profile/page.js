import CompanyInfo from "@/components/DashBoard/Buyer/Profile/CompanyInfo";
import Sidebar from "@/components/DashBoard/Buyer/Sidebar";

export default function HomePage() {
  return (
    <div className='flex gap-20'>
      {/* Sidebar (fixed width) */}
      <div className="">
        <Sidebar />
      </div>
      <div className='px-10 rounded-2xl shadow-2xl'>
        <CompanyInfo />
      </div>
    </div>
  )
};