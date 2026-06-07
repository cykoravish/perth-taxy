"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  {
    label: "Services",
    href: "#",
    dropdown: [
      { label: "Airport Transfers", href: "/services/taxi-sydney-airport" },
      { label: "Baby Seat Taxi", href: "/services/baby-seat-taxi" },
      { label: "Wheelchair Taxi", href: "/services/wheelchair-taxi-transfers" },
      { label: "Cruise Transfers", href: "/services/sydney-cruise-transfers" },
    ],
  },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact", href: "/contact-us" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  return (
    <header className="w-full shadow-md sticky top-0 z-50 bg-white">
      {/* Main Navbar */}
      <nav className="bg-white px-4 md:px-8 lg:px-16 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0">
          <span className="text-2xl font-bold text-gray-900 tracking-tight">
            Perth <span className="text-[#69727d]">Taxi</span>
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <ul className="hidden lg:flex items-center gap-1 text-[15px] font-medium text-gray-800">
          {navLinks.map((link) =>
            link.dropdown ? (
              <li
                key={link.label}
                className="relative group"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <button className="flex items-center gap-1 px-4 py-2 hover:text-[#2171FF] transition-colors duration-200">
                  {link.label}
                  <svg
                    className="w-3.5 h-3.5 mt-0.5 transition-transform duration-200 group-hover:rotate-180"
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
                </button>
                {/* Dropdown */}
                <ul
                  className={`absolute top-full left-0 bg-white shadow-lg border-t-2 border-[#2171FF] min-w-[210px] z-50 transition-all duration-200 ${
                    servicesOpen
                      ? "opacity-100 translate-y-0 pointer-events-auto"
                      : "opacity-0 -translate-y-1 pointer-events-none"
                  }`}
                >
                  {link.dropdown.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="block px-5 py-2.5 text-sm text-gray-700 hover:bg-[#2171FF] hover:text-white transition-colors duration-150"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="px-4 py-2 block hover:text-[#2171FF] transition-colors duration-200"
                >
                  {link.label}
                </Link>
              </li>
            ),
          )}
        </ul>

        {/* CTA Button */}
        <a
          href="tel:0412412961"
          className="hidden lg:inline-flex items-center gap-2 bg-[#69727d] hover:bg-[#606974] text-white font-semibold px-5 py-2.5 rounded transition-colors duration-200 text-sm"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.39 21 3 13.61 3 4.5a1 1 0 011-1H7.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.24 1.01l-2.21 2.2z" />
          </svg>
         Call 0412 412 961
        </a>

        {/* Mobile Hamburger */}
        <button
          className="lg:hidden flex flex-col justify-center items-center w-9 h-9 gap-1.5"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block h-0.5 w-6 bg-gray-800 transition-all duration-300 ${
              mobileOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-gray-800 transition-all duration-300 ${
              mobileOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-gray-800 transition-all duration-300 ${
              mobileOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden bg-white border-t border-gray-200 overflow-hidden transition-all duration-300 ${
          mobileOpen ? "max-h-[500px]" : "max-h-0"
        }`}
      >
        <ul className="px-4 py-3 flex flex-col gap-1 text-[15px] font-medium text-gray-800">
          {navLinks.map((link) =>
            link.dropdown ? (
              <li key={link.label}>
                <button
                  className="w-full flex items-center justify-between px-3 py-2.5 hover:text-[#2171FF] transition-colors"
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                >
                  {link.label}
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 ${
                      mobileServicesOpen ? "rotate-180" : ""
                    }`}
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
                </button>
                <ul
                  className={`pl-4 overflow-hidden transition-all duration-200 ${
                    mobileServicesOpen ? "max-h-60" : "max-h-0"
                  }`}
                >
                  {link.dropdown.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="block px-3 py-2 text-sm text-gray-600 hover:text-[#2171FF] border-l-2 border-[#2171FF] ml-1"
                        onClick={() => setMobileOpen(false)}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="block px-3 py-2.5 hover:text-[#2171FF] transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ),
          )}
          <li className="pt-2">
            <a
              href="tel:0483960080"
              className="flex items-center justify-center gap-2 bg-[#69727d] text-white font-semibold px-5 py-2.5 rounded text-sm"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.39 21 3 13.61 3 4.5a1 1 0 011-1H7.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.24 1.01l-2.21 2.2z" />
              </svg>
              Call 0483 960 080
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
