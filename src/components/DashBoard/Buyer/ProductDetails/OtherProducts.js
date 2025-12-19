import { useState } from 'react';
import { IoArrowForward, IoArrowBackSharp } from "react-icons/io5";

const products = [
  {
    id: 1,
    name: 'SUV / 4x4 Tires',
    description: 'Strong, all-terrain tires built for traction, durability, and smooth off-road performance.',
    price: '$250.00',
    image: '/assets/DashBoard/Product-List/75407692240df23b6c0470d155b3c8cf1a041dcb.jpg',
  },
  {
    id: 2,
    name: 'Ventilated Brake Disc',
    description: 'Durable, high-performance disc with superior heat dissipation.',
    price: '$156.50',
    image: '/assets/DashBoard/Product-List/9e9f0c8a8ff9c421b071a949b5254f756008feda.png',
  },
  {
    id: 3,
    name: 'Forged Alloy Rims',
    description: 'Lightweight, high-strength rims designed for superior performance and durability.',
    price: '$250.00',
    image: '/assets/DashBoard/Product-List/188329456e97ce6fa98c6abdfd7fa2919a0847d8.jpg',
  },
];

const OtherProducts = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  const paginatedProducts = products.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <section className="max-w-screen-lg mx-auto p-6">
      <h2 className="text-2xl font-bold text-black mb-6">Other products</h2>
      <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <button
                onClick={() => handleArrowClick('left')}
                className="absolute -left-20 top-35 z-10  bg-white p-2 rounded-full border border-[#EB9000] hover:bg-gray-200 focus:outline-none"
                  style={{boxShadow: '0 4px 15px #00000060'}}
              >
                <span className="text-[#EB9000]"><IoArrowBackSharp /></span>
              </button>
        {paginatedProducts.map((product) => (
          <div
            key={product.id}
            className="bg-white shadow-lg rounded-lg overflow-hidden"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4 bg-black text-white">
              <h3 className="text-lg font-semibold">{product.name}</h3>
              <p className="text-sm text-gray-300 mb-4">{product.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-xl text-[#EB9000] font-bold">{product.price}</span>
                <button className="bg-[#EB9000] text-white px-4 py-2 rounded-md hover:bg-orange-600">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
                {/* Right Arrow */}
                <button
                  onClick={() => handleArrowClick('right')}
                  className="absolute -right-20 top-35 z-10 bg-white p-2 rounded-full border border-[#EB9000] hover:bg-gray-200 focus:outline-none"
                  style={{boxShadow: '0 4px 15px #00000060'}}
                >
                  <span className="text-[#EB9000]"><IoArrowForward /></span>
                </button>
      </div>
      <div className="flex justify-center mt-25 gap-3">
        <button
        //   onClick={() => setCurrentPage(Math.max(currentPage - 1, 1))}
          className="px-4 py-2 border border-[#EB9000] text-black rounded-full hover:bg-[#EB9000] hover:text-white"
        >
          &lt;
        </button>
        {/* <span className="px-4 py-2 text-lg">{currentPage}</span> */}
        <span className="px-4 py-1 text-lg bg-[#EB9000] text-white rounded-full">1</span>
        <span className="px-4 py-1 text-lg border border-[#EB9000] hover:bg-[#EB9000] hover:text-white text-black rounded-full">2</span>
        <span className="px-4 py-1 text-lg border border-[#EB9000] hover:bg-[#EB9000] hover:text-white text-black rounded-full">3</span>
        <button
        //   onClick={() => setCurrentPage(Math.min(currentPage + 1, Math.ceil(products.length / itemsPerPage)))}
          className="px-4 py-2 border border-[#EB9000] text-black rounded-full hover:bg-[#EB9000] hover:text-white"
        >
          &gt;
        </button>
      </div>
    </section>
  );
};

export default OtherProducts;