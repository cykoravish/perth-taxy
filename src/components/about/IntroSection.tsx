"use client";
export default function IntroSection() {
  return (
    <section className="py-14 px-4 md:px-8 lg:px-16 bg-white">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-10 items-start">
        <div className="w-full md:w-[280px] flex-shrink-0">
          <img
          src="/images/about/about-team.webp"
            alt="Silver Taxi Team"
            className="w-full object-cover"
            onError={(e) => {
              e.currentTarget.src =
                "https://placehold.co/280x360/dddddd/888888?text=About+Image";
            }}
          />
        </div>
        <div className="flex-1 pt-4">
          <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-2">
            Providing Services Since 2014
          </h2>
          <p className="text-sm font-medium text-gray-700 mb-3">
            Perth Taxi Service
          </p>
          <p className="text-sm text-gray-600 leading-relaxed mb-3">
            Welcome to Perth Taxi Service. We believe in customer service,
            reliability and most importantly safety for our passengers.
          </p>
          <p className="text-sm text-gray-600 leading-relaxed">
            Our Perth Taxi service is fast, reliable and affordable. Perth Taxi
            is known as one of the most reputed companies because of exceptional
            service and hard work.
          </p>
        </div>
      </div>
    </section>
  );
}
