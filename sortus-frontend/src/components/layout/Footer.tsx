import React from "react";
import { FaInstagram, FaPaperPlane } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Footer: React.FC = () => {
  const navigate = useNavigate();
  return (
    <footer className="bg-[#0D121F] text-white py-12 px-6 select-none">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 text-sm">
        {/* SortUs Logo + Contact */}
        <div>
          <div className="flex items-center space-x-3 mb-4">
            <img
              src="./SortUsLogo-removebg-preview.png"
              alt="SortUs Logo"
              className="w-10 h-10 bg-white rounded-sm"
            />
            <span className="font-bold text-lg">SortUs</span>
          </div>
          <ul className="space-y-2 text-slate-400">
            <li className="flex items-start gap-2">
              <span>📍</span>
              <span>
                Head Office: E-wing, Design Building, Kate Patil Nagar, Alandi,
                PUNE - 412105
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span>📧</span>
              <span>sortus.ewaste@gmail.com</span>
            </li>
            <li className="flex items-start gap-2">
              <span>📞</span>
              <span>+91-9322933545</span>
            </li>
          </ul>
        </div>

        {/* Company Links */}
        <div>
          <h4 className="font-semibold mb-4 text-lg">Company</h4>
          <ul className="space-y-2 text-slate-400">
            <li className=" cursor-pointer hover:underline w-fit">About Us</li>
            <li className=" cursor-pointer hover:underline w-fit">
              Team (optional)
            </li>
            <li className=" cursor-pointer hover:underline w-fit">
              Careers (if applicable)
            </li>
            <li className=" cursor-pointer hover:underline w-fit">
              Blog (if planned)
            </li>
          </ul>
        </div>

        {/* Services Links */}
        <div>
          <h4 className="font-semibold mb-4 text-lg">Services</h4>
          <ul className="space-y-2 text-slate-400">
            <li
              onClick={() => navigate("")}
              className="cursor-pointer hover:underline w-fit"
            >
              How It Works
            </li>
            <li
              onClick={() => navigate("")}
              className="cursor-pointer hover:underline w-fit"
            >
              Schedule a Pickup
            </li>
            <li
              onClick={() => navigate("pricelist")}
              className="cursor-pointer hover:underline w-fit"
            >
              Price List
            </li>
            <li
              onClick={() => navigate("eco-store")}
              className="cursor-pointer hover:underline w-fit"
            >
              Eco-Store
            </li>
          </ul>
        </div>

        {/* Subscribe Section */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Stay up to date</h4>
          <div className="relative mb-6">
            <input
              type="email"
              placeholder="Your email address"
              className="w-full py-2 pl-4 pr-10 rounded-md bg-[#1C2431] text-white placeholder-gray-400"
            />
            <button className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white">
              <FaPaperPlane />
            </button>
          </div>
          <div className="flex space-x-4">
            <a
              href="https://www.instagram.com/sortus.ewaste?igsh=MWg5Z2dicWNtdmdxZA=="
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white text-2xl"
            >
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="text-center text-xs text-gray-400 mt-12">
        © {new Date().getFullYear()} <strong>SortUs</strong>. All rights
        reserved.
      </div>
    </footer>
  );
};

export default Footer;