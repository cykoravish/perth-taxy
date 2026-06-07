export default function AboutSection() {
  return (
    <section className="bg-[#f4f4f4] py-14 px-4 md:px-8 lg:px-16">
      {/* Top heading */}
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
          Perth Cab Service Near Me Get Premium Ride Every Time!
        </h2>
        <p className="text-gray-600 text-sm md:text-base max-w-3xl mx-auto">
          What could be more convenient than hopping into a taxi or Maxi
          service? Choose Perth Taxi Service to complete your travel needs.
        </p>
      </div>

      {/* Two column layout */}
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-10">
        {/* Left: Illustration */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <img
            src="/images/home/cab-booking.webp"
            alt="Silver Taxi Cab Booking"
            className="w-full max-w-[480px] object-contain"
          />
        </div>

        {/* Right: Text */}
        <div className="w-full lg:w-1/2">
          <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">
            Book Perth Cabs
          </h3>
          <p className="text-gray-700 text-sm leading-relaxed mb-4">
            In today&apos;s fast-paced world, where time is of the essence,
            Perth Taxi services provide a hassle-free travel experience. And
            when it comes to providing top-notch convenience, Perth Taxi Service
            is undoubtedly matchless.
          </p>
          <p className="text-gray-700 text-sm leading-relaxed mb-6">
            Among the myriad of options available, there&apos;s only one that
            can deliver the perfect blend of comfort, safety, and reliability –
            and that&apos;s Perth Taxi Service. With a fleet of top-notch
            vehicles and experienced drivers, you can sit back, relax, and let
            the journey unfold. Whether you&apos;re heading to the airport or
            exploring the city, Perth Taxi is your ticket to hassle-free travel.
            Call us to know more about Perth Taxi Service.
          </p>
          <a
            href="tel:0412412961"
            className="inline-block border border-gray-800 text-gray-800 text-sm px-8 py-2.5 hover:bg-gray-800 hover:text-white transition-colors duration-200"
          >
            Call Now : 0412412961
          </a>
        </div>
      </div>
    </section>
  );
}
