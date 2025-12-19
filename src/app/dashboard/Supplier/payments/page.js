import PaymentsTable from "@/components/DashBoard/Supplier/PaymentsList/payments";
import Sidebar from "@/components/DashBoard/Supplier/Sidebar";

export default function HomePage() {
  return (
    <div className='flex gap-12'>
      {/* Sidebar (fixed width) */}
      <div className="">
        <Sidebar />
      </div>
      <div className='px-5 rounded-2xl shadow-2xl'>
        <PaymentsTable />
      </div>
    </div>
  )
};