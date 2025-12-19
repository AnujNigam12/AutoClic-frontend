import Image from "next/image";

const AccountTypeSection = () => {
  const features = [
    { name: 'Registration', basic: true, premium: true },
    { name: 'Product availability check', basic: true, premium: true },
    { name: 'Search by brand, supplier, product number', basic: true, premium: true },
    { name: 'Price comparison from multiple suppliers', basic: true, premium: true },
    { name: 'Supplier rating system', basic: true, premium: true },
  ];

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-5xl mx-auto text-center sm:text-start">
        <h2 className="text-3xl font-semibold text-gray-900 mb-3">
          Choose Your Account Type
        </h2>
        <p className="text-gray-600 mb-8">
          Compare our account features and find the perfect plan for your automotive business needs.
        </p>

        {/* Header Tabs */}
        <div className="rounded-3xl overflow-hidden mb-10">
          {/* Gradient border wrapper */}
          <div className="p-[2px] bg-gradient-to-b from-[#EB9000] to-[#AE5514] rounded-3xl">
            {/* Inner content container */}
            <div className="bg-white rounded-3xl flex flex-col md:flex-row justify-between">

              <div className="flex-1 py-4 px-6 text-left md:text-center border-b md:border-b-0 md:border-r border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Features & Benefits</h3>
              </div>

              <div className="flex-1 py-4 px-6 text-left md:text-center border-b md:border-b-0 md:border-r border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Basic Account</h3>
                <p className="text-sm text-gray-500">Essential features for getting started</p>
              </div>

              <div className="flex-1 py-4 px-6 text-left md:text-center">
                <h3 className="text-lg font-semibold text-gray-900">Premium Account</h3>
                <p className="text-sm text-gray-500">Advanced features for professionals</p>
              </div>

            </div>
          </div>
        </div>


        {/* Features List */}
        <div className="divide-y divide-gray-200 text-left">
          {features.map((feature, index) => (
            <div
              key={index}
              className="grid grid-cols-1 md:grid-cols-3 py-4 items-center text-center md:text-left transition-all duration-300 ease-in-out hover:scale-110"
            >
              <div className="font-medium text-gray-800">{feature.name}</div>

              <div className="flex justify-center md:justify-center">
                {feature.basic && (
                  <Image
                    src='/assets/HomePage/CheckCircleIcon.png'
                    width={70}
                    height={70}
                    alt="Check"
                    className="w-6 h-6 text-green-500" />
                )}
              </div>

              <div className="flex justify-center md:justify-center">
                {feature.premium && (
                  <Image
                    src='/assets/HomePage/CheckCircleIcon.png'
                    width={70}
                    height={70}
                    alt="Check"
                    className="w-6 h-6 text-green-500" />
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <a
            href="#"
            className="text-[#EB9000] font-semibold hover:underline"
          >
            See More &gt;
          </a>
        </div>
      </div>
    </section>
  );
};

export default AccountTypeSection;
