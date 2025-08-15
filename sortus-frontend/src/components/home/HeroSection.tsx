import React from "react";
import { useNavigate } from "react-router-dom";
import LeafBackground from "../home/LeafBackground";

interface HeroSectionProps {
  role: "individual" | "business";
  setRole: React.Dispatch<React.SetStateAction<"individual" | "business">>;
}

const HeroSection: React.FC<HeroSectionProps> = ({ role, setRole }) => {
  const navigate = useNavigate();

  const handleStartSortingClick = () => {
    navigate("/login");
  };

  const handleToggle = () => {
    setRole(role === "individual" ? "business" : "individual");
  };

  return (
    <section className="relative flex flex-col items-center justify-start w-full bg-[#EDF4ED] overflow-hidden pt-0 mt-0">
      <div className="absolute top-6 left-4 sm:left-20 z-50 flex items-center gap-2">
        <label className="flex items-center cursor-pointer relative">
          <input
            type="checkbox"
            checked={role === "business"}
            onChange={handleToggle}
            className="sr-only"
          />
          <div className="w-12 h-6 bg-white border border-orange-500 rounded-full flex items-center px-0.5 transition-colors duration-300">
            <div
              className={`w-5 h-5 rounded-full border border-orange-500 bg-white shadow-md transform transition-transform duration-300 ${
                role === "individual" ? "translate-x-0" : "translate-x-6"
              }`}
            />
          </div>
        </label>
        <span className="text-xs font-semibold text-gray-700">
          {role === "individual" ? "FOR INDIVIDUAL" : "FOR BUSINESS"}
        </span>
      </div>

      <LeafBackground />
      <div className="w-full max-w-[1440px] mx-auto relative z-10 px-4 sm:px-6">
        <img
          src="/illustrations/Herosection.svg"
          alt="Hero Section Illustration"
          className="w-full h-auto"
        />
        <div
          className="absolute left-1/2 transform -translate-x-1/2 top-[60%] sm:top-[58%] md:top-[54%] z-30 cursor-pointer"
          onClick={handleStartSortingClick}
        >
          <img
            src="/illustrations/Startsortingnow.svg"
            alt="Start Sorting Now Button"
            className="w-[120px] sm:w-[135px] md:w-[150px] hover:scale-105 transition-transform"
          />
        </div>
      </div>

      <div className="h-16 md:h-24" />
    </section>
  );
};

export default HeroSection;
