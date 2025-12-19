import OrderTable from "@/components/DashBoard/Supplier/OrderList/OrderTable";
import Sidebar from "@/components/DashBoard/Supplier/Sidebar";

export default function HomePage() {
  return (
    <div className='flex gap-20'>
      {/* Sidebar (fixed width) */}
      <div className="">
        <Sidebar />
      </div>
      <div className='w-full mb-30 rounded-2xl shadow-2xl'>
        <OrderTable />
      </div>
    </div>
  )
};