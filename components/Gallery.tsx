"use client";

import React, { useEffect, useRef, useState } from "react";
import { GALLERY_ITEMS } from "@/lib/constants";

const Gallery: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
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

  const categories = ["All", "Coffee", "Beverages", "Desserts", "Ambiance"];

  const filteredItems =
    filter === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const getGradientColor = (category: string) => {
    const gradients: Record<string, string> = {
      Coffee: "from-amber-900 to-amber-700",
      Beverages: "from-blue-400 to-cyan-400",
      Desserts: "from-pink-400 to-rose-400",
      Ambiance: "from-orange-400 to-amber-400",
    };
    return gradients[category] || "from-brown-500 to-amber-600";
  };

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="section-padding bg-[#FDFAF5] relative overflow-hidden"
    >
      <div className="absolute top-1/4 right-0 w-72 h-72 bg-[#F5DEB3] rounded-full opacity-20 blur-3xl"></div>
      <div className="absolute bottom-1/4 left-0 w-72 h-72 bg-[#CD853F] rounded-full opacity-20 blur-3xl"></div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl relative z-10">
        <div
          className={`text-center mb-12 ${
            isVisible ? "animate-fade-in" : "opacity-0"
          }`}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#6F4E37] mb-4">
            Gallery
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#6F4E37] to-[#D2691E] mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-[#2C1810] max-w-2xl mx-auto">
            Discover our delightful offerings and cozy atmosphere
          </p>
        </div>

        <div
          className={`${
            isVisible ? "animate-fade-in animate-delay-200" : "opacity-0"
          } flex flex-wrap justify-center gap-3 mb-12`}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                filter === category
                  ? "bg-[#6F4E37] text-white shadow-lg scale-105"
                  : "bg-white text-[#6F4E37] hover:bg-[#F5DEB3] border-2 border-[#F5DEB3]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className={`${
                isVisible ? "animate-scale-in" : "opacity-0"
              } group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 aspect-square`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${getGradientColor(
                  item.category
                )} flex items-center justify-center`}
              >
                <div className="text-center text-white p-6">
                  <div className="text-6xl mb-4">
                    {item.category === "Coffee" && "☕"}
                    {item.category === "Beverages" && "🥤"}
                    {item.category === "Desserts" && "🍰"}
                    {item.category === "Ambiance" && "🏠"}
                  </div>
                  <p className="text-lg font-semibold">{item.alt}</p>
                </div>
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-70 transition-opacity duration-500"></div>

              <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <span className="inline-block bg-white text-[#6F4E37] px-4 py-2 rounded-full text-sm font-semibold">
                  {item.category}
                </span>
              </div>

              <div className="absolute inset-0 border-4 border-transparent group-hover:border-white transition-all duration-500 rounded-2xl"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
