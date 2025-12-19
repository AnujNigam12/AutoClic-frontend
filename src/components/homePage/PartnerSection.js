import Image from 'next/image';

const PartnerSection = () => {
    return (
        <div className="container sm:text-start py-16 bg-gray-50 ">
            <h2 className="text-4xl font-semibold text-gray-900 mb-8 sm:ml-15 mx-5">
                Why Partners Choose Our Platform
            </h2>
            <p className="text-lg text-gray-600 mb-12 sm:w-[43%] sm:ml-15 mx-5">
                From trusted suppliers to seamless ordering and Europe-wide reach, we provide everything dealers and workshops need to grow their business with confidence.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 sm:ml-15">
                {/* Card 1 */}
                <div className="flex flex-col items-center p-6">
                    <Image
                        src="/assets/HomePage/Partner3.jpg"
                        alt="Boost Sales"
                        width={350}
                        height={200}
                        className="cursor-pointer h-[237px] mb-4 rounded-lg"
                    />
                    <div className='text-start'>
                        <h3 className="text-xl font-semibold text-gray-800 mb-2">Boost Sales & Purchases</h3>
                        <p className="text-gray-600 mb-4">Increase your business volume with our extensive network</p>
                        <a href="#" className="text-[#EB9000] font-semibold">Discover more &rarr;</a>
                    </div>
                </div>
                {/* Card 2 */}
                <div className="flex flex-col items-center p-6">
                    <Image
                        src="/assets/HomePage/Partner1.jpg"
                        alt="Safe Transactions"
                        width={350}
                        height={200}
                        className="cursor-pointer mb-4 rounded-lg"
                    />
                    <div className='text-start'>
                        <h3 className="text-xl font-semibold text-gray-800 mb-2">Safe & Verified Transactions</h3>
                        <p className="text-gray-600 mb-4">Secure payments and verified business partners</p>
                        <a href="#" className="text-[#EB9000] font-semibold">Discover more &rarr;</a>
                    </div>
                </div>
                {/* Card 3 */}
                <div className="flex flex-col items-center p-6">
                    <Image
                        src="/assets/HomePage/Partner2.jpg"
                        alt="Expand Across Europe"
                        width={350}
                        height={200}
                        className="cursor-pointer mb-4 rounded-lg"
                    />
                    <div className='text-start'>
                        <h3 className="text-xl font-semibold text-gray-800 mb-2">Expand Across Europe</h3>
                        <p className="text-gray-600 mb-4">Reach new markets in 15 European countries</p>
                        <a href="#" className="text-[#EB9000] font-semibold">Discover more &rarr;</a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PartnerSection;
