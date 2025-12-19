import OrderTable from "@/components/DashBoard/Buyer/Purchase/OrderTable";
import Sidebar from "@/components/DashBoard/Buyer/Sidebar";

export default function HomePage() {
  return (
    <div className='flex gap-20'>
      {/* Sidebar (fixed width) */}
      <div className="">
        <Sidebar />
      </div>
      <div className='w-full mb-30 px-10 rounded-2xl shadow-2xl'>
        <OrderTable />
      </div>
    </div>
  )
};