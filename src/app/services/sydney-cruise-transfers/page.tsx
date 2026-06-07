"use client";
import Footer from "@/components/home/Footer";
import BookingForm from "@/components/BookingForm";

export default function CruiseTransfersPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative min-h-[420px] flex items-center bg-cover bg-center"
        style={{ backgroundImage: "url('/images/services/hero-cruise.webp')" }}
      >
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 md:px-16 flex flex-col md:flex-row items-center justify-between gap-8 py-12">
          <h1 className="text-white text-2xl md:text-4xl font-bold leading-snug">
            Perth Cruise Transfers
          </h1>
          <BookingForm />
        </div>
      </section>

      {/* Intro */}
      <section className="py-12 px-4 md:px-16 bg-white">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-8 items-start">
          <div className="flex-1">
            <h2 className="text-lg font-bold text-gray-900 mb-3">
              Sydney Cruise Terminal Transfers with Perth Taxi
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed mb-3">
              Are you tired of searching for a reliable Taxi to or from Sydney
              Cruise terminal? No need to search any further! We at Perth Taxi
              Service – Sydney Cruise Transfers are aware of the challenges
              involved in arranging smooth transfers for your cruise vacation.
              We can assist you with embarking or disembarking at the Sydney
              Cruise Port including International Cruise Terminal Sydney, the
              Sydney White Bay Cruise Terminal, or Circular Quay Cruise
              Terminal.
            </p>
            <p className="text-sm text-gray-600 leading-relaxed mb-5">
              You can rely on us to deliver trustworthy and timely taxi services
              so you can concentrate on enjoying your journey. Our team of
              expert drivers and fleet of well-maintained vehicles are dedicated
              to providing excellent service, making sure you arrive at your
              destination in comfort and with peace of mind.
            </p>
            <div className="flex gap-3">
              <a
                href="#booknow"
                className="bg-[#3d3d3d] hover:bg-[#555] text-white text-sm font-semibold px-6 py-2.5 transition-colors"
              >
                BOOK NOW
              </a>
              <a
                href="tel:1300216823"
                className="bg-[#3d3d3d] hover:bg-[#555] text-white text-sm font-semibold px-6 py-2.5 transition-colors"
              >
                CALL US
              </a>
            </div>
          </div>
          <div className="w-full md:w-[260px] flex-shrink-0">
            <img
              src="/images/services/hero-cruise.webp"
              alt="Cruise Terminal"
              className="w-full object-contain"
              onError={(e) => {
                e.currentTarget.src =
                  "https://placehold.co/260x220/eeeeee/888888?text=Cruise+Terminal";
              }}
            />
          </div>
        </div>
      </section>

      {/* White Bay */}
      <section className="py-10 px-4 md:px-16 bg-[#f9f9f9]">
        <div className="max-w-5xl mx-auto border border-gray-200 bg-white p-6 flex flex-col md:flex-row gap-8 items-start">
          <div className="w-full md:w-[200px] flex-shrink-0">
            <img
              src="/images/services/cruise-whitebay.webp"
              alt="White Bay Cruise"
              className="w-full object-contain"
              onError={(e) => {
                e.currentTarget.src =
                  "https://placehold.co/200x200/eeeeee/888888?text=White+Bay";
              }}
            />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-bold text-gray-900 mb-3">
              Book Taxi for Sydney White Bay Cruise Terminal
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed mb-3">
              With Perth Taxi Service, scheduling a cab for your Sydney cruise
              terminal transfer is simple. Visiting our website to make a
              reservation is simple. Choose your selected cab, provide your
              information, and choose the transfer date and time. Our system
              will offer you a quick quote, and you can confirm your ride with
              just a few clicks to visit Cruise Port Sydney Australia.
            </p>
            <p className="text-sm text-gray-600 leading-relaxed">
              With our dependable and courteous taxi services, you can wave
              goodbye to any concerns you may have about getting around, and
              enjoy an even better cruise experience. To start your cruise
              adventure in comfort and peace of mind, reserve a cab today.
            </p>
          </div>
        </div>
      </section>

      {/* Circular Quay */}
      <section className="py-10 px-4 md:px-16 bg-white">
        <div className="max-w-5xl mx-auto border border-gray-200 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-3 text-center">
            Circular Quay Cruise Terminal
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed mb-3">
            With Perth Taxi Service, as your reliable transportation partner, it
            becomes a seamless experience after getting off from Circular Quay
            Cruise Ship. Our skilled drivers offer a plethora of knowledge,
            guaranteeing that your trip to or from Circular Quay Cruise Ship
            Terminal is efficient and stress-free. Our drivers handle expertly
            through the busy Circular Quay, letting you take in the beautiful
            surroundings and famous monuments without having to worry about
            transportation arrangements.
          </p>
          <p className="text-sm text-gray-600 leading-relaxed">
            Allow Perth Taxi Service to enhance your cruise experience as you
            set off on your journey by providing dependable and prompt services.
            We take pride in providing our customers with the best possible
            Cruise Ship Terminal Sydney transfers in every way. Reliability and
            customer care go hand in hand, so relax and enjoy the peace of a
            well-run ride. Do choose us and make your cruise transfer at
            Circular Quay a hassle-free and unforgettable part of your entire
            vacation experience.
          </p>
        </div>
      </section>

      {/* Affordable */}
      <section className="py-10 px-4 md:px-16 bg-[#f9f9f9]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-lg font-bold text-gray-900 mb-3 text-center">
            Affordable Transfers for Sydney Cruise Port
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed mb-3 text-center">
            Taking a cruise from Cruise Ship Terminal Sydney should be an
            enjoyable experience, and at Perth Taxi Service, we work hard to
            make sure that your trip is both reasonably priced and satisfying.
            Our dedication is to offer affordable, first-rate transport services
            so you can spend your money on the things that really count.
          </p>
          <p className="text-sm text-gray-600 leading-relaxed mb-5 text-center">
            Our pricing policy is centred on transparency, so there&apos; s no
            need to worry about unexpected expenses or hidden fees. Because we
            know that dependability shouldn&apos; t be sacrificed for
            affordability, Perth Taxi Service is the ideal option for tourists
            looking to strike a balance between budget and high-quality service.
          </p>
          <div className="flex justify-center gap-3">
            <a
              href="#booknow"
              className="bg-[#3d3d3d] hover:bg-[#555] text-white text-sm font-semibold px-6 py-2.5 transition-colors"
            >
              BOOK NOW
            </a>
            <a
              href="tel:1300216823"
              className="bg-[#3d3d3d] hover:bg-[#555] text-white text-sm font-semibold px-6 py-2.5 transition-colors"
            >
              CALL US
            </a>
          </div>
        </div>
      </section>

      {/* International Terminal */}
      <section className="py-10 px-4 md:px-16 bg-white">
        <div className="max-w-5xl mx-auto border border-gray-200 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-3 text-center">
            International Cruise Terminal Sydney
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed mb-3 text-center">
            The International Cruise Terminal Sydney invites travellers to set
            off on international ships, serving as a doorway to a world of
            marine discovery. Situated within Sydney&apos; s dynamic urban
            landscape, this terminal serves as a thriving centre for global
            cruise operations, housing a wide range of cruise lines prepared to
            take passengers to far-off places.
          </p>
          <p className="text-sm text-gray-600 leading-relaxed text-center">
            When it comes to the complex work of planning transportation for
            international cruise departures and arrivals, Perth Taxi Service
            emerges as a reliable partner for a stress-free trip. Our services
            available at Cruise Port Sydney Australia guarantee that guests will
            experience dependability, expertise, and a dash of elegance from the
            minute they land. So, book your taxi now!
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
}
