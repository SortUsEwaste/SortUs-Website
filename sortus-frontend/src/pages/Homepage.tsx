import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

import HeroSection from "../components/home/HeroSection";
import ImpactStats from "../components/home/ImpactStats";
import ImpactStatsBusiness from "../components/home/ImapctStatsBussiness";
import HowItWorks from "../components/home/HowItWorks";
import RewardsSectionIndividual from "../components/home/RewardsSection";
import RewardsSectionBusiness from "../components/home/RewardsSectionBusiness";
import Testimonials from "../components/home/Testimonials";
import FAQSection from "../components/home/FAQSection";
import FAQmore from "../components/home/FAQmore";

const Homepage: React.FC = () => {
  const [role, setRole] = useState<"individual" | "business">("individual");
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location]);
  if (location.pathname === "/faq-more") {
    return <FAQmore />;
  }

  return (
    <div className="bg-white text-gray-900 w-full">
      <HeroSection role={role} setRole={setRole} />

      <div id="impact-stats">
        {role === "individual" ? <ImpactStats /> : <ImpactStatsBusiness />}
      </div>

      <div id="how-it-works">
        <HowItWorks />
      </div>

      {role === "individual" ? (
        <RewardsSectionIndividual />
      ) : (
        <RewardsSectionBusiness />
      )}

      <Testimonials />
      <FAQSection />
    </div>
  );
};

export default Homepage;
