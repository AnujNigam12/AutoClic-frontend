
import RFQTable from "@/components/DashBoard/Supplier/RFQs/RFQTable";
import Sidebar from "@/components/DashBoard/Supplier/Sidebar";

export default function HomePage() {
  return (
    <div className='flex gap-12'>
      {/* Sidebar (fixed width) */}
      <div className="">
        <Sidebar />
      </div>
      <div className='w-full px-5 rounded-2xl shadow-2xl'>
        <RFQTable />
      </div>
    </div>
  )
};