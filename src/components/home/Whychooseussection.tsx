export default function WhyChooseUsSection() {
  const features = [
    {
      title: "Vehicles of a High Standard",
      icon: (
        <svg
          className="w-12 h-12"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.2}
          viewBox="0 0 64 64"
        >
          <path
            d="M10 38h44M14 38l4-12h28l4 12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="20" cy="44" r="4" />
          <circle cx="44" cy="44" r="4" />
          <path d="M10 38v6M54 38v6" strokeLinecap="round" />
          <path
            d="M28 20l2-4 2 4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M30 16l-2 2 2 2 2-2z" fill="currentColor" stroke="none" />
          <path d="M26 22l2-2 2 2" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      title: "Premium Services",
      icon: (
        <svg
          className="w-12 h-12"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.2}
          viewBox="0 0 64 64"
        >
          <path
            d="M8 38h48M12 38l5-14h22l5 14"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="20" cy="44" r="4" />
          <circle cx="44" cy="44" r="4" />
          <path d="M8 38v6M56 38v6" strokeLinecap="round" />
          <rect
            x="20"
            y="26"
            width="24"
            height="8"
            rx="1"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      title: "Reliable Transfers",
      icon: (
        <svg
          className="w-12 h-12"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.2}
          viewBox="0 0 64 64"
        >
          <path d="M20 36c4-6 20-6 24 0" strokeLinecap="round" />
          <path d="M32 12l4 8h-8l4-8z" strokeLinejoin="round" />
          <circle cx="32" cy="30" r="10" />
          <path
            d="M28 30l3 3 5-6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18 42c-4 4-4 8 0 10s28 2 28-2-2-6-6-8"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      title: "Available 24/7",
      icon: (
        <svg
          className="w-12 h-12"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.2}
          viewBox="0 0 64 64"
        >
          <circle cx="32" cy="32" r="22" />
          <path
            d="M32 16v16l10 6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="24"
            y="36"
            fontSize="10"
            fontWeight="bold"
            fill="currentColor"
            stroke="none"
          >
            24
          </text>
        </svg>
      ),
    },
  ];

  return (
    <section
      className="relative py-16 px-4 md:px-8 lg:px-16 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage:
          "url('https://silvertaxiservicesydney.com/wp-content/uploads/2022/10/why-choose-silver-taxi-service-sydney.jpg')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 max-w-5xl mx-auto">
        <h2 className="text-center text-white text-xl md:text-2xl font-semibold mb-10">
          Why Choose Us | Perth Taxi Service
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <div
              key={i}
              className="bg-white flex flex-col items-center justify-center text-center px-4 py-8 gap-4 hover:shadow-lg transition-shadow duration-300 group"
            >
              <div className="text-gray-700 group-hover:text-[#69727d] transition-colors duration-300">
                {f.icon}
              </div>
              <p className="text-sm font-medium text-gray-800">{f.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
