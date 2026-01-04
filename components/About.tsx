"use client";

import React, { useEffect, useRef, useState } from "react";
import { BUSINESS_INFO } from "@/lib/constants";

const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="section-padding bg-[#FDFAF5] relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#F5DEB3] rounded-full opacity-20 blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#CD853F] rounded-full opacity-20 blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl relative z-10">
        <div
          className={`text-center mb-12 ${
            isVisible ? "animate-fade-in" : "opacity-0"
          }`}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#6F4E37] mb-4">
            About Us
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#6F4E37] to-[#D2691E] mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div
            className={`${
              isVisible ? "animate-slide-in-left" : "opacity-0"
            } space-y-6`}
          >
            <p className="text-lg text-[#2C1810] leading-relaxed">
              {BUSINESS_INFO.description}
            </p>

            <p className="text-base text-[#6F4E37] leading-relaxed">
              From specialty coffees to refreshing cold beverages, from
              delectable desserts to savory snacks, we offer something for
              everyone. Our baristas are passionate about their craft, ensuring
              every cup is brewed to perfection.
            </p>
          </div>

          <div
            className={`${
              isVisible ? "animate-slide-in-right" : "opacity-0"
            } grid grid-cols-2 gap-6`}
          >
            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 text-center transform hover:scale-105 transition-transform">
              <div className="text-4xl mb-3">☕</div>
              <h3 className="text-xl font-bold text-[#6F4E37] mb-2">
                Quality Beverages
              </h3>
              <p className="text-sm text-[#2C1810]">
                Expertly crafted drinks using premium ingredients
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 text-center transform hover:scale-105 transition-transform">
              <div className="text-4xl mb-3">🏠</div>
              <h3 className="text-xl font-bold text-[#6F4E37] mb-2">
                Cozy Ambiance
              </h3>
              <p className="text-sm text-[#2C1810]">
                Warm and inviting atmosphere for relaxation
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 text-center transform hover:scale-105 transition-transform">
              <div className="text-4xl mb-3">💝</div>
              <h3 className="text-xl font-bold text-[#6F4E37] mb-2">
                Friendly Service
              </h3>
              <p className="text-sm text-[#2C1810]">
                Exceptional hospitality from our dedicated team
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 text-center transform hover:scale-105 transition-transform">
              <div className="text-4xl mb-3">🍰</div>
              <h3 className="text-xl font-bold text-[#6F4E37] mb-2">
                Fresh Treats
              </h3>
              <p className="text-sm text-[#2C1810]">
                Delicious pastries and desserts made daily
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
