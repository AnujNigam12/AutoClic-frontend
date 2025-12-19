'use client'

import Topbar from '@/components/homePage/Topbar';
import Header from '@/components/DashBoard/Supplier/PaymentsList/header';
import FooterSection from "@/components/homePage/FooterSection";
import useAuthCheck from '@/components/utils/useAuthCheck.js';
import { Suspense } from 'react';

const Home = ({ children }) => {
  useAuthCheck();
  return (
    <div className="flex flex-col h-screen overflow-hidden">
      {/* 🔹 Topbar stays on top - wrapped in suspense since it uses useSearchParams */}
        <Suspense fallback={<div>Loading Top Selling...</div>}>
        <Topbar />
      </Suspense>

      {/* 🔹 Main content area (Sidebar + main body) */}
      <div className="flex flex-1 overflow-hidden">
        {/* Right content section */}
        <div className="flex flex-col flex-1 overflow-y-auto bg-gray-50">
          {/* Header */}
          <Header />

          {/* Dynamic page content */}
          <main className="flex-1 p-8">
            {children}
          </main>

          {/* Footer */}
          <FooterSection />
        </div>
      </div>
    </div>
  );
}

export default Home;