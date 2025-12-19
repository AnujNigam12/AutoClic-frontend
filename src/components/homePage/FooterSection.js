"use client";

import { FaLinkedinIn, FaTwitter, FaFacebookF } from "react-icons/fa";

export default function FooterSection() {
  return (
    <footer>
      {/* Bottom Footer Section */}
      <div className="bg-[#023C44] text-white py-10 px-6 md:px-16">
        <div className="max-w-7xl mx-auto grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-semibold mb-3">AutoClic</h3>
            <p className="text-sm text-gray-300">
              The leading B2B platform connecting automotive dealers and workshops across Europe.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li className="transition-all duration-300 ease-in-out hover:scale-110"><a href="#" className="cursor-pointer hover:text-white">About</a></li>
              <li className="transition-all duration-300 ease-in-out hover:scale-110"><a href="#" className="cursor-pointer hover:text-white">Contact</a></li>
              <li className="transition-all duration-300 ease-in-out hover:scale-110"><a href="#" className="cursor-pointer hover:text-white">Blog</a></li>
              <li className="transition-all duration-300 ease-in-out hover:scale-110"><a href="#" className="cursor-pointer hover:text-white">Careers</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-3">Legal</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li className="transition-all duration-300 ease-in-out hover:scale-110"><a href="#" className="cursor-pointer hover:text-white">Privacy Policy</a></li>
              <li className="cursor-pointer transition-all duration-300 ease-in-out hover:scale-110"><a href="#" className="cursor-pointer hover:text-white">Terms of Service</a></li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-semibold mb-3">Follow Us</h4>
            <div className="flex gap-4 text-lg">
              <a href="#" className="cursor-pointer hover:text-[#EB9000] transition-all duration-300 ease-in-out hover:scale-130">
                <FaLinkedinIn />
              </a>
              <a href="#" className="cursor-pointer hover:text-[#EB9000] transition-all duration-300 ease-in-out hover:scale-130">
                <FaTwitter />
              </a>
              <a href="#" className="cursor-pointer hover:text-[#EB9000] transition-all duration-300 ease-in-out hover:scale-130">
                <FaFacebookF />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
