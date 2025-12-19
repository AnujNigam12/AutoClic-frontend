"use client";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function TestimonialSection() {
  return (
    <section className="w-full bg-black text-white rounded-2xl overflow-hidden mt-16">
      <div className="relative flex flex-col lg:flex-row items-center justify-center px-6 sm:px-12 py-12 lg:py-16">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/assets/HomePage/black-car.jpg"
            alt="Car Background"
            fill
            className="object-cover opacity-40"
            priority
          />
        </div>

        {/* Content Wrapper */}
        <div className="relative z-10 flex flex-col lg:flex-row items-center gap-8 lg:gap-12 w-full max-w-6xl mx-auto sm:py-15 sm:px-25">
          {/* Left - Person Image */}
          <div className="flex-shrink-0">
            <Image
              src="/assets/HomePage/testimonial-user.jpg"
              alt="Michael Weber"
              width={250}
              height={300}
              className="rounded-2xl object-cover shadow-lg h-[300px] w-[250px]"
            />
          </div>

          {/* Right - Testimonial Text */}
          <div className="flex flex-col justify-center text-center lg:text-left max-w-2xl">
            <p className="text-sm sm:text-base md:text-lg leading-relaxed mb-5 text-gray-100">
              <span className="font-medium text-white">
                “Since joining this platform, our sourcing process has become faster and more
                reliable. We now have access to a huge variety of products and trusted suppliers
                across Europe, all in one place. It has truly transformed the way we do business.”
              </span>
            </p>

            <p className="text-sm text-gray-300 mb-6">
              <span className="font-semibold">Michael Weber</span>, Procurement Manager,<br />
              AutoParts GmbH (Germany)
            </p>

            {/* Discover More Button */}
            <button className="cursor-pointer inline-flex items-center justify-center bg-[#EB9000] hover:bg-[#d39c12] text-black font-semibold px-6 py-3 rounded-md transition w-fit mx-auto lg:mx-0">
              Discover More <ArrowRight className="ml-2 w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
