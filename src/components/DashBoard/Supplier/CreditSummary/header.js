import Image from 'next/image';

export default function Header() {
    return (
        <div>
            <section className="relative flex items-center justify-center text-white overflow-hidden">

                {/* Background Image */}
                <Image
                    src="/assets/DashBoard/Supplier/CreditSummary.jpg"
                    alt="Dashboard Background"
                    fill
                    priority
                    quality={80}
                    className="object-cover"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/50 z-10" />

                {/* Content Section */}
                <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 sm:px-8 py-24">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold mb-3">
                        Credit Note Summary
                    </h2>
                    <p className="text-base w-120 sm:text-lg lg:text-md font-normal max-w-2xl">
                        Easily view and manage all issued credit notes with details on amounts, related invoices, and adjustment statuses.
                    </p>
                </div>
            </section>

            {/* Orange Bottom Bar */}
            <div className="w-full bg-[#EB9000] py-5 text-center">
                <h3 className="text-lg sm:text-2xl font-semibold text-white">Credit Note Summary</h3>
            </div>
        </div>
    );
}
