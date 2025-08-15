import React from "react";
import { useNavigate } from "react-router-dom";
import LeafBackground from "../home/LeafBackground";

const steps = [
  {
    id: 1,
    title: "SELECT E-WASTE TYPE",
    description:
      "Choose from electronics batteries appliances or other recyclable atoms from are comprehensive list",
    image: "/illustrations/HowItWorks1.svg",
  },
  {
    id: 2,
    title: "SET LOCATION AND TIME",
    description:
      "Enter your address and select a convenient pickup time that works with your schedule",
    image: "/illustrations/HowItWorks2.svg",
  },
  {
    id: 3,
    title: "SET LOCATION AND TIME",
    description:
      "Are certified ECO friendly agent collect your items safely and responsibly",
    image: "/illustrations/HowItWorks3.svg",
  },
  {
    id: 4,
    title: "SET LOCATION AND TIME",
    description:
      "Get rewarded with eco points that get be redeem for discount and special offers",
    image: "/illustrations/HowItWorks4.svg",
  },
];

const HowItWorks: React.FC = () => {
  const navigate = useNavigate();

  const handleStartSorting = () => {
    navigate("/login");
  };

  return (
    <section className="relative py-16 bg-[#EDF4ED] text-center overflow-hidden">
      <LeafBackground />

      <h2 className="text-3xl font-bold mb-12 font-sans relative z-10">
        The SortUs Flow: Simple. Smart. Sorted.
      </h2>

      <div className="max-w-7xl mx-auto px-6 py-10 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div
              key={step.id}
              className="flex flex-col items-center text-center px-4"
            >
              {/* Illustration */}
              <img
                src={step.image}
                alt={step.title}
                className="w-36 h-36 mb-4 object-contain"
              />

              {/* Title */}
              <h3 className="font-semibold text-base md:text-lg text-gray-800 mb-2 uppercase">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Button */}
      <div className="mt-10 z-10 relative">
        <button
          onClick={handleStartSorting}
          className="bg-green-600 hover:bg-green-700 text-white font-medium px-6 py-3 rounded-md transition duration-300 shadow-md"
        >
          START SORTING NOW
        </button>
      </div>
    </section>
  );
};

export default HowItWorks;