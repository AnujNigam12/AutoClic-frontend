"use client";

import Image from "next/image";
import { FaArrowRightLong } from "react-icons/fa6";

const articles = [
  {
    id: 1,
    date: "20/08/2025",
    category: "Industry News",
    title: "The Rise of Digital Procurement in Automotive Trade",
    description:
      "From faster sourcing to automated ordering, technology is reshaping the way automotive procurement works.",
    image: "/assets/HomePage/Insight1.jpg",
  },
  {
    id: 2,
    date: "24/08/2025",
    category: "Business Growth Tips",
    title: "How Dealers Can Cut Costs with Smarter Sourcing",
    description:
      "With access to a wider supplier network, dealers and workshops can optimize their procurement processes.",
    image: "/assets/HomePage/Insight2.jpg",
  },
  {
    id: 3,
    date: "28/08/2025",
    category: "Success Stories",
    title: "From Local to European: A Supplier’s Growth Journey",
    description:
      "Discover how one supplier expanded from a single-country presence to a Europe-wide operation.",
    image: "/assets/HomePage/Insight3.jpg",
  },
];

export default function InsightsSection() {
  return (
    <section className="py-16 px-4 md:px-8 lg:px-16 bg-white">
      {/* Header */}
      <div className="max-w-6xl mx-auto text-center md:text-left mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
          Insights & Articles
        </h2>
        <p className="text-gray-600 mb-6">
          Stay updated with the latest trends, news, and expert advice from the automotive B2B industry.
        </p>
        <button className="cursor-pointer flex gap-3 bg-black text-white px-6 py-3 rounded-md font-semibold hover:bg-gray-800 transition">
          Read our latest news <FaArrowRightLong className="mt-1" />
        </button>
      </div>

      {/* Articles */}
      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {articles.map((article) => (
          <div
            key={article.id}
            className="rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition bg-white"
          >
            <div className="relative h-52 w-full">
              <Image
                src={article.image}
                alt={article.title}
                fill
                className="cursor-pointer object-cover"
              />
              <span className="absolute bottom-3 left-3 border-white border-1 text-white text-sm px-3 py-1 rounded-full">
                {article.category}
              </span>
            </div>

            <div className="p-5">
              <p className="text-sm text-gray-500 mb-2">{article.date}</p>
              <h3 className="text-lg font-semibold text-gray-900 mb-2 leading-snug">
                {article.title}
              </h3>
              <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                {article.description}
              </p>
              <a
                href="#"
                className="text-[#EB9000] text-sm font-medium hover:underline"
              >
                View More &gt;
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
