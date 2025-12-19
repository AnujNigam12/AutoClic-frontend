'use Client';
import Link from "next/link";

export default function SubFooterSection() {
  return (
  <div className="bg-black text-center py-12 px-4 mt-16">
        <h2 className="text-2xl md:text-3xl font-semibold text-white mb-6">
          Are you a Supplier or a Buyer?
        </h2>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link href='/pages/Supplier/registerpage' className="bg-[#EB9000] hover:bg-orange-600 text-black font-semibold px-8 py-3 rounded-md transition">
            Register as a Supplier
          </Link>
          <Link href='/pages/Buyer/registerpage' className="border border-white text-white font-semibold px-8 py-3 rounded-md hover:bg-white hover:text-black transition">
            Register as a Buyer
          </Link>
        </div>
      </div>
  );
}