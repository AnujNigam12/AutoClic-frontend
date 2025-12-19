export default function ChatList() {
    return (
        <div className="h-full flex flex-col p-4 space-y-4 text-black">

            <h2 className="text-2xl font-semibold">Let’s Chat & Go</h2>

            {/* Search */}
            <div className="space-y-3">
                <input
                    type="text"
                    placeholder="Search by name or Order ID"
                    className="w-full px-4 py-2 rounded-xl border border-[#EB9000]"
                />
                <div className="flex gap-3">
                    <select className="w-1/2 px-3 py-2 rounded-xl border border-[#EB9000]">
                        <option>All Messages</option>
                    </select>

                    <select className="w-1/2 px-3 py-2 rounded-xl border border-[#EB9000]">
                        <option>All Types</option>
                    </select>
                </div>
            </div>

            {/* Chat Cards */}
            <div className="mt-4 space-y-3 overflow-y-auto">

                <div className="bg-[#EB9000] rounded-2xl p-6 text-white flex flex-col gap-4">
                    {/* Top Row */}
                    <div className="flex items-center gap-4 -mt-1">
                        <img
                            src="/profile.jpg"
                            alt="User"
                            className="w-14 h-14 rounded-full object-cover"
                        />

                        <div>
                            <p className="text-lg font-semibold">Sarah Johnson</p>
                            <p className="text-sm opacity-90">TechMart Solutions</p>
                        </div>
                    </div>


                    <div className="flex items-center justify-between -mt-3">
                        {/* Order Type Badge */}
                        <span className="bg-[#CDFFDF] text-[#004419] px-5 py-1 rounded-full w-fit text-sm font-medium">
                            Order
                        </span>
                        {/* Order ID */}
                        <p className="text-lg font-medium">#ORD-2024-1001</p>
                    </div>

                    {/* Message */}
                    <p className="text-base -mt-2">
                        Can you provide an updated delivery timeline?
                    </p>

                    {/* Timestamp */}
                    <p className="text-sm opacity-90 -mt-4">25 min ago</p>
                </div>

                {/* Divider */}
                <hr className="my-4 border-orange-300" />

                <div className="rounded-2xl p-6 flex flex-col gap-4">
                    {/* Top Row */}
                    <div className="flex items-center gap-4 -mt-1">
                        <img
                            src="/profile.jpg"
                            alt="User"
                            className="w-14 h-14 rounded-full object-cover"
                        />

                        <div>
                            <p className="text-lg font-semibold">David Park</p>
                            <p className="text-sm opacity-90">Ecommerce Hub</p>
                        </div>
                    </div>


                    <div className="flex items-center justify-between -mt-3">
                        {/* Order Type Badge */}
                        <span className="bg-[#E5E7EB] text-black px-5 py-1 rounded-full w-fit text-sm font-medium">
                            General Inquiry
                        </span>
                        {/* Order ID */}
                        <p className="text-lg font-medium">#ORD-2024-1055</p>
                    </div>

                    {/* Message */}
                    <p className="text-base -mt-2">
                        We need to discuss bulk pricing options
                    </p>

                    {/* Timestamp */}
                    <p className="text-sm opacity-90 -mt-4">41 mins ago</p>
                </div>

                {/* Divider */}
                <hr className="my-4 border-orange-300" />

                <div className="rounded-2xl p-6 flex flex-col gap-4">
                    {/* Top Row */}
                    <div className="flex items-center gap-4 -mt-1">
                        <img
                            src="/profile.jpg"
                            alt="User"
                            className="w-14 h-14 rounded-full object-cover"
                        />

                        <div>
                            <p className="text-lg font-semibold">Michael Chen</p>
                            <p className="text-sm opacity-90">Global Imports Ltd</p>
                        </div>
                    </div>

                    <div className="flex items-center justify-between -mt-3">
                        {/* Order Type Badge */}
                        <span className="bg-[#2563EB33] text-[#2563EB] px-5 py-1 rounded-full w-fit text-sm font-medium">
                            Order
                        </span>
                        {/* Order ID */}
                        <p className="text-lg font-medium">#RFQ-2024-0523</p>
                    </div>

                    {/* Message */}
                    <p className="text-base -mt-2">
                        Thank you for the quote. We'll review and get back.
                    </p>

                    {/* Timestamp */}
                    <p className="text-sm opacity-90 -mt-4">Yesterday</p>
                </div>

                {/* Divider */}
                <hr className="my-4 border-orange-300" />

                <div className="rounded-2xl p-6 flex flex-col gap-4">
                    {/* Top Row */}
                    <div className="flex items-center gap-4 -mt-1">
                        <img
                            src="/profile.jpg"
                            alt="User"
                            className="w-14 h-14 rounded-full object-cover"
                        />

                        <div>
                            <p className="text-lg font-semibold">Emily Rodriguez</p>
                            <p className="text-sm opacity-90">Retail Pros Inc</p>
                        </div>
                    </div>

                    <div className="flex items-center justify-between -mt-3">
                        {/* Order Type Badge */}
                        <span className="bg-[#CDFFDF] text-[#004419] px-5 py-1 rounded-full w-fit text-sm font-medium">
                            Order
                        </span>
                        {/* Order ID */}
                        <p className="text-lg font-medium">#ORD-2024-1001</p>
                    </div>

                    {/* Message */}
                    <p className="text-base -mt-2">
                        Perfect, thanks for the quick response!
                    </p>

                    {/* Timestamp */}
                    <p className="text-sm opacity-90 -mt-4">3d ago</p>
                </div>
            </div>
        </div>
    );
}
