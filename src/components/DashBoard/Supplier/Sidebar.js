'use client';

import Image from 'next/image';
import { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const [financialsOpen, setFinancialsOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(true);

  const toggleFinancials = () => setFinancialsOpen(!financialsOpen);
  const toggleProduct = () => setProductOpen(!productOpen);
  const toggleSidebar = () => setIsOpen(!isOpen);

  const isActive = (path) => pathname === path || pathname.startsWith(path);

  // 🔥 LOGOUT EVENT FUNCTION
  const handleLogout = () => {
    localStorage.removeItem("Token");
    localStorage.removeItem("User");

    // Optional: toast.success("Logged out!");
    console.log("Logout event triggered!");

    // Redirect to login
    router.push('/pages/Supplier/loginpage');
  };

  const activeClass = (path) =>
    isActive(path)
      ? 'bg-[#EB9000] text-white rounded-lg'
      : 'hover:bg-gray-100 text-gray-700';

  const MenuItem = ({ icon, activeIcon, label, path }) => (
    <li
      onClick={() => router.push(path)}
      className={`flex items-center px-4 py-3 mx-2 cursor-pointer transition-all duration-200 rounded-lg ${activeClass(path)}`}
    >
      <Image
        src={isActive(path) ? activeIcon : icon}
        alt={label}
        width={24}
        height={24}
        className="w-6 h-6"
      />
      {isOpen && (
        <span className="ml-3 text-sm font-medium">{label}</span>
      )}
    </li>
  );

  const DropdownMenuItem = ({ icon, activeIcon, label, isDropdownOpen, toggleDropdown, children }) => (
    <li>
      <div
        onClick={toggleDropdown}
        className={`flex items-center justify-between px-4 py-3 mx-2 rounded-lg cursor-pointer transition-all duration-200 hover:bg-gray-100 text-gray-700`}
      >
        <div className="flex items-center">
          <Image
            src={icon}
            alt={label}
            width={24}
            height={24}
            className="w-6 h-6"
          />
          {isOpen && (
            <span className="ml-3 text-sm font-medium">{label}</span>
          )}
        </div>
        {isOpen && (
          isDropdownOpen ? <FaChevronUp size={12} className="text-gray-500" /> : <FaChevronDown size={12} className="text-gray-500" />
        )}
      </div>
      {isDropdownOpen && isOpen && (
        <ul className="ml-10 mt-1 space-y-1">
          {children}
        </ul>
      )}
    </li>
  );

  const DropdownItem = ({ label, path }) => (
    <li
      onClick={() => router.push(path)}
      className={`px-4 py-2 text-sm cursor-pointer rounded-md transition-all duration-200 ${isActive(path) ? 'bg-[#EB9000] text-white' : 'hover:bg-gray-100 text-gray-600'
        }`}
    >
      {label}
    </li>
  );

  return (
    <div className="flex mt-10 ml-10">
      <div
        className={`${isOpen ? 'w-64' : 'w-20'}
          bg-white shadow-xl h-auto min-h-[70vh] shadow-[0_4px_20px_#023C4C33] rounded-2xl
          transition-all duration-300 flex flex-col overflow-hidden py-2`}
      >
        <nav className="flex-1">
          <ul className="space-y-1">
            <MenuItem
              icon="/assets/DashBoard/Home/Sidebar/dashboard.svg"
              activeIcon="/assets/DashBoard/Home/Sidebar/dashboard1.svg"
              label="Dashboard"
              path="/dashboard/Supplier/home"
            />

            <MenuItem
              icon="/assets/DashBoard/Home/Sidebar/shopping-bag 1.svg"
              activeIcon="/assets/DashBoard/Home/Sidebar/shopping-bag 2.svg"
              label="Orders"
              path="/dashboard/Supplier/orderList"
            />

            <MenuItem
              icon="/assets/DashBoard/Home/Sidebar/business_16120528 1.svg"
              activeIcon="/assets/DashBoard/Home/Sidebar/business2.svg"
              label="RFQs"
              path="/dashboard/Supplier/rfqs"
            />

            <MenuItem
              icon="/assets/DashBoard/Home/Sidebar/notification 1.svg"
              activeIcon="/assets/DashBoard/Home/Sidebar/notification 1.svg"
              label="Notification"
              path="/dashboard/Supplier/notification"
            />

            <DropdownMenuItem
              icon="/assets/DashBoard/Home/Sidebar/Bussiness.svg"
              activeIcon="/assets/DashBoard/Home/Sidebar/Bussiness.svg"
              label="Financials"
              isDropdownOpen={financialsOpen}
              toggleDropdown={toggleFinancials}
            >
              <DropdownItem label="Invoices" path="/dashboard/Supplier/invoices" />
              <DropdownItem label="Payments" path="/dashboard/Supplier/payments" />
              <DropdownItem label="Refunds" path="/dashboard/Supplier/refunds" />
            </DropdownMenuItem>

            <MenuItem
              icon="/assets/DashBoard/Home/Sidebar/user 1.svg"
              activeIcon="/assets/DashBoard/Home/Sidebar/user (1) 1.svg"
              label="Profile"
              path="/dashboard/Supplier/profile"
            />

            <DropdownMenuItem
              icon="/assets/DashBoard/Home/Sidebar/product 1.svg"
              activeIcon="/assets/DashBoard/Home/Sidebar/product 1.svg"
              label="Product"
              isDropdownOpen={productOpen}
              toggleDropdown={toggleProduct}
            >
              <DropdownItem label="Products" path="/dashboard/Supplier/productList" />
              <DropdownItem label="Bulk Upload" path="/dashboard/Supplier/bulkUpload" />
            </DropdownMenuItem>

            <MenuItem
              icon="/assets/DashBoard/Home/Sidebar/Message.svg"
              activeIcon="/assets/DashBoard/Home/Sidebar/Message.svg"
              label="Messages"
              path="/dashboard/Supplier/messages"
            />

            <MenuItem
              icon="/assets/DashBoard/Home/Sidebar/gear 2.svg"
              activeIcon="/assets/DashBoard/Home/Sidebar/gear 1.svg"
              label="Settings"
              path="/dashboard/Supplier/settings"
            />

            {/* 🔥 LOGOUT NOW TRIGGERS EVENT */}
            <li
              onClick={handleLogout}
              className="flex items-center px-4 py-3 cursor-pointer transition-all duration-200 
                          hover:bg-gray-100 text-gray-700 mx-2 rounded-xl"
            >
              <div className="flex items-center justify-center w-6 h-6">
                <Image
                  src="/assets/DashBoard/Home/Sidebar/logout 2.svg"
                  alt="Logout"
                  width={22}
                  height={22}
                  className="object-contain"
                />
              </div>

              {isOpen && (
                <span className="ml-3 text-sm font-medium text-gray-700">
                  Logout
                </span>
              )}
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}