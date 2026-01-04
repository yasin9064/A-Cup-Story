"use client";

import React, { useEffect, useRef, useState } from "react";
import { BUSINESS_INFO } from "@/lib/constants";

const Hours: React.FC = () => {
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

  const getCurrentStatus = () => {
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    const currentTime = currentHour * 60 + currentMinute;

    const openTime = 8 * 60;
    const closeTime = 22 * 60 + 30;

    return currentTime >= openTime && currentTime <= closeTime;
  };

  const isOpen = getCurrentStatus();

  return (
    <section
      ref={sectionRef}
      id="hours"
      className="section-padding bg-gradient-to-br from-[#6F4E37] to-[#8B6F47] relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#D2691E] rounded-full opacity-10 blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#CD853F] rounded-full opacity-10 blur-3xl transform translate-x-1/2 translate-y-1/2"></div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-5xl relative z-10">
        <div
          className={`text-center mb-12 ${
            isVisible ? "animate-fade-in" : "opacity-0"
          }`}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Opening Hours
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#F5DEB3] to-[#FFF8DC] mx-auto rounded-full"></div>
        </div>

        <div
          className={`${
            isVisible ? "animate-scale-in" : "opacity-0"
          } bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-2xl mx-auto`}
        >
          <div className="flex items-center justify-center mb-8">
            <div
              className={`inline-flex items-center gap-3 px-6 py-3 rounded-full ${
                isOpen
                  ? "bg-green-50 border-2 border-green-500"
                  : "bg-red-50 border-2 border-red-500"
              }`}
            >
              <span className="relative flex h-4 w-4">
                {isOpen && (
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                )}
                <span
                  className={`relative inline-flex rounded-full h-4 w-4 ${
                    isOpen ? "bg-green-500" : "bg-red-500"
                  }`}
                ></span>
              </span>
              <span
                className={`font-bold text-lg ${
                  isOpen ? "text-green-700" : "text-red-700"
                }`}
              >
                {isOpen ? "Open Now" : "Closed Now"}
              </span>
            </div>
          </div>

          <div className="space-y-4">
            {BUSINESS_INFO.hours.allDays.map((item, index) => (
              <div
                key={item.day}
                className={`flex justify-between items-center p-4 rounded-xl transition-all duration-300 hover:bg-[#FFF8DC] ${
                  isVisible ? "animate-fade-in" : "opacity-0"
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <span className="text-[#6F4E37] font-semibold text-lg">
                  {item.day}
                </span>
                <span className="text-[#2C1810] font-medium">{item.hours}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-8 border-t-2 border-[#F5DEB3] text-center">
            <p className="text-[#6F4E37] text-lg font-semibold">
              Every Day of the Week!
            </p>
            <p className="text-[#2C1810] mt-2">
              We're here to serve you seven days a week, rain or shine
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hours;
