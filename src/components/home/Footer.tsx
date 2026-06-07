export default function Footer() {
  const quickLinks = [
    { label: "Airport Transfers", href: "/taxi-sydney-airport" },
    { label: "Baby Seat Taxi", href: "/baby-seat-taxi" },
    { label: "Wheelchair Taxi Transfers", href: "/wheelchair-taxi-transfers" },
    { label: "Cruise Transfer", href: "/sydney-cruise-transfers" },
  ];

  return (
    <footer>
      {/* Top footer info */}
      <div className="bg-[#f4f4f4] py-10 px-4 md:px-8 lg:px-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold text-gray-900 tracking-tight">
              Perth <span className="text-[#69727d]">Taxi</span>
            </span>
          </div>

          {/* Address & Contact */}
          <div className="flex flex-col gap-5">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Address
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Perth, Western Australia, Australia
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Contact Us
              </h3>
              <a
                href="tel:0412412961"
                className="flex items-center gap-2 text-gray-700 text-sm hover:text-gray-900 mb-2"
              >
                <svg
                  className="w-4 h-4 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.39 21 3 13.61 3 4.5a1 1 0 011-1H7.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.24 1.01l-2.21 2.2z" />
                </svg>
                0412412961
              </a>
              <a
                href="sms:+0412412961"
                className="flex items-center gap-2 text-gray-700 text-sm hover:text-gray-900"
              >
                <svg
                  className="w-4 h-4 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="flex items-center gap-2 text-sm text-gray-700 hover:text-gray-900 group"
                  >
                    <svg
                      className="w-4 h-4 text-gray-500 group-hover:translate-x-1 transition-transform duration-200"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Google Map */}
      <div className="w-full h-[280px]">
        <iframe
          title="Perth Taxi Service Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3385.592!2d115.8613!3d-31.9523!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2a32bad!2sPerth+WA!5e0!3m2!1sen!2sau"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      {/* Copyright bar */}
      <div className="bg-[#1a1a1a] py-3 px-4 md:px-8 lg:px-16">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-gray-400">
          <span>Copyright © 2026 Perth Taxi |</span>
          <span>Powered by Perth Taxi</span>
        </div>
      </div>
    </footer>
  );
}
