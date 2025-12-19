import Image from "next/image";

const brands = [
  { name: "WorkWheels", logo: "/assets/HomePage/brands/Brand1.svg" },
  { name: "Mahle", logo: "/assets/HomePage/brands/Brand2.svg" },
  { name: "Zimmermann", logo: "/assets/HomePage/brands/Brand3.svg" },
  { name: "Bosch", logo: "/assets/HomePage/brands/Brand4.svg" },
  { name: "Rensa", logo: "/assets/HomePage/brands/Brand5.svg" },
  { name: "INA", logo: "/assets/HomePage/brands/Brand6.svg" },
  { name: "Schaeffler", logo: "/assets/HomePage/brands/Brand7.svg" },
  { name: "Moog", logo: "/assets/HomePage/brands/Brand8.svg" },
  { name: "Genuine Parts", logo: "/assets/HomePage/brands/Brand9.svg" },
  { name: "Centric", logo: "/assets/HomePage/brands/Brand10.svg" },
  { name: "Champion", logo: "/assets/HomePage/brands/Brand11.svg" },
  { name: "Pagid", logo: "/assets/HomePage/brands/Brand12.svg" },
  { name: "Motorex", logo: "/assets/HomePage/brands/Brand13.svg" },
  { name: "Moroso", logo: "/assets/HomePage/brands/Brand14.svg" },
  { name: "Wilwood", logo: "/assets/HomePage/brands/Brand15.svg" },
  { name: "ACDelco", logo: "/assets/HomePage/brands/Brand16.svg" },
  { name: "TRW", logo: "/assets/HomePage/brands/Brand17.svg" },
  { name: "BCA", logo: "/assets/HomePage/brands/Brand18.svg" },
  { name: "Febi", logo: "/assets/HomePage/brands/Brand19.svg" },
  { name: "Flex", logo: "/assets/HomePage/brands/Brand20.svg" },
  { name: "AVA", logo: "/assets/HomePage/brands/Brand21.svg" },
  { name: "CarPro", logo: "/assets/HomePage/brands/Brand22.svg" },
  { name: "Menzerna", logo: "/assets/HomePage/brands/Brand23.svg" },
  { name: "Soft99", logo: "/assets/HomePage/brands/Brand24.svg" },
  { name: "PowerTec", logo: "/assets/HomePage/brands/Brand25.svg" },
  { name: "PowerTec", logo: "/assets/HomePage/brands/Brand26.svg" },
  { name: "PowerTec", logo: "/assets/HomePage/brands/Brand27.svg" },
  { name: "PowerTec", logo: "/assets/HomePage/brands/Brand28.svg" },
  { name: "PowerTec", logo: "/assets/HomePage/brands/Brand29.svg" },
  { name: "PowerTec", logo: "/assets/HomePage/brands/Brand30.svg" },
  { name: "PowerTec", logo: "/assets/HomePage/brands/Brand31.svg" },
  { name: "PowerTec", logo: "/assets/HomePage/brands/Brand32.svg" },
];

const TrustedBrandsSection = () => {
  return (
    <section className="py-16 px-4 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-semibold text-gray-900 mb-3">
          Trusted by Leading Brands
        </h2>
        <p className="text-gray-600 mb-10">
          We work with the world’s top automotive brands and suppliers
        </p>

        {/* Brand Logos Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-6 items-center justify-items-center">
          {brands.map((brand, index) => (
            <div
              key={index}
              className="flex items-center justify-center"
            >
              <Image
                src={brand.logo}
                alt={brand.name}
                width={70}
                height={60}
                className="cursor-pointer object-contain transition-all duration-300 ease-in-out hover:scale-140"
              />
            </div>
          ))}
        </div>

        {/* Footer Link */}
        <div className="mt-10">
          <a
            href="#"
            className="text-[#EB9000] font-semibold hover:underline"
          >
            + 500 more verified suppliers and dealers across Europe
          </a>
        </div>
      </div>
    </section>
  );
};

export default TrustedBrandsSection;