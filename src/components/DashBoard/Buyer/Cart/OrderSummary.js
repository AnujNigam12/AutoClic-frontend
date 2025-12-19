// components/OrderSummary.js
import { useState } from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import Link from "next/link";

const OrderSummary = () => {
    const [couponCode, setCouponCode] = useState("");
    const [discount, setDiscount] = useState(0);

    const applyCoupon = () => {
        // You can add a logic to apply the discount here
        if (couponCode === "SAVE10") {
            setDiscount(10); // Example for 10% discount
        } else if (couponCode === "SAVE20") {
            setDiscount(20); // Example for 20% discount
        }
    };
    const subtotal = 525;
    const shipping = 100;
    const taxes = subtotal * 0.08;
    const total = subtotal + shipping + taxes - discount;

    return (
        <div className="rounded-lg">
            <div className="bg-[#EB9000] text-black p-4 pl-15 rounded-lg mb-6">
                <h2 className="text-2xl font-semibold">Order Summary</h2>
                <p className="">4 items in cart</p>
            </div>

            <div className="space-y-4">
                <div className="flex justify-between mx-15">
                    <span className="text-gray-900">Subtotal</span>
                    <span className="text-gray-900">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between mx-15">
                    <span className="text-gray-900">Shipping</span>
                    <span className="text-gray-900">${shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between mx-15">
                    <span className="text-gray-900">Taxes (8%)</span>
                    <span className="text-gray-900">${taxes.toFixed(2)}</span>
                </div>

                <hr className="border-[#EB9000]" />
                <div className="flex justify-between mx-15">
                    <span className="font-semibold text-black">Total</span>
                    <span className="font-semibold text-black">${total.toFixed(2)}</span>
                </div>
                <hr className="border-[#EB9000]" />
            </div>
            <div className="mt-6 mx-15">
                <label htmlFor="couponCode" className="block text-md font-medium text-black">Have a coupon code?</label>
                <div className="flex mt-2 gap-10">
                    <input
                        type="text"
                        id="couponCode"
                        className="p-2 bg-[#E5E7EB] rounded-md w-full placeholder-gray-600 font-semibold focus:outline-none focus:ring-2 focus:ring-orange-500"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        placeholder="Enter code"
                    />
                    <button
                        onClick={applyCoupon}
                        className="text-black border border-[#EB9000] px-10 py-2 rounded-lg hover:bg-[#EB9000] hover:text-white font-semibold"
                    >
                        Apply
                    </button>
                </div>
                <p className="text-black text-sm mt-2">Try: SAVE10, SAVE20, or WELCOME15</p>
            </div>
            <div className="mt-6 mb-20 ml-[77%]">
                <Link href='/dashboard/Buyer/checkout'>
            <button className="w-60 cursor-pointer flex mb-3 items-end gap-5 bg-[#EB9000] text-white py-3 px-4 rounded-md hover:border hover:text-[#EB9000] hover:border-[#EB9000] hover:bg-white font-semibold">
                <span>Proceed to Checkout</span> <FaArrowRightLong />
            </button>
            </Link>
                <p className="text-black font-lighter -ml-35">Secure and encrypted checkout for worry-free orders</p>
            </div>
        </div>
    );
};

export default OrderSummary;
