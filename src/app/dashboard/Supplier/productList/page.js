import Sidebar from "@/components/DashBoard/Supplier/Sidebar";
import ProductList from '@/components/DashBoard/Supplier/ProductList/ProductList';

export default function HomePage() {
  return (
    <div className='flex gap-12'>
      {/* Sidebar (fixed width) */}
      <div className="">
        <Sidebar />
      </div>
      <div className='px-5 rounded-2xl shadow-2xl'>
        <ProductList />
      </div>
    </div>
  )
};