"use client";

import { useState } from "react";

const fleetCategories = [
  {
    label: "4 Seater Sedan",
    cars: [
      {
        name: "4 Seater Sedan Tour",
        image: "/images/fleet/sedan-1.webp",
      },
      {
        name: "4 Seater Transfer Sydney",
        image: "/images/fleet/sedan-2.webp",
      },
      {
        name: "4 Seater Car Sydney",
        image: "/images/fleet/sedan-3.webp",
      },
    ],
  },
  {
    label: "Maxi 7 Seater",
    cars: [
      {
        name: "Maxi 7 Seater Tour",
        image: "/images/fleet/maxi7-1.webp",
      },
      {
        name: "Maxi 7 Seater Transfer",
        image: "/images/fleet/maxi7-2.webp",
      },
      {
        name: "Maxi 7 Seater Sydney",
        image: "/images/fleet/maxi7-3.webp",
      },
    ],
  },
  {
    label: "Maxi 12 Seater",
    cars: [
      {
        name: "Maxi 12 Seater Tour",
        image: "/images/fleet/maxi12-1.webp",
      },
      {
        name: "Maxi 12 Seater Transfer",
        image: "/images/fleet/maxi12-2.webp",
      },
      {
        name: "Maxi 12 Seater Sydney",
        image: "/images/fleet/maxi12-3.webp",
      },
    ],
  },
  {
    label: "Premium Taxis",
    cars: [
      {
        name: "Premium Sedan Tour",
        image: "/images/fleet/premium-1.webp",
      },
      {
        name: "Premium Transfer Sydney",
        image: "/images/fleet/premium-2.webp",
      },
      {
        name: "Premium Car Sydney",
        image: "/images/fleet/premium-3.webp",
      },
    ],
  },
];

const CarIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.85 7h10.29l1.08 3.11H5.77L6.85 7zM19 17H5v-5h14v5z" />
    <circle cx="7.5" cy="14.5" r="1.5" />
    <circle cx="16.5" cy="14.5" r="1.5" />
  </svg>
);

export default function FleetSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = fleetCategories[activeIndex];

  return (
    <section className="bg-[#cce0ea] py-12 px-4 md:px-8 lg:px-16">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-center text-xl md:text-2xl font-bold text-gray-900 mb-6">
          Silver Taxi Maxi Sydney To Suburbs Book 1 - 12 Cabs
        </h2>

        <div className="bg-white flex flex-col md:flex-row shadow-sm">
          {/* Sidebar */}
          <div className="md:w-[230px] flex-shrink-0 border-r border-gray-200">
            {fleetCategories.map((cat, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`w-full flex items-center gap-3 px-5 py-4 text-sm font-medium text-left transition-colors duration-200 border-b border-gray-100 ${
                  i === activeIndex
                    ? "bg-[#3d3d3d] text-white"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                <CarIcon />
                {cat.label}
                {i === activeIndex && (
                  <span className="ml-auto">
                    <svg
                      className="w-3 h-3"
                      fill="currentColor"
                      viewBox="0 0 10 10"
                    >
                      <polygon points="0,0 10,5 0,10" />
                    </svg>
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Cars Grid */}
          <div className="flex-1 p-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {active.cars.map((car, i) => (
              <div
                key={i}
                className="flex flex-col items-center text-center gap-3 animate-fadeIn"
              >
                <img
                  src={car.image}
                  alt={car.name}
                  className="w-full max-w-[200px] object-contain h-[120px]"
                  onError={(e) => {
                    e.currentTarget.src = `https://placehold.co/200x120/eeeeee/999999?text=${encodeURIComponent(car.name)}`;
                  }}
                />
                <p className="text-sm font-medium text-gray-800">{car.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease forwards;
        }
      `}</style>
    </section>
  );
}
