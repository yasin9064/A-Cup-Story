"use client";

import React, { useEffect, useRef, useState } from "react";
import { BUSINESS_INFO } from "@/lib/constants";

const Contact: React.FC = () => {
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
      id="contact"
      className="section-padding bg-[#FDFAF5] relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#F5DEB3] rounded-full opacity-20 blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#CD853F] rounded-full opacity-20 blur-3xl transform translate-x-1/2 translate-y-1/2"></div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl relative z-10">
        <div
          className={`text-center mb-12 ${
            isVisible ? "animate-fade-in" : "opacity-0"
          }`}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#6F4E37] mb-4">
            Get In Touch
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#6F4E37] to-[#D2691E] mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-[#2C1810] max-w-2xl mx-auto">
            Have questions or want to learn more? We'd love to hear from you!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div
            className={`${
              isVisible ? "animate-slide-in-left" : "opacity-0"
            } space-y-6`}
          >
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300 transform hover:scale-105 transition-transform">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-[#6F4E37] to-[#8B6F47] rounded-full flex items-center justify-center text-white text-2xl">
                  📍
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#6F4E37] mb-2">
                    Visit Us
                  </h3>
                  <p className="text-[#2C1810] leading-relaxed">
                    {BUSINESS_INFO.address.full}
                  </p>
                  <p className="text-[#8B6F47] mt-2 font-mono text-sm">
                    {BUSINESS_INFO.locationCode}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300 transform hover:scale-105 transition-transform">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-[#D2691E] to-[#CD853F] rounded-full flex items-center justify-center text-white text-2xl">
                  📞
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#6F4E37] mb-2">
                    Call Us
                  </h3>
                  <a
                    href={`tel:${BUSINESS_INFO.contact.phone}`}
                    className="text-[#2C1810] hover:text-[#D2691E] transition-colors duration-300 text-lg"
                  >
                    {BUSINESS_INFO.contact.phone}
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300 transform hover:scale-105 transition-transform">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-[#8B6F47] to-[#6F4E37] rounded-full flex items-center justify-center text-white text-2xl">
                  ✉️
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#6F4E37] mb-2">
                    Email Us
                  </h3>
                  <a
                    href={`mailto:${BUSINESS_INFO.contact.email}`}
                    className="text-[#2C1810] hover:text-[#D2691E] transition-colors duration-300 break-all"
                  >
                    {BUSINESS_INFO.contact.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300 transform hover:scale-105 transition-transform">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-[#CD853F] to-[#D2691E] rounded-full flex items-center justify-center text-white text-2xl">
                  🕒
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#6F4E37] mb-2">
                    Opening Hours
                  </h3>
                  <p className="text-[#2C1810] font-medium">
                    Monday - Sunday
                  </p>
                  <p className="text-[#8B6F47] text-lg font-semibold">
                    {BUSINESS_INFO.hours.openTime} –{" "}
                    {BUSINESS_INFO.hours.closeTime}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div
            className={`${
              isVisible ? "animate-slide-in-right" : "opacity-0"
            } bg-white rounded-2xl shadow-lg p-8 md:p-10`}
          >
            <h3 className="text-2xl font-bold text-[#6F4E37] mb-6">
              Connect With Us
            </h3>

            <div className="flex gap-4 mb-8">
              <a
                href={BUSINESS_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-[#1877F2] text-white p-4 rounded-xl text-center font-semibold hover:opacity-90 transition-opacity duration-300 hover:scale-105 transform"
              >
                Facebook
              </a>
              <a
                href={BUSINESS_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-gradient-to-br from-[#405DE6] via-[#E1306C] to-[#FD1D1D] text-white p-4 rounded-xl text-center font-semibold hover:opacity-90 transition-opacity duration-300 hover:scale-105 transform"
              >
                Instagram
              </a>
            </div>

            <div className="bg-gradient-to-br from-[#F5DEB3] to-[#FFF8DC] rounded-xl p-8 text-center">
              <div className="text-6xl mb-4">☕</div>
              <h4 className="text-2xl font-bold text-[#6F4E37] mb-3">
                Come Visit Us!
              </h4>
              <p className="text-[#2C1810] mb-6">
                Experience the perfect blend of great coffee, delicious treats,
                and warm hospitality. We can't wait to serve you!
              </p>
              <a
                href="#location"
                className="inline-block bg-[#6F4E37] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#8B6F47] transition-all duration-300 hover:shadow-lg hover:scale-105"
              >
                View Location
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
