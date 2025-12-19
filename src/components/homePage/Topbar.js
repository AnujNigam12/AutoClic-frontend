"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useTranslationContext } from "@/components/TranslationProvider";
import { useTranslations } from "next-intl";

export default function Topbar() {
    const router = useRouter();
    const searchParams = useSearchParams();
  const id = searchParams.get("id");

    // Login/Signup Dropdown State
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [openLogin, setOpenLogin] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const [user, setUser] = useState(null);
    const dropdownRef = useRef(null);

    const [menuOpen, setMenuOpen] = useState(false);
    const [activeTab, setActiveTab] = useState("Tires");
    const [activeNavTab, setActiveNavTab] = useState("Sarl B2B Marketplace");

    // ⬇️ TRANSLATION SETUP LIKE FIRST CODE
    const { locale, setLocale } = useTranslationContext();
    const [langOpen, setLangOpen] = useState(false);
    const [languageSearch, setLanguageSearch] = useState("");
    const langDropdownRef = useRef(null);

    const tabs = ["Tires", "Rims", "Car Spare Parts", "Accessories"];

    const navItems = ["Sarl B2B Marketplace", "Sarl Software", "Sarl Local", "auto.news"];

    // Simulated auth check (replace with your actual logic)
    useEffect(() => {
        const token = typeof window !== "undefined" ? localStorage.getItem("Token") : null;
        console.log("Token from localStorage:", token);
        setIsLoggedIn(!!token);
        console.log("isLoggedIn state set to:", !!token);

        const userString = typeof window !== "undefined" ? localStorage.getItem("User") : null;
        const user = userString ? JSON.parse(userString) : null;
        console.log("User ID:", user?._id);
        setUser(user)
    }, []);

    // Close dropdowns when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setOpenLogin(false);
                setProfileOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("Token");
        localStorage.removeItem("User");
        setIsLoggedIn(false);
        router.push('/')
    };

    const languages = [
        { code: 'af', label: 'Afrikaans' },
        { code: 'ar', label: 'Arabic' },
        { code: 'bn', label: 'Bengali' },
        { code: 'nl', label: 'Dutch' },
        { code: 'en', label: 'English' },
        { code: 'fil', label: 'Filipino' },
        { code: 'fr', label: 'French' },
        { code: 'de', label: 'German' },
        { code: 'hi', label: 'Hindi' },
        { code: 'id', label: 'Indonesian' },
        { code: 'it', label: 'Italian' },
        { code: 'ja', label: 'Japanese' },
        { code: 'ko', label: 'Korean' },
        { code: 'zh', label: 'Mandarin' },
        { code: 'mr', label: 'Marathi' },
        { code: 'pcm', label: 'Nigerian Pidgin' },
        { code: 'pl', label: 'Polish' },
        { code: 'pt', label: 'Portuguese' },
        { code: 'ro', label: 'Romanian' },
        { code: 'ru', label: 'Russian' },
        { code: 'st', label: 'Sesotho' },
        { code: 'es', label: 'Spanish' },
        { code: 'sw', label: 'Swahili' },
        { code: 'ta', label: 'Tamil' },
        { code: 'te', label: 'Telugu' },
        { code: 'th', label: 'Thai' },
        { code: 'tr', label: 'Turkish' },
        { code: 'uk', label: 'Ukrainian' },
        { code: 'vi', label: 'Vietnamese' },
        { code: 'zu', label: 'Zulu' },
    ];

    const filteredLanguages = languages.filter(lang =>
        lang.label.toLowerCase().includes(languageSearch.toLowerCase())
    );

    // ⬇️ Close when clicking outside
    useEffect(() => {
        function handleClickOutside(e) {
            if (
                langDropdownRef.current &&
                !langDropdownRef.current.contains(e.target)
            ) {
                setLangOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleLangSelect = (lng) => {
        setLocale(lng);
        setLangOpen(false);
        setLanguageSearch("");
    };
    // console.log(user)
    const handleProfile = () => {
        if (user.role === 'Supplier') {
            router.push(`/dashboard/Supplier/home?id=${user._id}`);
        } else {
            router.push(`/dashboard/Buyer/home?id=${user._id}`);
        }
    }

    return (
        <header className="w-full">
            {/* Top Navbar */}
            <div className="bg-black text-white flex items-center justify-between px-4 md:px-12 py-3 relative">
                {/* Logo */}
                <div className="flex items-center">
                    <Link href={id ? `/?id=${id}` : '/'}>
                        <Image
                            src="/assets/HomePage/Logo.png"
                            alt="Sarl Autoclic"
                            width={140}
                            height={140}
                            className="cursor-pointer object-contain absolute top-0 z-50"
                            priority
                        />
                    </Link>
                </div>

                {/* Desktop Menu */}
                <nav className="hidden lg:flex items-center text-md font-medium">
                    {/* Left Navigation Links */}
                    <div className="flex gap-30 mr-50">
                        {navItems.map((item) => (
                            <button
                                key={item}
                                onClick={() => setActiveNavTab(item)}
                                className={`cursor-pointer transition-all duration-300 ease-in-out hover:scale-110 ${activeTab === item
                                    ? "text-[#E8B21A]"
                                    : "text-gray-200 hover:text-[#E8B21A]"
                                    }`}
                            >
                                {item}
                            </button>
                        ))}
                    </div>

                    {/* Right Dropdowns */}
                    <div className="flex gap-7 mr-5">
                        <div className="cursor-pointer flex items-center gap-1 cursor-pointer hover:text-[#E8B21A] transition">
                            Automotive <ChevronDown className="w-4 h-4" />
                        </div>

                        <div
                            ref={langDropdownRef}
                            onClick={() => setLangOpen(!langOpen)}
                            className="relative flex items-center gap-1 cursor-pointer hover:text-[#E8B21A]"
                        >
                            <span>{languages.find(l => l.code === locale)?.label}</span>
                            <ChevronDown className="w-4 h-4" />

                            {langOpen && (
                                <div className="absolute top-full right-0 mt-2 bg-white text-black w-44 rounded-md shadow-lg max-h-56 overflow-y-auto z-50">

                                    {/* Search Input */}
                                    <input
                                        type="text"
                                        placeholder="Search..."
                                        value={languageSearch}
                                        onChange={(e) => setLanguageSearch(e.target.value)}
                                        onClick={(e) => e.stopPropagation()}
                                        className="w-full p-2 border-b text-sm"
                                    />

                                    {/* Language Items */}
                                    {filteredLanguages.length > 0 ? (
                                        filteredLanguages.map((lng) => (
                                            <div
                                                key={lng.code}
                                                className="px-3 py-2 cursor-pointer hover:bg-gray-100"
                                                onClick={() => handleLangSelect(lng.code)}
                                            >
                                                {lng.label}
                                            </div>
                                        ))
                                    ) : (
                                        <div className="px-3 py-2 text-gray-400 text-sm">
                                            No results found
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Login Button */}
                    <div className="relative" ref={dropdownRef}>
                        {/* -------------------- IF LOGGED IN -------------------- */}
                        {isLoggedIn ? (
                            <div className="relative">
                                <button
                                    onClick={() => setProfileOpen(!profileOpen)}
                                    className="flex items-center gap-2 px-4 py-2 rounded-full transition text-sm"
                                >
                                    <Image
                                        src="/assets/user-avatar.jpeg"
                                        alt="User"
                                        width={24}
                                        height={24}
                                        className="rounded-full cursor-pointer"
                                    />
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className={`h-4 w-4 transition-transform duration-300 ${profileOpen ? "rotate-180" : ""
                                            }`}
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>

                                {/* Profile Dropdown */}
                                {profileOpen && (
                                    <div className="absolute right-0 mt-2 w-27 bg-white border border-gray-200 rounded-xl shadow-lg z-50 overflow-hidden">
                                        <div className="py-2">
                                            <button
                                                onClick={handleProfile}
                                                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-300 cursor-pointer"
                                            >
                                                View Profile
                                            </button>
                                            <button
                                                onClick={handleLogout}
                                                className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-300 cursor-pointer"
                                            >
                                                Logout
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ) : (
                            /* -------------------- IF NOT LOGGED IN -------------------- */
                            <div className="relative inline-block text-left">
                                <button
                                    onClick={() => {
                                        // Toggle between dropdowns
                                        if (openLogin) {
                                            setOpenLogin(false);
                                        } else {
                                            setOpenLogin(true);
                                        }
                                    }}
                                    className="cursor-pointer bg-[#EB9000] text-black font-semibold px-5 py-2 rounded-full hover:bg-[#E8B21A] transition text-sm flex items-center gap-2"
                                >
                                    Login
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className={`h-4 w-4 transition-transform duration-300 ${openLogin ? "rotate-180" : ""
                                            }`}
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>

                                {/* Dropdown Container */}
                                {(openLogin) && (
                                    <div className="absolute right-0 mt-2 w-30 bg-white border border-gray-200 rounded-xl shadow-lg z-50 overflow-hidden">
                                        <div className="py-2">
                                            {/* Login Section */}
                                            <a
                                                href="/pages/Supplier/loginpage"
                                                className="block px-4 py-2 text-sm text-black hover:bg-gray-300"
                                            >
                                                As Supplier
                                            </a>
                                            <div className="border-t border-gray-400 my-1"></div>
                                            <a
                                                href="/pages/Buyer/loginpage"
                                                className="block px-4 py-2 text-sm text-black hover:bg-gray-300"
                                            >
                                                As Buyer
                                            </a>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </nav>

                {/* Mobile Menu Toggle */}
                <button
                    className="cursor-pointer lg:hidden text-white text-2xl focus:outline-none"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    ☰
                </button>
            </div>

            {/* Mobile Dropdown Menu */}
            {menuOpen && (
                <div className="lg:hidden">
                    <div className="bg-black text-white flex flex-col items-center pl-20 gap-4 py-4 text-sm">
                        <a href="#" className="cursor-pointer hover:text-[#E8B21A] transition ml-5 -mt-4">
                            Sarl B2B Marketplace
                        </a>
                        <a href="#" className="cursor-pointer hover:text-[#E8B21A] transition">
                            Sarl Software
                        </a>
                        <a href="#" className="cursor-pointer hover:text-[#E8B21A] transition">
                            Sarl Local
                        </a>
                        <a href="#" className="cursor-pointer hover:text-[#E8B21A] transition">
                            auto.news
                        </a>
                        <div className="cursor-pointer flex items-center gap-1 hover:text-[#E8B21A] transition">
                            Automotive <ChevronDown className="w-4 h-4" />
                        </div>
                        <div className="cursor-pointer flex items-center gap-1 hover:text-[#E8B21A] transition">
                            EN <ChevronDown className="w-4 h-4" />
                        </div>

                        {/* Login Button */}
                        <div className="relative" ref={dropdownRef}>
                            {/* -------------------- IF LOGGED IN -------------------- */}
                            {isLoggedIn ? (
                                <div className="relative">
                                    <button
                                        onClick={() => setProfileOpen(!profileOpen)}
                                        className="flex items-center gap-2 px-4 py-2 rounded-full transition text-sm"
                                    >
                                        <Image
                                            src="/assets/user-avatar.jpeg"
                                            alt="User"
                                            width={24}
                                            height={24}
                                            className="rounded-full cursor-pointer"
                                        />
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            className={`h-4 w-4 transition-transform duration-300 ${profileOpen ? "rotate-180" : ""
                                                }`}
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </button>

                                    {/* Profile Dropdown */}
                                    {profileOpen && (
                                        <div className="absolute right-0 mt-2 w-27 bg-white border border-gray-200 rounded-xl shadow-lg z-50 overflow-hidden">
                                            <div className="py-2">
                                                <button
                                                    onClick={handleProfile}
                                                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-300 cursor-pointer"
                                                >
                                                    View Profile
                                                </button>
                                                <button
                                                    onClick={handleLogout}
                                                    className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-300 cursor-pointer"
                                                >
                                                    Logout
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                /* -------------------- IF NOT LOGGED IN -------------------- */
                                <div className="relative inline-block text-left">
                                    <button
                                        onClick={() => {
                                            // Toggle between dropdowns
                                            if (openLogin) {
                                                setOpenLogin(false);
                                            } else {
                                                setOpenLogin(true);
                                            }
                                        }}
                                        className="cursor-pointer bg-[#EB9000] text-black font-semibold px-5 py-2 rounded-full hover:bg-[#E8B21A] transition text-sm flex items-center gap-2"
                                    >
                                        Login
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            className={`h-4 w-4 transition-transform duration-300 ${openLogin ? "rotate-180" : ""
                                                }`}
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </button>

                                    {/* Dropdown Container */}
                                    {(openLogin) && (
                                        <div className="absolute right-0 mt-2 w-30 bg-white border border-gray-200 rounded-xl shadow-lg z-50 overflow-hidden">
                                            <div className="py-2">
                                                {/* Login Section */}
                                                <a
                                                    href="/pages/Supplier/loginpage"
                                                    className="block px-4 py-2 text-sm text-black hover:bg-gray-300"
                                                >
                                                    As Supplier
                                                </a>
                                                <div className="border-t border-gray-400 my-1"></div>
                                                <a
                                                    href="/pages/Buyer/loginpage"
                                                    className="block px-4 py-2 text-sm text-black hover:bg-gray-300"
                                                >
                                                    As Buyer
                                                </a>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="bg-white flex flex-wrap items-center justify-center md:justify-between text-sm font-semibold px-4 md:px-12 py-3 border-t border-[#E8B21A]">
                        {/* Left Links */}
                        <div className="flex flex-wrap gap-6 text-gray-800 justify-center">
                            {tabs.map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`cursor-pointer relative pb-1 transition-colors duration-200 ${activeTab === tab
                                        ? "text-[#E8B21A]"
                                        : "text-gray-800 hover:text-[#E8B21A]"
                                        }`}
                                >
                                    {tab}
                                    {/* Underline effect */}
                                    <span
                                        className={`absolute left-0 bottom-0 h-[2px] bg-[#E8B21A] transition-all duration-300 ${activeTab === tab ? "w-full" : "w-0"
                                            }`}
                                    ></span>
                                </button>
                            ))}
                        </div>

                        {/* Right Dropdowns */}
                        <div className="flex flex-wrap gap-8 text-gray-800 mt-4 md:mt-0">
                            <div className="cursor-pointer flex items-center gap-1 cursor-pointer hover:text-[#E8B21A] transition">
                                Automotive & Automobile <ChevronDown className="w-4 h-4" />
                            </div>
                            <div className="cursor-pointer flex items-center gap-1 cursor-pointer hover:text-[#E8B21A] transition">
                                Category <ChevronDown className="w-4 h-4" />
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Sub Navigation */}
            <div className="hidden lg:flex bg-white flex-wrap items-center justify-center md:justify-between text-sm font-semibold px-4 md:px-12 py-3 border-t border-[#E8B21A]">
                {/* Left Links */}
                <div className="flex flex-wrap gap-20 text-gray-800 justify-center ml-39">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className='cursor-pointer relative pb-1 transition-colors duration-200'
                        >
                            {tab}
                            {/* Underline */}
                            <span
                                className={`absolute left-0 -bottom-3 h-[3px] bg-[#EB9000] transition-all duration-300 ${activeTab === tab ? "w-full" : "w-0"
                                    }`}
                            ></span>
                        </button>
                    ))}
                </div>

                {/* Right Dropdowns */}
                <div className="hidden md:flex items-center gap-8 text-gray-800">
                    <div className="cursor-pointer flex items-center gap-1 cursor-pointer hover:text-[#E8B21A] transition">
                        Automotive & Automobile <ChevronDown className="w-4 h-4" />
                    </div>
                    <div className="cursor-pointer flex items-center gap-1 cursor-pointer hover:text-[#E8B21A] transition">
                        Category <ChevronDown className="w-4 h-4" />
                    </div>
                </div>
            </div>
        </header>
    );
}
