import Sidebar from "@/components/DashBoard/Supplier/Sidebar";
import AccountSettings from '@/components/DashBoard/Supplier/Settings/account';

export default function HomePage() {
  return (
    <div className='flex gap-12'>
      {/* Sidebar (fixed width) */}
      <div className="">
        <Sidebar />
      </div>
      <div className='w-full'>
        <AccountSettings />
      </div>
    </div>
  )
};