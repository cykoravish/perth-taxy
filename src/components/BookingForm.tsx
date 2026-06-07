"use client";

import { useState } from "react";

export default function BookingForm() {
  const [form, setForm] = useState({
    serviceType: "", firstName: "", lastName: "", phone: "", email: "",
    business: false, pickup: "", destination: "", pickupDate: "", pickupTime: "",
    passengers: "", bags: "", vehicle: "", tripType: "", instructions: "",
  });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handle = (e:any) => {
    const { name, value, type, checked } = e.target;
    setForm((p) => ({ ...p, [name]: type === "checkbox" ? checked : value }));
  };

  const inputCls = "w-full bg-transparent border border-gray-500 text-white placeholder-gray-400 text-xs px-3 py-2 focus:outline-none focus:border-gray-300";
  const selectCls = "w-full bg-[#3d3d3d] border border-gray-500 text-gray-300 text-xs px-3 py-2 focus:outline-none";

  return (
    <div className="bg-[#3d3d3d] p-5 w-full max-w-xs flex flex-col gap-2.5 shadow-lg">
      <h2 className="text-white text-center text-base font-semibold mb-1">Book Now</h2>

      <select name="serviceType" value={form.serviceType} onChange={handle} className={selectCls}>
        <option value="">Select Service Type</option>
        <option>Airport Transfers</option>
        <option>Cruise Transfers</option>
        <option>Baby Seat Taxi</option>
        <option>Wheelchair Taxi</option>
        <option>General Transfers</option>
      </select>

      <div className="flex gap-2">
        <input name="firstName" value={form.firstName} onChange={handle} placeholder="First Name" className={inputCls} />
        <input name="lastName" value={form.lastName} onChange={handle} placeholder="Last Name" className={inputCls} />
      </div>

      <div className="flex gap-2">
        <div className="flex border border-gray-500 flex-1">
          <span className="flex items-center gap-1 px-2 border-r border-gray-500 text-sm">🇦🇺
            <svg className="w-2.5 h-2.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </span>
          <input name="phone" value={form.phone} onChange={handle} placeholder="Mobile Number" className="flex-1 bg-transparent text-white placeholder-gray-400 text-xs px-2 py-2 focus:outline-none" />
        </div>
        <input name="email" type="email" value={form.email} onChange={handle} placeholder="Email Address" className={inputCls} />
      </div>

      <label className="flex items-center gap-2 text-gray-400 text-xs cursor-pointer">
        <input type="checkbox" name="business" checked={form.business} onChange={handle} className="w-3 h-3" />
        Business
      </label>

      <input name="pickup" value={form.pickup} onChange={handle} placeholder="Enter Pickup Address" className={inputCls} />
      <input name="destination" value={form.destination} onChange={handle} placeholder="Enter Destination Address" className={inputCls} />

      <div className="flex gap-2">
        <input name="pickupDate" type="text" onFocus={(e) => (e.target.type = "date")} onBlur={(e) => (e.target.type = "text")} value={form.pickupDate} onChange={handle} placeholder="Pickup Date" className={inputCls} />
        <input name="pickupTime" type="text" onFocus={(e) => (e.target.type = "time")} onBlur={(e) => (e.target.type = "text")} value={form.pickupTime} onChange={handle} placeholder="Pickup Time" className={inputCls} />
      </div>

      <div className="flex gap-2">
        <select name="passengers" value={form.passengers} onChange={handle} className={selectCls}>
          <option value="">Select Passengers</option>
          {Array.from({ length: 12 }, (_, i) => <option key={i + 1}>{i + 1}</option>)}
        </select>
        <select name="bags" value={form.bags} onChange={handle} className={selectCls}>
          <option value="">Select Bags</option>
          {Array.from({ length: 10 }, (_, i) => <option key={i + 1}>{i + 1}</option>)}
        </select>
      </div>

      <div className="flex gap-2">
        <select name="vehicle" value={form.vehicle} onChange={handle} className={selectCls}>
          <option value="">Select Vehicle</option>
          <option>Sedan</option>
          <option>Maxi 7 Seater</option>
          <option>Maxi 12 Seater</option>
          <option>Wheelchair Taxi</option>
        </select>
        <select name="tripType" value={form.tripType} onChange={handle} className={selectCls}>
          <option value="">Select Trip Type</option>
          <option>One Way</option>
          <option>Return Trip</option>
        </select>
      </div>

      <textarea name="instructions" value={form.instructions} onChange={handle} placeholder="Special Instructions" rows={2} className={`${inputCls} resize-none`} />

      <button type="button" className="w-full bg-[#555e68] hover:bg-[#444d57] text-white text-xs font-bold py-2.5 tracking-widest transition-colors duration-200 mt-1">
        SUBMIT
      </button>
    </div>
  );
}