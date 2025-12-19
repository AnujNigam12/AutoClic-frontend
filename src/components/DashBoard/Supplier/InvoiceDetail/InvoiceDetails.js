import { BsDownload } from "react-icons/bs";

export default function InvoiceDetails() {
    return (
        <div className="text-black p-6 md:p-10">

            {/* Header */}
            <div className="flex justify-between items-start">
                <div>
                    <h2 className="text-xl font-semibold">INV-2025-001</h2>
                    <p className="text-gray-500 text-sm mt-1">Invoice Details</p>
                </div>

                <span className="px-3 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-full">
                    Paid
                </span>
            </div>

            {/* Invoice Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6 text-sm">
                <div>
                    <p className="text-gray-500">PO Number</p>
                    <a href="#" className="text-blue-600 underline">PO-45678</a>
                </div>

                <div>
                    <p className="text-gray-500">Due Date</p>
                    <p className="font-medium">November 15, 2025</p>
                </div>

                <div>
                    <p className="text-gray-500">Buyer</p>
                    <p className="font-medium">Acme Corp</p>
                </div>

                <div>
                    <p className="text-gray-500">Payment Terms</p>
                    <p className="font-medium">Net 30</p>
                </div>

                <div>
                    <p className="text-gray-500">Invoice Date</p>
                    <p className="font-medium">October 15, 2025</p>
                </div>
            </div>

            {/* Divider */}
            <hr className="my-8 border border-[#EB9000]" />

            {/* Amount Breakdown */}
            <div>
                <h3 className="text-lg font-semibold mb-4">Amount Breakdown</h3>
                <div className="bg-[#0000000D] rounded-md p-4 space-y-3 text-sm">
                    <div className="flex justify-between">
                        <span>Subtotal:</span>
                        <span className="font-medium">$14,175.00</span>
                    </div>

                    <div className="flex justify-between">
                        <span>Tax (10%):</span>
                        <span className="font-medium">$1,575.00</span>
                    </div>

                    <div className="border-t pt-3 flex justify-between text-base    ">
                        <span>Total Amount:</span>
                        <span>$15,750.00</span>
                    </div>
                </div>
            </div>

            {/* Divider */}
            <hr className="my-8 border border-[#EB9000]" />

            {/* Attached Files */}
            <div>
                <h3 className="text-lg font-semibold mb-4">Attached Files</h3>
                <div className="flex items-center justify-between bg-[#0000000D] rounded-md p-4 text-sm">
                    <div className="flex items-center gap-3">
                        <span className="text-gray-500">📄</span>
                        <p>invoice-001.pdf</p>
                    </div>
                    <button className="text-gray-600 hover:text-gray-900"><BsDownload /></button>
                </div>
            </div>

            {/* Divider */}
            <hr className="my-8 border border-[#EB9000]" />

            {/* Status Timeline */}
            <div>
                <h3 className="text-lg font-semibold mb-4 underline decoration-blue-500">
                    Status Timeline
                </h3>

                <div className="space-y-10">

                    {/* Created */}
                    <div className="grid grid-cols-[20px_1fr_auto] gap-4">
                        <div className="flex flex-col items-center">
                            <span className="w-3 h-3 rounded-full bg-gray-300"></span>
                            <span className="flex-1 w-px bg-gray-200"></span>
                        </div>

                        <p className="font-medium">Created</p>

                        <p className="text-gray-700 text-sm">October 15, 2025</p>
                    </div>

                    {/* Submitted */}
                    <div className="grid grid-cols-[20px_1fr_auto] gap-4">
                        <div className="flex flex-col items-center">
                            <span className="w-3 h-3 rounded-full bg-gray-300"></span>
                            <span className="flex-1 w-px bg-gray-200"></span>
                        </div>

                        <p className="font-medium">Submitted</p>

                        <p className="text-gray-700 text-sm">October 16, 2025</p>
                    </div>

                    {/* Approved */}
                    <div className="grid grid-cols-[20px_1fr_auto] gap-4">
                        <div className="flex flex-col items-center">
                            <span className="w-3 h-3 rounded-full bg-gray-300"></span>
                            <span className="flex-1 w-px bg-gray-200"></span>
                        </div>

                        <p className="font-medium">Approved</p>

                        <p className="text-gray-700 text-sm">October 18, 2025</p>
                    </div>

                    {/* Paid (highlighted) */}
                    <div className="grid grid-cols-[20px_1fr_auto] gap-4">
                        <div className="flex flex-col items-center">
                            <span className="w-3 h-3 rounded-full bg-orange-500"></span>
                            {/* No line below for last item */}
                        </div>

                        <div>
                            <p className="font-medium">Created</p>
                            <p className="text-gray-500 text-sm">Payment received via bank transfer</p>
                        </div>

                        <p className="text-gray-700 text-sm">November 10, 2025</p>
                    </div>

                </div>
            </div>

            {/* Divider */}
            <hr className="my-8 border border-[#EB9000]" />

            {/* Buttons */}
            <div className="flex justify-end gap-4 mt-10">
                <button className="px-4 py-2 border rounded-lg hover:bg-gray-100">
                    Cancel
                </button>
                <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 flex items-center gap-2">
                    Download PDF <BsDownload />
                </button>
            </div>
        </div>
    );
}
