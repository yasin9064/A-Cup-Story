"use client";

import React from "react";
import { BUSINESS_INFO } from "@/lib/constants";
import Button from "./Button";

const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#6F4E37] via-[#8B6F47] to-[#D2691E] opacity-90"></div>

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#F5DEB3] rounded-full opacity-10 blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#CD853F] rounded-full opacity-10 blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#FFF8DC] rounded-full opacity-5 blur-3xl"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl text-center">
        <div className="space-y-6 md:space-y-8">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white animate-fade-in">
            {BUSINESS_INFO.name}
          </h1>

          <p className="text-xl md:text-2xl lg:text-3xl text-[#FFF8DC] font-light animate-fade-in animate-delay-200">
            {BUSINESS_INFO.tagline}
          </p>

          <p className="text-base md:text-lg text-[#F5DEB3] max-w-2xl mx-auto animate-fade-in animate-delay-300">
            Experience the perfect blend of artisanal coffee, cozy ambiance, and
            warm hospitality in the heart of Kishanganj
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6 animate-fade-in animate-delay-400">
            <Button href="#location" variant="primary" size="lg">
              Visit Us
            </Button>
            <Button href="#contact" variant="secondary" size="lg">
              Contact Us
            </Button>
            <Button href="#gallery" variant="outline" size="lg">
              View Gallery
            </Button>
          </div>

          <div className="pt-8 animate-fade-in animate-delay-500">
            <div className="inline-flex items-center gap-2 bg-white bg-opacity-20 backdrop-blur-sm px-6 py-3 rounded-full">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              <span className="text-white font-semibold">Open Now</span>
              <span className="text-[#F5DEB3]">|</span>
              <span className="text-[#F5DEB3]">8:00 AM – 10:30 PM</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <a
          href="#about"
          className="text-white hover:text-[#F5DEB3] transition-colors duration-300"
        >
          <svg
            className="w-8 h-8"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </a>
      </div>
    </section>
  );
};

export default Hero;
