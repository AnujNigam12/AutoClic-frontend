'use client';
import { useState } from "react";
import { FaCloudUploadAlt } from "react-icons/fa";

export default function BuyerInformation() {
    const [attachments, setAttachments] = useState(null);
    const [urgencyLevel, setUrgencyLevel] = useState('Normal Priority');
    const [paymentTerms, setPaymentTerms] = useState('Net 30 Days');
    const [specialInstructions, setSpecialInstructions] = useState('');
    const [deliveryAddress, setDeliveryAddress] = useState('');
    const [shippingMethod, setShippingMethod] = useState('Air Freight');
    const [incoterms, setIncoterms] = useState('FOB - Free on Board');
    const [expectedDate, setExpectedDate] = useState('');
    const [packagingRequirements, setPackagingRequirements] = useState('');
    const [products, setProducts] = useState([
        {
            supplier: "",
            category: "",
            productName: "",
            partNumber: "",
            quantity: 0,
            targetPrice: 0,
            description: "",
        },
    ]);

    const addProduct = () => {
        setProducts([
            ...products,
            {
                supplier: "",
                category: "",
                productName: "",
                partNumber: "",
                quantity: 0,
                targetPrice: 0,
                description: "",
            },
        ]);
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file && (file.type === 'application/pdf' || file.type === 'image/jpeg') && file.size <= 10 * 1024 * 1024) {
            setAttachments(file);
        } else {
            alert('Only PDF and JPG files up to 10MB are allowed.');
        }
    };

    return (
        <div className="max-w-7xl text-black mx-auto bg-white p-6 rounded-xl shadow-sm space-y-6">
            {/* Buyer Information */}
            <div>
                {/* Header */}
                <div className="mb-5">
                    <h2 className="text-xl font-semibold">Buyer Information</h2>
                    <p className="text-sm">Enter your company and contact details</p>
                </div>

                {/* Form */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                    {/* Company Name */}
                    <div>
                        <label className="block text-sm font-medium">Buyer/Company Name*</label>
                        <input
                            type="text"
                            placeholder="Enter company name"
                            className="w-full mt-1 p-3 rounded-lg border border-[#EB9000]  focus:ring-1 focus:ring-[#EB9000] outline-none bg-white"
                        />
                    </div>

                    {/* Contact Person */}
                    <div>
                        <label className="block text-sm font-medium">Contact Person*</label>
                        <input
                            type="text"
                            placeholder="Enter contact name"
                            className="w-full mt-1 p-3 rounded-lg border border-[#EB9000] bg-white focus:ring-1 focus:ring-[#EB9000] outline-none"
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium">Email Address*</label>
                        <input
                            type="email"
                            placeholder="email@company.com"
                            className="w-full mt-1 p-3 rounded-lg border border-[#EB9000] bg-white focus:ring-1 focus:ring-[#EB9000] outline-none"
                        />
                    </div>

                    {/* Phone */}
                    <div>
                        <label className="block text-sm font-medium">Phone Number*</label>
                        <input
                            type="text"
                            placeholder="+1(555) 000-0000"
                            className="w-full mt-1 p-3 rounded-lg border border-[#EB9000] bg-white focus:ring-1 focus:ring-[#EB9000] outline-none"
                        />
                    </div>

                    {/* Country */}
                    <div className="relative w-full">
                        <label className="block text-sm font-medium">Country*</label>
                        <select className="w-full mt-1 p-3 rounded-lg border border-[#EB9000] bg-white appearance-none focus:ring-1 focus:ring-[#EB9000] outline-none">
                            <option>Select country</option>
                            <option>United Kingdom</option>
                            <option>Germany</option>
                            <option>France</option>
                            <option>China</option>
                            <option>Japan</option>
                            <option>Australian</option>
                        </select>

                        {/* SVG Arrow */}
                        <svg
                            className="absolute right-6 top-2/3 -translate-y-1/2 w-5 h-5 pointer-events-none text-gray-800"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>

                    {/* Preferred Currency */}
                    <div className="relative w-full">
                        <label className="block text-sm font-medium">Preferred Currency*</label>
                        <select className="w-full mt-1 p-3 rounded-lg border border-[#EB9000] bg-white appearance-none focus:ring-1 focus:ring-[#EB9000] outline-none">
                            <option>Select currency</option>
                            <option>USD - US Dollar</option>
                            <option>EUR- Eura</option>
                            <option>GBP - British Pound</option>
                            <option>JPY - Japanese Yen</option>
                            <option>CNY - Chinese Yuan</option>
                            <option>CAD - Canadian Doller</option>
                            <option>AUD - Australian Doller</option>
                        </select>

                        {/* SVG Arrow */}
                        <svg
                            className="absolute right-6 top-2/3 -translate-y-1/2 w-5 h-5 pointer-events-none text-gray-800"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                </div>

                {/* Billing Address */}
                <div className="mt-3">
                    <label className="block text-sm font-medium">Billing Address*</label>
                    <input
                        type="text"
                        placeholder="Enter complete billing address"
                        className="w-full mt-1 p-3 rounded-lg border border-[#EB9000] bg-white focus:ring-1 focus:ring-[#EB9000] outline-none"
                    />
                </div>
            </div>

            <hr className="my-8 border-[#EB9000]" />

            {/* Product Details */}
            <div >
                <h2 className="text-xl font-semibold">Product Details</h2>
                <p className="text-sm mb-5">Specify the products you need quotations for</p>

                {products.map((product, index) => (
                    <div key={index} className="space-y-5">
                        {/* Product Information Form */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {/* Select Supplier */}
                            <div className="relative w-full">
                                <label className="block text-sm font-medium">Select Supplier(s)</label>
                                <select
                                    value={product.supplier}
                                    onChange={(e) => {
                                        const updatedProducts = [...products];
                                        updatedProducts[index].supplier = e.target.value;
                                        setProducts(updatedProducts);
                                    }}
                                    className="w-full mt-1 p-3 rounded-lg border border-[#EB9000] bg-white appearance-none focus:ring-1 focus:ring-[#EB9000] outline-none"
                                >
                                    <option>Select suppliers</option>
                                    {/* Add suppliers options here */}
                                </select>

                                {/* SVG Arrow */}
                                <svg
                                    className="absolute right-6 top-2/3 -translate-y-1/2 w-5 h-5 pointer-events-none text-gray-800"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                </svg>
                            </div>

                            {/* Select Category */}
                            <div className="relative w-full">
                                <label className="block text-sm font-medium">Category</label>
                                <select
                                    value={product.category}
                                    onChange={(e) => {
                                        const updatedProducts = [...products];
                                        updatedProducts[index].category = e.target.value;
                                        setProducts(updatedProducts);
                                    }}
                                    className="w-full mt-1 p-3 rounded-lg border border-[#EB9000] bg-white appearance-none focus:ring-1 focus:ring-[#EB9000] outline-none"
                                >
                                    <option>Select category</option>
                                    <option>Tires</option>
                                    <option>Rims</option>
                                    <option>Brake Components</option>
                                    <option>Suspension Parts</option>
                                    <option>Engine Parts</option>
                                    <option>Body Parts</option>
                                    <option>Other</option>
                                </select>

                                {/* SVG Arrow */}
                                <svg
                                    className="absolute right-6 top-2/3 -translate-y-1/2 w-5 h-5 pointer-events-none text-gray-800"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                </svg>
                            </div>

                            {/* Product Name */}
                            <div>
                                <label className="block text-sm font-medium">Product Name/Part Name</label>
                                <input
                                    type="text"
                                    value={product.productName}
                                    onChange={(e) => {
                                        const updatedProducts = [...products];
                                        updatedProducts[index].productName = e.target.value;
                                        setProducts(updatedProducts);
                                    }}
                                    placeholder="Enter product name"
                                    className="w-full mt-1 p-3 rounded-lg border border-[#EB9000] bg-white focus:ring-1 focus:ring-[#EB9000] outline-none"
                                />
                            </div>

                            {/* Part Number */}
                            <div>
                                <label className="block text-sm font-medium">Part Number/SKU</label>
                                <input
                                    type="text"
                                    value={product.partNumber}
                                    onChange={(e) => {
                                        const updatedProducts = [...products];
                                        updatedProducts[index].partNumber = e.target.value;
                                        setProducts(updatedProducts);
                                    }}
                                    placeholder="Enter part number"
                                    className="w-full mt-1 p-3 rounded-lg border border-[#EB9000] bg-white focus:ring-1 focus:ring-[#EB9000] outline-none"
                                />
                            </div>

                            {/* Quantity Required */}
                            <div>
                                <label className="block text-sm font-medium">Quantity Required*</label>
                                <input
                                    type="number"
                                    value={product.quantity}
                                    onChange={(e) => {
                                        const updatedProducts = [...products];
                                        updatedProducts[index].quantity = Number(e.target.value);
                                        setProducts(updatedProducts);
                                    }}
                                    min="0"
                                    placeholder="0"
                                    className="w-full mt-1 p-3 rounded-lg border border-[#EB9000] bg-white focus:ring-1 focus:ring-[#EB9000] outline-none"
                                />
                            </div>

                            {/* Target Price */}
                            <div>
                                <label className="block text-sm font-medium">Target Price (Optional)</label>
                                <input
                                    type="number"
                                    value={product.targetPrice}
                                    onChange={(e) => {
                                        const updatedProducts = [...products];
                                        updatedProducts[index].targetPrice = Number(e.target.value);
                                        setProducts(updatedProducts);
                                    }}
                                    min="0"
                                    placeholder="0.00"
                                    className="w-full mt-1 p-3 rounded-lg border border-[#EB9000] bg-white focus:ring-1 focus:ring-[#EB9000] outline-none"
                                />
                            </div>
                        </div>

                        {/* Product Description */}
                        <div>
                            <label className="block text-sm font-medium">Product Description</label>
                            <textarea
                                value={product.description}
                                onChange={(e) => {
                                    const updatedProducts = [...products];
                                    updatedProducts[index].description = e.target.value;
                                    setProducts(updatedProducts);
                                }}
                                placeholder="Enter detailed product specifications, requirement’s, or special note"
                                rows={4}
                                className="w-full mt-1 p-3 rounded-lg border border-[#EB9000] bg-white focus:ring-1 focus:ring-[#EB9000] outline-none"
                            />
                        </div>
                    </div>
                ))}

                {/* Add another product */}
                <button
                    onClick={addProduct}
                    className="mt-5 text-md text-black mx-auto w-full py-3 rounded-lg text-semibold cursor-pointer border border-dashed border-[#EB9000]"
                >
                    + Add Another Product
                </button>
            </div>

            <hr className="my-8 border-[#EB9000]" />

            {/* Shipping & Delivery */}
            <div>
                <h2 className="text-xl font-semibold mb-6">Shipping & Delivery</h2>
                <p className="text-sm mb-5">Specify your delivery preferences and requirements</p>
                <form className="space-y-4">
                    <div className="space-y-1">
                        <label htmlFor="deliveryAddress" className="text-sm font-medium">
                            Delivery Address
                        </label>
                        <input
                            type="text"
                            id="deliveryAddress"
                            value={deliveryAddress}
                            onChange={(e) => setDeliveryAddress(e.target.value)}
                            className="w-full p-3 border border-[#EB9000] rounded-md shadow-sm focus:ring-2 focus:ring-orange-400 outline-none"
                            placeholder="Enter complete delivery address"
                            required
                        />
                    </div>

                    <div className="space-y-1 relative">
                        <label htmlFor="shippingMethod" className="text-sm font-medium">
                            Preferred Shipping Method
                        </label>
                        <select
                            id="shippingMethod"
                            value={shippingMethod}
                            onChange={(e) => setShippingMethod(e.target.value)}
                            className="w-full p-3 border appearance-none border-[#EB9000] rounded-md shadow-sm focus:ring-2 focus:ring-orange-400 outline-none"
                            required
                        >
                            <option>Air Freight</option>
                            <option>Sea Freight</option>
                            <option>Express Courier</option>
                            <option>Road Transport</option>
                            <option>Rail Transport</option>
                        </select>

                        {/* SVG Arrow */}
                        <svg
                            className="absolute right-6 top-2/3 -translate-y-1/2 w-5 h-5 pointer-events-none text-gray-800"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>

                    <div className="space-y-1 relative">
                        <label htmlFor="incoterms" className="text-sm font-medium">
                            Incoterms/Shipping Terms
                        </label>
                        <select
                            id="incoterms"
                            value={incoterms}
                            onChange={(e) => setIncoterms(e.target.value)}
                            className="w-full p-3 border border-[#EB9000] rounded-md shadow-sm focus:ring-2 focus:ring-orange-400 appearance-none outline-none"
                            required
                        >
                            <option>FOB - Free on Board</option>
                            <option>CIF - Cost Insurance and Freight</option>
                            <option>EXW - Ex Works</option>
                            <option>DDP - Delivered Duty Paid</option>
                            <option>FC - Free Carrier</option>
                            <option>DAP - Delivered at Place</option>
                        </select>

                        {/* SVG Arrow */}
                        <svg
                            className="absolute right-6 top-2/3 -translate-y-1/2 w-5 h-5 pointer-events-none text-gray-800"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>

                    <div className="space-y-1">
                        <label htmlFor="expectedDate" className="text-sm font-medium">
                            Expected Delivery Date
                        </label>
                        <input
                            type="date"
                            id="expectedDate"
                            value={expectedDate}
                            onChange={(e) => setExpectedDate(e.target.value)}
                            className="w-full p-3 border border-[#EB9000] rounded-md shadow-sm focus:ring-2 focus:ring-orange-400 outline-none"
                            required
                        />
                    </div>

                    <div className="space-y-1">
                        <label htmlFor="packagingRequirements" className="text-sm font-medium">
                            Packaging Requirements (Optional)
                        </label>
                        <textarea
                            id="packagingRequirements"
                            value={packagingRequirements}
                            onChange={(e) => setPackagingRequirements(e.target.value)}
                            className="w-full p-3 border border-[#EB9000] rounded-md shadow-sm focus:ring-2 focus:ring-orange-400 outline-none"
                            placeholder="Specify any special packaging requirements or instructions"
                        />
                    </div>
                </form>
            </div>

            <hr className="my-8 border-[#EB9000]" />

            {/* Additional Information */}
            <div>
                <h2 className="text-xl font-semibold">Additional Information</h2>
                <p className="text-sm mb-6">Upload attachments and provide any additional details</p>

                <form className="space-y-6">
                    {/* Attachments Section */}
                    <div className="space-y-1 realtive">
                        <label htmlFor="attachments" className="text-sm font-medium">Attachments</label>
                        <div className="border-dashed border-2 border-[#EB9000] p-10 rounded-lg text-center cursor-pointer">
                            <FaCloudUploadAlt className="mx-auto text-gray-400 text-4xl" />
                            <input
                                type="file"
                                id="attachments"
                                accept=".pdf, .jpg, .jpeg"
                                onChange={handleFileChange}
                                className="hidden"
                            />
                            <p>
                                <span>Drop files here</span> or click to upload
                                <br />
                                PDF, JPG up to 10MB
                            </p>
                            {attachments && <p className="text-sm text-gray-700 mt-2">{attachments.name}</p>}
                        </div>
                    </div>

                    {/* Urgency Level Dropdown */}
                    <div className="space-y-1 relative">
                        <label htmlFor="urgencyLevel" className="text-sm font-medium">Urgency Level</label>
                        <select
                            id="urgencyLevel"
                            value={urgencyLevel}
                            onChange={(e) => setUrgencyLevel(e.target.value)}
                            className="w-full p-3 border border-[#EB9000] rounded-md shadow-sm focus:ring-2 focus:ring-orange-400 outline-none appearance-none"
                            required
                        >
                            <option>Normal Priority</option>
                            <option>High Priority</option>
                        </select>

                        {/* SVG Arrow */}
                        <svg
                            className="absolute right-6 top-2/3 -translate-y-1/2 w-5 h-5 pointer-events-none text-gray-800"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>

                    {/* Payment Terms Dropdown */}
                    <div className="space-y-1 relative">
                        <label htmlFor="paymentTerms" className="text-sm font-medium">Payment Terms Preference</label>
                        <select
                            id="paymentTerms"
                            value={paymentTerms}
                            onChange={(e) => setPaymentTerms(e.target.value)}
                            className="w-full p-3 border border-[#EB9000] rounded-md shadow-sm focus:ring-2 focus:ring-orange-400 outline-none appearance-none"
                            required
                        >
                            <option>Net 30 Days</option>
                            <option>Net 60 Days</option>
                            <option>Advance Payment</option>
                            <option>Cash on Delivery</option>
                            <option>Letter of Credit</option>
                            <option>Milestone-based</option>
                        </select>

                        {/* SVG Arrow */}
                        <svg
                            className="absolute right-6 top-2/3 -translate-y-1/2 w-5 h-5 pointer-events-none text-gray-800"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>

                    {/* Special Instructions/Notes Textarea */}
                    <div className="space-y-1">
                        <label htmlFor="specialInstructions" className="text-sm font-medium">Special Instructions/Notes</label>
                        <textarea
                            id="specialInstructions"
                            value={specialInstructions}
                            onChange={(e) => setSpecialInstructions(e.target.value)}
                            className="w-full p-3 border border-[#EB9000] rounded-md shadow-sm focus:ring-2 focus:ring-orange-400 outline-none"
                            placeholder="Enter any special instructions, requirements, or additional information for suppliers"
                        />
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-4 justify-end">
                        <button
                            type="button"
                            className="py-3 px-10 border border-black rounded-md shadow-sm hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500"
                        >
                            Save a Draft
                        </button>
                        <button
                            type="submit"
                            className="px-10 py-3 bg-[#EB9000] text-white rounded-md shadow-sm hover:bg-[#EB8000] focus:outline-none focus:ring-2 focus:ring-[#EB9000]"
                        >
                            Submit RFQ
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
