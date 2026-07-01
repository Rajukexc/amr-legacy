import React, { useEffect, useState } from "react";
import ProjectHighlights from "../components/Phighlights.jsx";
import ConstructionUpdate from "../components/ConstructionUpdate.jsx";
import ProjectSpecifications from "../components/Pspecifications.jsx";
import WhyChooseUs from "../components/Whychooseus.jsx";
import LocationHighlights from "../components/Lhighlights.jsx";
import Testimonials from "../components/Testimonials.jsx";
import OdometerMilestones from "../components/Milestones.jsx";
import GoldenTree from "../components/goldentree.jsx";
import HeroBanner from "../assets/images/amr hero2.jpg";

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    setIsVisible(true);

    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <section className="relative w-full h-[80vh] md:h-screen overflow-hidden">
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            transform: `translateY(${scrollY * 0.4}px)`,
            transition: "transform 0.1s ease-out",
          }}
        >
          <img
            src={HeroBanner}
            alt="AMR Legacy"
            className="w-full h-full object-cover scale-110"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/40" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-5">
          <div
            className={`transform transition-all duration-[1500ms] ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-20 opacity-0"
            }`}
          >
            <h1
              className="text-white text-5xl md:text-6xl lg:text-7xl font-light tracking-tight mb-4"
              style={{
                fontFamily: '"Outfit", "Inter", sans-serif',
                textShadow: "0 4px 20px rgba(0,0,0,0.5)",
              }}
            >
              AMR <span className="font-medium">Legacy</span>
            </h1>
            <p className="text-white/90 text-lg md:text-xl max-w-2xl mx-auto">
              Premium living spaces in Gowrelly, Hyderabad
            </p>
          </div>
        </div>
      </section>

      <ProjectHighlights />
      <ConstructionUpdate />
      <ProjectSpecifications />
      <WhyChooseUs />
      <LocationHighlights />
      <Testimonials />
      <OdometerMilestones />
      <GoldenTree />
    </>
  );
}
