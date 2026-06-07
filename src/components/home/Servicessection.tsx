"use client";

import { useState } from "react";

const services = [
  {
    label: "Airport\nTransportation",
    title: "Airport Transportation",
    image: "https://silvertaxiservicesydney.com/wp-content/uploads/2023/05/airport-transfer-silver-taxi-service-sydney.jpg",
    description:
      "Airport transportation can be a hassle, but with Perth Taxi Service, it becomes a luxurious experience. We are of the opinion that the desire to travel can strike at any moment and for any reason, which is why we offer our Airport Transfer Service throughout Sydney around the clock, twenty-four hours a day, seven days a week. Say goodbye to the stress and frustration of airport transportation and book your Perth Taxi Service today.",
  },
  {
    label: "Local\nExpertise",
    title: "Local Expertise",
    image: "https://silvertaxiservicesydney.com/wp-content/uploads/2023/05/local-expertise-silver-taxi-service-sydney.jpg",
    description:
      "We know how tedious it is to sit for long journeys, hence we have got you our friendly drivers who are no stranger to any of the local streets of Sydney. They know when to choose which route to quickly drop you at your destination without keeping you much awaited. Our Drivers (Local Expertise) are what set us apart from other competitors in this field.",
  },
  {
    label: "General\nTransfers",
    title: "General Transfers",
    image: "https://silvertaxiservicesydney.com/wp-content/uploads/2023/05/general-transfers-silver-taxi-service-sydney.jpg",
    description:
      "Perth Taxi Service can be booked for any kind of transfer be it heading out to market, or a city tour we are all there to serve you in an exceptional manner. You can hire us to travel anywhere around Sydney anytime you wish. Just give us a call or drop an email with all your trip details.",
  },
  {
    label: "Regular\nPickups",
    title: "Regular Pickups",
    image: "https://silvertaxiservicesydney.com/wp-content/uploads/2023/05/regular-pickups-silver-taxi-service-sydney.jpg",
    description:
      "If you are worried about your regular transportation needs, you can rely on the Perth Service Taxi regular pick-up service. Request us to be picked up at home or business and transported safely and on schedule with our Regular Pickup Service. This is especially useful for people who commute everyday to work or school.",
  },
  {
    label: "Home\nPickups",
    title: "Home Pickups",
    image: "https://silvertaxiservicesydney.com/wp-content/uploads/2023/05/home-pickups-silver-taxi-service-sydney.jpg",
    description:
      "Perth Taxi's home pickup service is convenient and easy. This service ensures safe and comfortable travel to customers' destinations. The company's qualified drivers make Home pickups easy. Customers arrive on time and without hassle since the drivers are prompt, courteous, and familiar with local routes.",
  },
  {
    label: "Baggage\nTransport",
    title: "Baggage Transport",
    image: "https://silvertaxiservicesydney.com/wp-content/uploads/2023/05/baggage-transport-silver-taxi-service-sydney.jpg",
    description:
      "Perth Service Taxis is a leading luggage transporter to and from airports, train stations, and other locations. The company's cab drivers can handle all kinds of luggage. Drivers use modern equipment to load and unload bags. They deliver every bag on time since they know how crucial it is.",
  },
  {
    label: "Rapid City\nTransfer",
    title: "Rapid City Transfer",
    image: "https://silvertaxiservicesydney.com/wp-content/uploads/2023/05/rapid-city-transfer-silver-taxi-service-sydney.jpg",
    description:
      "Perth Taxi provides fast and convenient city transfers for those that need to get about quickly. The organization realizes that time is of the essence, especially for business travelers and those with busy schedules, and attempts to provide a speedy and efficient transportation service.",
  },
];

export default function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = services[activeIndex];

  return (
    <section className="bg-white py-14 px-4 md:px-8 lg:px-16">
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <h2 className="text-center text-xl md:text-2xl font-bold text-gray-900 mb-6">
           We Provide Perth Taxi Services
        </h2>

        {/* Tabs */}
        <div className="border border-gray-300">
          {/* Tab labels */}
          <div className="flex flex-wrap border-b border-gray-300">
            {services.map((s, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`text-xs text-center px-4 py-3 whitespace-pre-line leading-tight border-r border-gray-300 transition-colors duration-150 ${
                  i === activeIndex
                    ? "bg-white font-semibold text-gray-900 border-b-2 border-b-white -mb-px"
                    : "bg-[#f4f4f4] text-gray-700 hover:bg-gray-200"
                }`}
                style={{ minWidth: "80px" }}
              >
                {s.label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="p-5 flex flex-col md:flex-row gap-6 bg-white">
            {/* Image */}
            <div className="w-full md:w-[280px] flex-shrink-0">
              <img
                src={active.image}
                alt={active.title}
                className="w-full h-[230px] object-cover"
                onError={(e) => {
                  e.currentTarget.src =
                    "https://placehold.co/280x230/cccccc/666666?text=" +
                    encodeURIComponent(active.title);
                }}
              />
            </div>

            {/* Text */}
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-900 mb-3">{active.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-5">{active.description}</p>
              <div className="flex gap-3">
                <a
                  href="tel:0412412961"
                  className="bg-[#69727d] hover:bg-[#555e68] text-white text-sm px-5 py-2 transition-colors duration-200"
                >
                  Call Us Now
                </a>
                <a
                  href="#booknow"
                  className="bg-[#69727d] hover:bg-[#555e68] text-white text-sm px-5 py-2 transition-colors duration-200"
                >
                  Book Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}