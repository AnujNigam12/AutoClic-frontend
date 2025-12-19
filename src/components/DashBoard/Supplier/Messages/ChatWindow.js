import { FaPaperclip } from "react-icons/fa";
import Image from "next/image";
import { BsFillEmojiSmileFill } from "react-icons/bs";

export default function ChatWindow() {
  return (
    <div className="flex flex-col h-full text-black rounded-xl">

      {/* Chat Messages */}
      <div className="flex-1 px-6 py-4 overflow-y-auto space-y-6">

        {/* Received msg */}
        <div className="flex items-start gap-3">
          <img
            src="/user1.jpg"
            alt="avatar"
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <p className="px-5 py-3 bg-[#EB9000] text-white rounded-xl text-sm">
              Hi, I wanted to check on the status of order ORD-2024-1001
            </p>
            <p className="text-xs text-gray-500 mt-1">7:20 PM</p>
          </div>
        </div>

        {/* Sent msg */}
        <div className="flex justify-end items-start gap-3">
          <div>
            <p className="px-5 py-3 bg-[#EB9000] text-white rounded-xl text-sm">
              Hello Sarah! The order is currently being processed and
              will ship by end of this week.
            </p>
            <p className="text-xs text-gray-500 mt-1 text-right">7:22 PM</p>
          </div>
          <img
            src="/user2.jpg"
            alt="avatar"
            className="w-10 h-10 rounded-full object-cover"
          />
        </div>

        {/* More messages... */}
        <div className="flex items-start gap-3">
          <img src="/user1.jpg" className="w-10 h-10 rounded-full" />
          <div>
            <p className="px-5 py-3 bg-[#EB9000] text-white rounded-xl text-sm">
              That sounds good. Do you have tracking information?
            </p>
            <p className="text-xs text-gray-500 mt-1">7:30 PM</p>
          </div>
        </div>

        {/* Sent msg */}
        <div className="flex justify-end items-start gap-3">
          <div>
            <p className="px-5 py-3 bg-[#EB9000] text-white rounded-xl text-sm">
               I will send you the tracking number once the shipment is dispatched.
            </p>
            <p className="text-xs text-gray-500 mt-1 text-right">7:22 PM</p>
          </div>
          <img
            src="/user2.jpg"
            alt="avatar"
            className="w-10 h-10 rounded-full object-cover"
          />
        </div>

        {/* More messages... */}
        <div className="flex items-start gap-3">
          <img src="/user1.jpg" className="w-10 h-10 rounded-full" />
          <div>
            <p className="px-5 py-3 bg-[#EB9000] text-white rounded-xl text-sm">
             Can you provide an updated delivery timeline?
            </p>
            <p className="text-xs text-gray-500 mt-1">7:30 PM</p>
          </div>
        </div>

        {/* Sent msg */}
        <div className="flex justify-end items-start gap-3">
          <div>
            <p className="px-5 py-3 bg-[#EB9000] text-white rounded-xl text-sm">
              ...
            </p>
            <p className="text-xs text-gray-500 mt-1 text-right">7:22 PM</p>
          </div>
          <img
            src="/user2.jpg"
            alt="avatar"
            className="w-10 h-10 rounded-full object-cover"
          />
        </div>

      </div>

{/* Input Bar */}
<div className="bg-[#EB9000] p-4 flex items-center gap-3">

  {/* Input container */}
  <div className="flex items-center bg-white rounded-full shadow-md px-5 py-3 flex-1">

    {/* Emoji Icon */}
    <span className="text-[#EB9000] text-xl mr-3">
      <BsFillEmojiSmileFill />
    </span>

    {/* Input */}
    <input
      type="text"
      placeholder="Type your message here..."
      className="flex-1 bg-transparent outline-none text-gray-700"
    />

    {/* Attachment Icon */}
    <span className="text-[#EB9000] text-xl ml-3">
      <FaPaperclip />
    </span>
  </div>

  {/* Send Button */}
  <button className="bg-white shadow-md w-12 h-12 flex items-center justify-center rounded-xl">
    <span className="text-[#EB9000] text-xl"><Image src='/assets/DashBoard/Supplier/Vector.svg' width={30} height={10} alt='send' /></span>
  </button>
</div>

    </div>
  );
}
