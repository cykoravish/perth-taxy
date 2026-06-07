"use client";

import { useState } from "react";
import Footer from "@/components/home/Footer";

export default function ContactPage() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handle = (e:any) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <>
      {/* Page Hero */}
      <div className="bg-[#69727d] py-10 text-center">
        <h1 className="text-2xl md:text-3xl font-semibold text-white">
          Contact Us
        </h1>
      </div>

      {/* Black contact bar */}
      <div className="bg-black py-8 px-4 flex flex-col items-center gap-4">
        <a
          href="tel:0412412961"
          className="flex items-center gap-3 text-white text-sm md:text-base"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.39 21 3 13.61 3 4.5a1 1 0 011-1H7.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.24 1.01l-2.21 2.2z" />
          </svg>
          Need A Perth Taxi? Then Call Us Now : 0412 412 961
        </a>
        <a
          href="sms:0412412961"
          className="flex items-center gap-3 text-white text-sm md:text-base"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z" />
          </svg>
          SMS us on : 0412412961
        </a>
      </div>

      {/* Booking form section */}
      <section className="py-0">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row shadow-sm">
          {/* Left image */}
          <div
            className="w-full md:w-[340px] flex-shrink-0 relative overflow-hidden"
            style={{ minHeight: "420px" }}
          >
            <img
              src="https://silvertaxiservicesydney.com/wp-content/uploads/2022/10/silver-taxi-service-sydney-about.jpg"
              alt="Silver Taxi Sydney"
              className="w-full h-full object-cover object-top absolute inset-0"
              onError={(e) => {
                e.currentTarget.src =
                  "https://placehold.co/340x420/dddddd/888888?text=Contact+Image";
              }}
            />
            {/* Curved dark overlay on right side */}
            <div
              className="absolute inset-y-0 right-0 w-24 bg-[#3d3d3d]"
              style={{ borderRadius: "50% 0 0 50% / 50% 0 0 50%" }}
            />
          </div>

          {/* Right form */}
          <div className="flex-1 bg-[#3d3d3d] px-8 py-10">
            <h2 className="text-xl md:text-2xl font-bold text-white mb-1 text-center">
              Book a Perth Taxi
            </h2>
            <p className="text-gray-400 text-xs text-center mb-6">
              Airport Transfers. Suburb Transfers. Baby Seat/Wheelchair
            </p>

            <div className="flex flex-col gap-3">
              <input
                name="firstName"
                value={form.firstName}
                onChange={handle}
                placeholder="First Name"
                className="w-full bg-transparent border border-gray-500 text-white placeholder-gray-400 text-sm px-4 py-2.5 focus:outline-none focus:border-gray-300"
              />
              <input
                name="lastName"
                value={form.lastName}
                onChange={handle}
                placeholder="Last Name"
                className="w-full bg-transparent border border-gray-500 text-white placeholder-gray-400 text-sm px-4 py-2.5 focus:outline-none focus:border-gray-300"
              />
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handle}
                placeholder="Email Address"
                className="w-full bg-transparent border border-gray-500 text-white placeholder-gray-400 text-sm px-4 py-2.5 focus:outline-none focus:border-gray-300"
              />
              {/* Phone with flag */}
              <div className="flex border border-gray-500 focus-within:border-gray-300">
                <div className="flex items-center gap-1 px-3 border-r border-gray-500 bg-transparent">
                  <span className="text-base">🇮🇳</span>
                  <svg
                    className="w-3 h-3 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
                <input
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handle}
                  placeholder="Phone Number"
                  className="flex-1 bg-transparent text-white placeholder-gray-400 text-sm px-3 py-2.5 focus:outline-none"
                />
              </div>
              <textarea
                name="message"
                value={form.message}
                onChange={handle}
                placeholder="Message"
                rows={4}
                className="w-full bg-transparent border border-gray-500 text-white placeholder-gray-400 text-sm px-4 py-2.5 focus:outline-none focus:border-gray-300 resize-none"
              />
              <div>
                <button
                  type="button"
                  className="border border-gray-400 text-white text-sm px-6 py-2 hover:bg-white hover:text-gray-800 transition-colors duration-200"
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location / Hours / Phone */}
      <section className="py-14 px-4 md:px-8 bg-white">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          {/* Location */}
          <div className="flex flex-col items-center gap-3">
            <svg
              className="w-10 h-10 text-green-400"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
              />
            </svg>
            <h3 className="text-base font-semibold text-gray-900">Location</h3>
            <p className="text-sm text-gray-600">Perth, Western Australia.</p>
          </div>

          {/* Working Hours */}
          <div className="flex flex-col items-center gap-3">
            <svg
              className="w-10 h-10 text-green-400"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              viewBox="0 0 24 24"
            >
              <circle cx="12" cy="12" r="9" />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 7v5l3 3"
              />
            </svg>
            <h3 className="text-base font-semibold text-gray-900">
              Working Hours
            </h3>
            <p className="text-sm text-gray-600">24/7 – 365 Days</p>
            <p className="text-sm text-gray-600 -mt-2">Monday – Sunday</p>
          </div>

          {/* Phone Number */}
          <div className="flex flex-col items-center gap-3">
            <svg
              className="w-10 h-10 text-green-400"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.39 21 3 13.61 3 4.5a1 1 0 011-1H7.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.24 1.01l-2.21 2.2z"
              />
            </svg>
            <h3 className="text-base font-semibold text-gray-900">
              Phone Number
            </h3>
            <a
              href="tel:0412412961"
              className="text-sm text-orange-500 hover:underline"
            >
              0412-412-961
            </a>
            <a
              href="tel:0412412961"
              className="text-sm text-orange-500 hover:underline -mt-2"
            >
              0412412961
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
