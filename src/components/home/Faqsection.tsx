"use client";

import { useState } from "react";

const faqs = [
  {
    question: "How do you book a Perth Taxi service?",
    answer:
      "Give us your pickup location, destination, and desired pickup time.\nTell the operator if you need special assistance. The estimated fare, pickup time, and contact information should be confirmed.\nBooking confirmations can be sent via text or email. You can also book a Perth Taxi online. As with phone bookings, internet bookings require the same information.",
  },
  {
    question: "Can I request a baby seat when booking a Perth Taxi?",
    answer:
      "Yes, baby seats can be arranged upon request. Please let us know during booking so we can provide a suitable vehicle for your family’s travel needs.",
  },
  {
    question: "What vehicle options are available with Perth Taxi?",
    answer:
      "We offer a range of vehicles including 4 Seater Taxis, 6 Seater Taxis, 8 Seater Taxis, Maxi Taxis, and Wheelchair Accessible Taxis to suit all travel requirements.",
  },
  {
    question: "How much does a Perth Taxi airport transfer cost?",
    answer:
      "Pricing depends on the pickup location, destination, vehicle type, and travel time. Contact us for an accurate quote based on your journey requirements.",
  },
  {
    question:
      "What is the difference between Perth Taxi and a regular taxi service?",
    answer:
      "Perth Taxi offers pre-booked transport with professional drivers, reliable pickups, clean vehicles, and excellent customer service. Unlike standard street-hailed taxis, you can schedule your journey in advance and choose the vehicle that best suits your needs.",
  },
  {
    question: "Are Perth Taxi fares affordable?",
    answer:
      "Yes, Perth Taxi offers competitive and transparent pricing. Our fares are designed to provide excellent value while ensuring comfort, reliability, and professional service.",
  },
  {
    question:
      "What types of cars can you expect when booking a Perth Taxi Service?",
    answer:
      "You can expect modern, well-maintained vehicles including sedans, maxi cabs (7 and 12 seaters), and premium vehicles depending on your selection at the time of booking.",
  },
  {
    question:
      "How do you organize a Perth Taxi Service from Airport to the City?",
    answer:
      "Simply book in advance via our website or by calling us. Provide your flight details and our driver will track your flight and be ready to meet you upon arrival.",
  },
  {
    question: "Do Perth Taxi fares change on public holidays?",
    answer:
      "Additional charges may apply during public holidays, special events, or peak travel periods. Please contact us before your trip for the most accurate fare estimate.",
  },
  {
    question: "Why choose Perth Taxi for your travel needs?",
    answer:
      "Perth Taxi provides reliable airport transfers, local rides, corporate travel, event transfers, parcel delivery, and wheelchair-accessible transport. Our professional drivers and well-maintained vehicles ensure a safe and comfortable journey every time.",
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
