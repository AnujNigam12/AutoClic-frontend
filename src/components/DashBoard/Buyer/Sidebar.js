'use client';

import Image from 'next/image';
import { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(true);

  const toggleUserMenu = () => setUserMenuOpen(!userMenuOpen);
  const toggleSidebar = () => setIsOpen(!isOpen);

  const isActive = (path) => pathname === path || pathname.startsWith(path);

  // 🔥 LOGOUT EVENT FUNCTION
  const handleLogout = () => {
    localStorage.removeItem("Token");
    localStorage.removeItem("User");

    // Optional: toast.success("Logged out!");
    console.log("Logout event triggered!");

    // Redirect to login
    router.push('/pages/Buyer/loginpage');
  };

  const MenuItem = ({ icon, activeIcon, label, path }) => {
    const active = isActive(path);
    return (
      <li
        onClick={() => router.push(path)}
        className={`flex items-center px-4 py-3 cursor-pointer transition-all duration-200 
          ${active
            ? 'bg-[#EB9000] text-white rounded-xl mx-2'
            : 'hover:bg-gray-100 text-gray-700 mx-2 rounded-xl'
          }`}
      >
        <div className={`flex items-center justify-center ${active ? 'w-8 h-8' : 'w-6 h-6'}`}>
          <Image
            src={active && activeIcon ? activeIcon : icon}
            alt={label}
            width={active ? 28 : 22}
            height={active ? 28 : 22}
            className="object-contain"
          />
        </div>
        {isOpen && (
          <span className={`ml-3 text-sm font-medium ${active ? 'text-white' : 'text-gray-700'}`}>
            {label}
          </span>
        )}
      </li>
    );
  };

  return (
    <div className="flex p-6">
      <div
        className={`${isOpen ? 'w-64' : 'w-20'}
          bg-white shadow-lg h-auto min-h-[500px] rounded-3xl
          transition-all duration-300 flex flex-col overflow-hidden py-4`}
      >
        <nav className="flex-1">
          <ul className="space-y-1">
            <MenuItem
              icon="/assets/DashBoard/Home/Sidebar/dashboard.svg"
              activeIcon="/assets/DashBoard/Home/Sidebar/dashboard1.svg"
              label="Dashboard"
              path="/dashboard/Buyer/home"
            />

            <MenuItem
              icon="/assets/DashBoard/Home/Sidebar/shopping-bag 1.svg"
              activeIcon="/assets/DashBoard/Home/Sidebar/shopping-bag 2.svg"
              label="Purchase Order"
              path="/dashboard/Buyer/purchase"
            />

            <MenuItem
              icon="/assets/DashBoard/Home/Sidebar/business_16120528 1.svg"
              activeIcon="/assets/DashBoard/Home/Sidebar/business_16120528 1.svg"
              label="RFQs"
              path="/dashboard/Buyer/rfqs"
            />

            <MenuItem
              icon="/assets/DashBoard/Home/Sidebar/notification 1.svg"
              activeIcon="/assets/DashBoard/Home/Sidebar/notification 1.svg"
              label="Notification"
              path="/dashboard/Buyer/notification"
            />

            <MenuItem
              icon="/assets/DashBoard/Home/Sidebar/user 1.svg"
              activeIcon="/assets/DashBoard/Home/Sidebar/user (1) 1.svg"
              label="Profile"
              path="/dashboard/Buyer/profile"
            />

            <MenuItem
              icon="/assets/DashBoard/Home/Sidebar/product 1.svg"
              activeIcon="/assets/DashBoard/Home/Sidebar/product 1.svg"
              label="Product"
              path="/dashboard/Buyer/productList"
            />

            {/* USER MANAGEMENT DROPDOWN */}
            <li className="mx-2">
              <div
                onClick={toggleUserMenu}
                className={`flex items-center justify-between px-4 py-3 
                  rounded-xl cursor-pointer transition-all duration-200 
                  ${isActive('/user-management')
                    ? 'bg-[#EB9000] text-white'
                    : 'hover:bg-gray-100 text-gray-700'
                  }`}
              >
                <div className="flex items-center">
                  <div className="w-6 h-6 flex items-center justify-center">
                    <Image
                      src="/assets/DashBoard/Home/Sidebar/group 1.svg"
                      alt="User Management"
                      width={22}
                      height={22}
                      className="object-contain"
                    />
                  </div>
                  {isOpen && (
                    <span className="ml-3 text-sm font-medium">
                      User Management
                    </span>
                  )}
                </div>
                {isOpen && (
                  userMenuOpen ? (
                    <FaChevronUp size={12} className="text-gray-500" />
                  ) : (
                    <FaChevronDown size={12} className="text-gray-500" />
                  )
                )}
              </div>

              {/* Dropdown Items */}
              {userMenuOpen && isOpen && (
                <ul className="ml-10 mt-1 space-y-1">
                  <li
                    onClick={() => router.push('/dashboard/Buyer/userList')}
                    className="px-3 py-2 hover:bg-gray-100 rounded-lg cursor-pointer text-sm text-gray-600"
                  >
                    User List
                  </li>
                  <li
                    onClick={() => router.push('/dashboard/Buyer/roleList')}
                    className="px-3 py-2 hover:bg-gray-100 rounded-lg cursor-pointer text-sm text-gray-600"
                  >
                    Role List
                  </li>
                </ul>
              )}
            </li>

            <MenuItem
              icon="/assets/DashBoard/Home/Sidebar/gear 2.svg"
              activeIcon="/assets/DashBoard/Home/Sidebar/gear 1.svg"
              label="Settings"
              path="/dashboard/Buyer/settings"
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