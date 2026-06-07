"use client";
export default function HowToBookSection() {
  const steps = [
    "Browse our website you will find booking form.",
    "Select the type of service you want",
    "Enter Pickup and Drops",
    "Enter Date and time",
    "Select No. of Passengers and bags",
    "Select Vehicle Type You Want",
    "Select Type of trip you want",
  ];

  return (
    <section className="bg-[#f0f0f0] py-14 px-4 md:px-8 lg:px-16">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-8">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">
            The steps to make a reservation for Perth Taxi Service
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed max-w-3xl mx-auto">
            You can book any of our Perth cabs up to 7 days in advance, or you
            can book now and we&apos;ll be there right away.
          </p>
          <p className="text-gray-600 text-sm mt-2">
            The best way to book a safe and reliable Perth Taxi ride in advance
            is to use the Perth Taxi website.
          </p>
        </div>

        {/* Content: steps + phone image */}
        <div className="flex flex-col md:flex-row items-center gap-10">
          {/* Steps */}
          <ul className="flex-1 flex flex-col gap-4">
            {steps.map((step, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-sm text-gray-700 group"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <span className="mt-0.5 text-gray-500 group-hover:text-gray-900 transition-colors">
                  <svg
                    className="w-4 h-4"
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
                </span>
                <span className="group-hover:text-gray-900 transition-colors">
                  {step}
                </span>
              </li>
            ))}
          </ul>

          {/* Phone illustration */}
          <div className="flex-shrink-0 w-full max-w-[260px] flex justify-center">
            <img
              src="/images/home/phone-booking.webp"
              alt="Booking on phone"
              className="w-full object-contain"
              onError={(e) => {
                e.currentTarget.src =
                  "https://placehold.co/260x300/dddddd/888888?text=Phone+Booking";
              }}
            />
          </div>
        </div>

        {/* Footer note */}
        <p className="text-center text-gray-600 text-sm mt-10">
          After you&apos;ve filled out all of the above information, just click
          &ldquo;book now,&rdquo; and we&apos;ll come pick you up at the time
          you want.
        </p>
      </div>
    </section>
  );
}
