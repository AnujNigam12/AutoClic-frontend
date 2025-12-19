import StatsSection from '@/components/DashBoard/Supplier/Home/StatsSection';
import Sidebar from "@/components/DashBoard/Supplier/Sidebar";
import Product from '@/components/DashBoard/Supplier/Home/product';
import RecentOrders from '@/components/DashBoard/Supplier/Home/UserManage';
import TopSellingProducts from '@/components/DashBoard/Supplier/Home/History';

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
        <RecentOrders />
        <hr className="my-8 border-[#EB9000]" />
        <TopSellingProducts />
      </div>
    </div>
  )
};