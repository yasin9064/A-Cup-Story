"use client";

import React from "react";
import { BUSINESS_INFO, NAVIGATION_ITEMS } from "@/lib/constants";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-gradient-to-br from-[#2C1810] to-[#6F4E37] text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#8B6F47] rounded-full opacity-10 blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#D2691E] rounded-full opacity-10 blur-3xl transform translate-x-1/2 translate-y-1/2"></div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            <div className="space-y-4">
              <h3 className="text-3xl font-bold text-[#F5DEB3] mb-4">
                {BUSINESS_INFO.name}
              </h3>
              <p className="text-[#FFF8DC] leading-relaxed">
                {BUSINESS_INFO.tagline}
              </p>
              <p className="text-[#F5DEB3] text-sm leading-relaxed">
                Your neighborhood café serving quality beverages and creating
                memorable moments every day.
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="text-xl font-bold text-[#F5DEB3] mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2">
                {NAVIGATION_ITEMS.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.href);
                      }}
                      className="text-[#FFF8DC] hover:text-[#F5DEB3] transition-colors duration-300 inline-block hover:translate-x-1 transform"
                    >
                      → {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-xl font-bold text-[#F5DEB3] mb-4">
                Contact Info
              </h4>
              <div className="space-y-3 text-[#FFF8DC]">
                <p className="flex items-start gap-2">
                  <span className="text-lg">📍</span>
                  <span className="text-sm leading-relaxed">
                    {BUSINESS_INFO.address.full}
                  </span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-lg">📞</span>
                  <a
                    href={`tel:${BUSINESS_INFO.contact.phone}`}
                    className="text-sm hover:text-[#F5DEB3] transition-colors duration-300"
                  >
                    {BUSINESS_INFO.contact.phone}
                  </a>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-lg">✉️</span>
                  <a
                    href={`mailto:${BUSINESS_INFO.contact.email}`}
                    className="text-sm hover:text-[#F5DEB3] transition-colors duration-300 break-all"
                  >
                    {BUSINESS_INFO.contact.email}
                  </a>
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-xl font-bold text-[#F5DEB3] mb-4">
                Opening Hours
              </h4>
              <div className="text-[#FFF8DC] space-y-2">
                <p className="font-semibold">Monday - Sunday</p>
                <p className="text-lg text-[#F5DEB3]">
                  {BUSINESS_INFO.hours.openTime} – {BUSINESS_INFO.hours.closeTime}
                </p>
                <div className="inline-flex items-center gap-2 bg-green-500 bg-opacity-20 px-4 py-2 rounded-full mt-4">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400"></span>
                  </span>
                  <span className="text-sm font-semibold text-green-300">
                    Open Daily
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#8B6F47] py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[#F5DEB3] text-sm text-center md:text-left">
              © {currentYear} {BUSINESS_INFO.name}. All rights reserved.
            </p>

            <div className="flex gap-4">
              <a
                href={BUSINESS_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[#FFF8DC] bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-all duration-300 hover:scale-110 transform"
                aria-label="Facebook"
              >
                <span className="text-lg">📘</span>
              </a>
              <a
                href={BUSINESS_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[#FFF8DC] bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-all duration-300 hover:scale-110 transform"
                aria-label="Instagram"
              >
                <span className="text-lg">📷</span>
              </a>
              <a
                href={BUSINESS_INFO.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[#FFF8DC] bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-all duration-300 hover:scale-110 transform"
                aria-label="Twitter"
              >
                <span className="text-lg">🐦</span>
              </a>
            </div>

            <p className="text-[#F5DEB3] text-sm text-center md:text-right">
              Made with ❤️ and ☕
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
