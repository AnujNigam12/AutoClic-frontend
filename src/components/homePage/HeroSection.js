'use client';

import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
    return (
            <section className="relative w-full h-screen flex items-center justify-start">
                {/* Background image */}
                <div className="absolute inset-0">
                    <Image
                        src='/assets/HomePage/hero-background.png'
                        alt="Automotive"
                        layout="fill"
                        objectFit="cover"
                        objectPosition="center"
                        className="brightness-75"
                    />
                </div>

                {/* Overlay content */}
                <div className="relative max-w-6xl text-center px-4 sm:px-6 lg:px-8">
                    <div className="mb-10">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
                            Trusted Marketplace for
                        </h1>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
                            Automotive Businesses
                        </h1>
                    </div>
                    <p className="text-white text-lg sm:text-xl md:text-2xl text-start pl-15 mb-20 sm:w-[650px]">
                        2,000+ sellers, 40,000+ buyers, 38M+ products across 15 countries.
                    </p>

                    <div className="flex flex-col sm:flex-row sm:justify-start justify-center sm:ml-15 gap-4">
                        <Link href='/pages/Buyer/registerpage' className="cursor-pointer bg-[#EB9000] hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg transition">
                            Join as a Buyer
                        </Link>
                        <Link href='/pages/Supplier/registerpage' className="cursor-pointer border border-white text-white hover:bg-white hover:text-[#EB9000] font-semibold py-3 px-6 rounded-lg transition">
                            Join as a Supplier
                        </Link>
                    </div>
                </div>
            </section>
    );
}
