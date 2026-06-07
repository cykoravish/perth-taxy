"use client";

import { useState } from "react";

const faqs = [
  {
    question: "How do you book a perth Taxi service in Sydney?",
    answer:
      "Give us your pickup location, destination, and desired pickup time.\nTell the operator if you need special assistance. The estimated fare, pickup time, and contact information should be confirmed.\nBooking confirmations can be sent via text or email. You can also book a Perth Taxi online. As with phone bookings, internet bookings require the same information.",
  },
  {
    question: "Can you order a car seat for your child from perth Taxi service?",
    answer:
      "Yes, perth Taxi Service Sydney offers baby seat options for families travelling with young children. Please mention this requirement when making your booking so we can arrange the appropriate vehicle.",
  },
  {
    question: "What perth Cab Service vehicles are available?",
    answer:
      "We offer a range of vehicles including 4 Seater Sedans, Maxi 7 Seaters, Maxi 12 Seaters, and Premium Taxis to suit all group sizes and travel needs.",
  },
  {
    question: "How much is the perth taxi service from the Gold Coast to the airport?",
    answer:
      "Pricing varies based on distance, vehicle type, and time of travel. Please contact us directly on 1300 216 823 for an accurate quote for your specific journey.",
  },
  {
    question: "What is the difference between a perth Taxi and ordering a normal taxi?",
    answer:
      "Perth Taxi Service offers a premium, pre-booked experience with professional drivers, fixed pricing, and a fleet of well-maintained vehicles — unlike standard taxis which are hailed on demand and may vary in quality.",
  },
  {
    question: "How much more expensive is to Book Perth Taxi Service?",
    answer:
      "Our rates are competitive and transparent. While premium services may cost slightly more than a standard taxi, the added comfort, reliability, and peace of mind make it excellent value.",
  },
  {
    question: "What types of cars can you expect when booking a Perth Taxi Service in Australia?",
    answer:
      "You can expect modern, well-maintained vehicles including sedans, maxi cabs (7 and 12 seaters), and premium vehicles depending on your selection at the time of booking.",
  },
  {
    question: "How do you organize a Perth Taxi Service from Airport to the City?",
    answer:
      "Simply book in advance via our website or by calling us. Provide your flight details and our driver will track your flight and be ready to meet you upon arrival.",
  },
  {
    question: "What are the Surge and Public Holiday rates for Perth Taxi Service?",
    answer:
      "Public holiday rates may apply on certain dates. Please contact us directly to confirm pricing for public holiday travel so there are no surprises.",
  },
  {
    question: "Can you recommend a good way to travel around Australia?",
    answer:
      "For Sydney and surrounding suburbs, Perth Taxi Service Sydney is your best bet for reliable, comfortable, and professional taxi service. We cover airports, CBD, and suburban areas.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="bg-[#6b6b6b] py-14 px-4 md:px-8 lg:px-16">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-center text-white text-xl md:text-2xl font-semibold mb-10">
          Frequently Asked Questions
        </h2>

        <div className="flex flex-col gap-1">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={i} className="overflow-hidden">
                {/* Question */}
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  className={`w-full flex items-center justify-between px-5 py-4 text-sm text-left transition-colors duration-200 ${
                    isOpen
                      ? "bg-[#4a4a4a] text-white"
                      : "bg-[#5a5a5a] text-gray-200 hover:bg-[#505050]"
                  }`}
                >
                  <span className="pr-4">{faq.question}</span>
                  <span className="flex-shrink-0 text-white text-lg font-light">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {/* Answer */}
                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="bg-white px-5 py-4 text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}