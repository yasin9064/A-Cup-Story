"use client";

import React, { useEffect, useRef, useState } from "react";
import { BUSINESS_INFO } from "@/lib/constants";

const Location: React.FC = () => {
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

  const mapUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3594.8!2d${BUSINESS_INFO.coordinates.lng}!3d${BUSINESS_INFO.coordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDA1JzU4LjYiTiA4N8KwNTYnMzQuMSJF!5e0!3m2!1sen!2sin!4v1234567890!5m2!1sen!2sin`;

  const googleMapsLink = `https://www.google.com/maps/search/?api=1&query=${BUSINESS_INFO.coordinates.lat},${BUSINESS_INFO.coordinates.lng}`;

  return (
    <section
      ref={sectionRef}
      id="location"
      className="section-padding bg-gradient-to-br from-[#8B6F47] to-[#6F4E37] relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#D2691E] rounded-full opacity-10 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#CD853F] rounded-full opacity-10 blur-3xl"></div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl relative z-10">
        <div
          className={`text-center mb-12 ${
            isVisible ? "animate-fade-in" : "opacity-0"
          }`}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Find Us
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#F5DEB3] to-[#FFF8DC] mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-[#F5DEB3] max-w-2xl mx-auto">
            Visit us and experience the warmth of A Cup Story
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div
            className={`${
              isVisible ? "animate-slide-in-left" : "opacity-0"
            } bg-white rounded-3xl shadow-2xl p-8 md:p-10 space-y-6`}
          >
            <div>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-[#6F4E37] rounded-full flex items-center justify-center text-white text-xl">
                  📍
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[#6F4E37] mb-2">
                    Our Address
                  </h3>
                  <p className="text-[#2C1810] leading-relaxed">
                    {BUSINESS_INFO.address.full}
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t-2 border-[#F5DEB3] pt-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-[#D2691E] rounded-full flex items-center justify-center text-white text-xl">
                  🗺️
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[#6F4E37] mb-2">
                    Location Code
                  </h3>
                  <p className="text-[#2C1810] font-mono text-lg">
                    {BUSINESS_INFO.locationCode}
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t-2 border-[#F5DEB3] pt-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-[#8B6F47] rounded-full flex items-center justify-center text-white text-xl">
                  🕒
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[#6F4E37] mb-2">
                    Opening Hours
                  </h3>
                  <p className="text-[#2C1810] font-medium">
                    {BUSINESS_INFO.hours.weekdays}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <a
                href={googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-[#6F4E37] text-white text-center py-4 rounded-full font-semibold hover:bg-[#8B6F47] transition-all duration-300 hover:shadow-lg hover:scale-105"
              >
                Get Directions →
              </a>
            </div>
          </div>

          <div
            className={`${
              isVisible ? "animate-slide-in-right" : "opacity-0"
            } bg-white rounded-3xl shadow-2xl overflow-hidden h-full min-h-[500px]`}
          >
            <iframe
              src={mapUrl}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "500px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="A Cup Story Location"
              className="w-full h-full"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
