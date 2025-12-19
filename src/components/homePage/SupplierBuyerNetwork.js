import React from "react";
import Image from "next/image";

export default function SupplierBuyerNetwork() {
    return (
        <section className="bg-[#F1F1F1] py-16 ">
            <div className="max-w-7xl sm:mx-25 px-4 sm:px-6 lg:px-8">
                {/* Heading Section */}
                <div className="sm:text-start text-center mb-10">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                        Supplier & Buyer Network
                    </h2>
                    <p className="mt-4 text-gray-600 text-lg max-w-2xl">
                        Join over 2,000 suppliers and 40,000 buyers who trade daily across
                        Europe, building stronger connections and expanding opportunities.
                    </p>
                </div>

                {/* Map Section */}
                <div className="rounded-xl overflow-hidden shadow-lg bg-white p-10">
                    <div className="relative w-full h-80 md:h-[400px] lg:h-[500px]">
                        <iframe
                            src="https://maps.google.com/maps?width=600&height=400&hl=en&q=U&t=&z=14&ie=UTF8&iwloc=B&output=embed"
                            className="absolute top-0 left-0 w-full h-full rounded-lg shadow-md"
                            allowFullScreen
                            loading="lazy"
                        ></iframe>
                    </div>
                </div>
            </div>
        </section>
    );
}
