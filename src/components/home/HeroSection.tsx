"use client";

import { useState } from "react";

export default function HeroSection() {
  const [serviceType, setServiceType] = useState("");
  const [passengers, setPassengers] = useState("");
  const [taxiType, setTaxiType] = useState("");
  const [tripType, setTripType] = useState("One Way");
  const [isBusiness, setIsBusiness] = useState(false);

  return (
    <section
      className="relative min-h-[600px] flex items-center bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/herobg.webp')" }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/55" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-12 flex flex-col lg:flex-row items-center justify-between gap-10">
        {/* Left: Hero Text */}
        <div className="text-white max-w-md">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-snug">
            Perth Premium Taxi Cabs
          </h1>
          <p className="text-sm md:text-base text-gray-200 mb-6 leading-relaxed">
            Perth Taxi Service is Just a Call Away. Book Taxi To Have A Hassle
            Free Perth Ride.
          </p>
          <a
            href="tel:0412412961"
            className="inline-block border border-white text-white text-sm px-6 py-2.5 hover:bg-white hover:text-gray-800 transition-colors duration-200"
          >
            Call Now : 0412412961
          </a>
        </div>

        {/* Right: Booking Form */}
        <div className="bg-[#e8e8e8] rounded shadow-lg w-full max-w-sm p-5 text-sm">
          {/* Form Header */}
          <div className="flex items-center gap-2 mb-4">
            <span className="text-lg">📞</span>
            <h2 className="text-base font-semibold text-gray-800">
              Instant Booking 0412412961
            </h2>
          </div>

          <form
            action="https://formsubmit.co/Perthtaxi.co@perthtaxi.co"
            method="POST"
            className="flex flex-col gap-2.5"
          >
            <input
              type="hidden"
              name="_subject"
              value="New Taxi Booking Enquiry"
            />
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_next" value="https://perthtaxi.co" />
            {/* Service Type */}
            <select
              name="serviceType"
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value)}
              className="w-full border border-gray-300 bg-white px-3 py-2 text-gray-600 rounded-sm focus:outline-none"
            >
              <option value="">Select Service Type</option>
              <option>General Transfers</option>
              <option>Airport Transport</option>
              <option>Cruise Transport</option>
              <option>Event Transport</option>
              <option>Wedding Transport</option>
              <option>School Transport</option>
            </select>

            {/* Pickup */}
            <input
              type="text"
              placeholder="Pick Up Address"
              name="pickupAddress"
              className="w-full border border-gray-300 bg-white px-3 py-2 text-gray-600 rounded-sm focus:outline-none"
            />

            {/* Drop */}
            <input
              type="text"
              name="dropAddress"
              placeholder="Drop Address"
              className="w-full border border-gray-300 bg-white px-3 py-2 text-gray-600 rounded-sm focus:outline-none"
            />

            {/* Date & Time */}
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Pickup Date"
                name="pickupDate"
                onFocus={(e) => (e.target.type = "date")}
                onBlur={(e) => (e.target.type = "text")}
                className="w-1/2 border border-gray-300 bg-white px-3 py-2 text-gray-600 rounded-sm focus:outline-none"
              />
              <input
                type="text"
                placeholder="Pickup Time"
                name="pickupTime"
                onFocus={(e) => (e.target.type = "time")}
                onBlur={(e) => (e.target.type = "text")}
                className="w-1/2 border border-gray-300 bg-white px-3 py-2 text-gray-600 rounded-sm focus:outline-none"
              />
            </div>

            {/* First & Last Name */}
            <div className="flex gap-2">
              <input
                type="text"
                name="firstName"
                placeholder="Enter First Name"
                required
                className="w-1/2 border border-gray-300 bg-white px-3 py-2 text-gray-600 rounded-sm focus:outline-none"
              />
              <input
                type="text"
                name="lastName"
                placeholder="Enter Last Name"
                required
                className="w-1/2 border border-gray-300 bg-white px-3 py-2 text-gray-600 rounded-sm focus:outline-none"
              />
            </div>

            {/* Email & Phone */}
            <div className="flex gap-2">
              <input
                type="email"
                name="email"
                placeholder="Enter Your Email"
                className="w-1/2 border border-gray-300 bg-white px-3 py-2 text-gray-600 rounded-sm focus:outline-none"
              />
              <input
                type="tel"
                name="phone"
                placeholder="Enter Mobile Number"
                required
                className="w-1/2 border border-gray-300 bg-white px-3 py-2 text-gray-600 rounded-sm focus:outline-none"
              />
            </div>

            {/* Business Checkbox */}
            <label className="flex items-center gap-2 text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                name="business"
                checked={isBusiness}
                onChange={(e) => setIsBusiness(e.target.checked)}
                className="w-4 h-4"
              />
              Business
            </label>

            {/* Passengers */}
            <select
              value={passengers}
              name="passengers"
              onChange={(e) => setPassengers(e.target.value)}
              className="w-full border border-gray-300 bg-white px-3 py-2 text-gray-600 rounded-sm focus:outline-none"
            >
              <option value="">Select No Of Passengers</option>
              {Array.from({ length: 20 }, (_, i) => (
                <option key={i + 1}>{String(i + 1).padStart(2, "0")}</option>
              ))}
            </select>

            {/* Taxi Type & Trip Type */}
            <div className="flex gap-2">
              <select
                name="taxiType"
                value={taxiType}
                onChange={(e) => setTaxiType(e.target.value)}
                className="w-1/2 border border-gray-300 bg-white px-3 py-2 text-gray-600 rounded-sm focus:outline-none"
              >
                <option value="">Select Taxi Type</option>
                <option>Sedan</option>
                <option>Baby Seat Maxi</option>
                <option>Maxi 7 Seats</option>
                <option>Maxi 11 Seats</option>
                <option>Wheelchair Taxi</option>
              </select>
              <select
                name="tripType"
                value={tripType}
                onChange={(e) => setTripType(e.target.value)}
                className="w-1/2 border border-gray-300 bg-white px-3 py-2 text-gray-600 rounded-sm focus:outline-none"
              >
                <option>One Way</option>
                <option>Return Trip</option>
              </select>
            </div>

            {/* Instructions */}
            <div>
              <label className="block text-gray-700 mb-1">Instructions</label>
              <input
                name="instructions"
                type="text"
                placeholder="Ex: Room No, Additional Contact Number"
                className="w-full border border-gray-300 bg-white px-3 py-2 text-gray-600 rounded-sm focus:outline-none"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="mt-1 bg-[#69727d] hover:bg-[#555e68] text-white font-semibold px-6 py-2.5 rounded-sm transition-colors duration-200 self-start"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
