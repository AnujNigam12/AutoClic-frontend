import StatsSection from '@/components/DashBoard/Buyer/Home/StatsSection';
import Sidebar from "@/components/DashBoard/Buyer/Sidebar";
import Product from '@/components/DashBoard/Buyer/Home/product';
import UserManage from '@/components/DashBoard/Buyer/Home/UserManage';
import History from '@/components/DashBoard/Buyer/Home/History';

export default function HomePage() {
  return (
    <div className='flex gap-12'>
      {/* Sidebar (fixed width) */}
      <div className="">
        <Sidebar />
      </div>
      <div className='px-5 rounded-2xl shadow-2xl'>
        <StatsSection />
        <hr className="my-8 border-[#EB9000]" />
        <Product />
        <hr className="my-8 border-[#EB9000]" />
        <UserManage />
        <hr className="my-8 border-[#EB9000]" />
        <History />
      </div>
    </div>
  )
};