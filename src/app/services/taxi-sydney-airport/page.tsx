"use client";
import Footer from "@/components/home/Footer";
import BookingForm from "@/components/BookingForm";

const faqs = [
  {
    q: "How can I book Cabs from Perth Airport?",
    a: "You can book Perth Taxi from Perth Airport easily. Visit the Perth Taxi website or call 0412 412 961 or fill the form on the website with the required details.",
  },
  {
    q: "What are the additional services available from Perth Airport?",
    a: "Perth Taxi offers airport transfers, baby seat taxi, wheelchair taxi, cruise transfers, and general city transfers from Perth Airport.",
  },
  {
    q: "What is the taxi fare for booking Perth taxi?",
    a: "Taxi fares vary based on distance, vehicle type, and time of travel. Contact us on 0412 412 961 for an accurate quote.",
  },
  {
    q: "What is the Distance Between Perth Airport and the CBD?",
    a: "Perth Airport is approximately 12 km from the CBD, typically a 20–30 minute drive depending on traffic.",
  },
  {
    q: "How are a Maxi & Taxi different?",
    a: "A standard taxi fits up to 4 passengers, while a Maxi Taxi can accommodate 7–12 passengers with more luggage space, ideal for groups and families.",
  },
];

const options = [
  {
    icon: "🚕",
    title: "Standard Taxis",
    desc: "The standard taxis present at the terminal are perfectly comfortable for passenger trips of up to four members. These taxis are ideal for couples, solo travellers, or small families.",
  },
  {
    icon: "🚐",
    title: "Maxi Taxis",
    desc: "For big families, groups of friends, corporate groups, and extra luggage, Maxi Taxis are the best choice. By accommodating up to seven passengers, the Maxi Taxis are the most comfortable and convenient taxis for Perth airport transportation.",
  },
  {
    icon: "⭐",
    title: "Premium Taxi Services",
    desc: "For those looking for a hassle-free taxi experience, premium taxi services stand above the rest. Enjoy an upscale Perth airport transportation experience by booking premium taxi services.",
  },
  {
    icon: "♿",
    title: "Wheelchair-accessible Taxis",
    desc: "Perth Airport taxi offers wheelchair-accessible taxis to support individuals with mobility challenges. The entry and exit of wheelchair users are hassle-free with these taxis as they are equipped with lifts and ramps.",
  },
];

const whyList = [
  "Comfortable and advanced vehicles",
  "Professional drivers",
  "Safety",
  "Accessibility",
  "Variety of vehicles",
  "Instant booking",
  "Budget-friendly",
];

export default function AirportTransfersPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative min-h-[550px] flex items-center bg-cover bg-center"
        style={{ backgroundImage: "url('/images/services/airportBg.webp')" }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 md:px-16 flex flex-col md:flex-row items-center justify-between gap-8 py-12">
          <div className="text-white">
            <h1 className="text-2xl md:text-4xl font-bold leading-snug">
              Welcome to
              <br />
              Perth Airport
            </h1>
          </div>
          <BookingForm />
        </div>
      </section>

      {/* Intro */}
      <section className="py-12 px-4 md:px-16 bg-[#f4f4f4]">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-8 items-start">
          <div className="flex-1">
            <h2 className="text-lg font-bold text-gray-900 mb-3">
              Airport Transfers Perth Australia
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              We all live in a world where every minute is important. With time
              as a precious parameter, traveling around Perth with a reliable
              and reputed taxi service is mandatory. Perth Taxi Service is a
              leader in providing convenient and luxurious transportation, best
              for Airport Transfers Perth Australia, suited for those looking
              for punctuality, comfort, and an essence of sophistication. If you
              value time and look for a seamless airport journey, unfold the new
              experience by booking Perth Taxi Service.
            </p>
          </div>
          <div className="w-full md:w-[340px] flex-shrink-0">
            <img
              src="/images/services/hero-airport.webp"
              alt="Airport Transfer Perth"
              className="w-full object-cover"
              style={{ maxHeight: "220px" }}
            />
          </div>
        </div>
      </section>

      {/* Second intro */}
      <section className="py-12 px-4 md:px-16 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-lg font-bold text-gray-900 mb-4">
            Airport taxi Perth International Airport for Hassle-Free Pick-ups &
            Drops
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed mb-3">
            Hiring airport taxi at Perth International Airport offers
            hassle-free pick-ups and drops. The airport taxi prioritises comfort
            and peace of mind that escalates the travel experience. If you wish
            for smooth transportation to and from Perth International Airport,
            hiring airport taxi is an ideal choice.
          </p>
          <p className="text-sm text-gray-600 leading-relaxed mb-6">
            With experienced drivers and exclusive vehicles, airport cabs at
            Perth International Airport satisfy the diverse needs of passengers.
            For unparalleled professionalism and punctuality, airport cabs work
            wonders. Whether you like to travel for a business conference or
            wish to move around the city, hire Perth Taxi to start your day on a
            positive note.
          </p>
          <div className="flex justify-center gap-3">
            <a
              href="#booknow"
              className="bg-[#3d3d3d] hover:bg-[#555] text-white text-sm font-semibold px-6 py-2.5 transition-colors"
            >
              BOOK NOW
            </a>
            <a
              href="tel:0412412961"
              className="bg-[#3d3d3d] hover:bg-[#555] text-white text-sm font-semibold px-6 py-2.5 transition-colors"
            >
              CALL US
            </a>
          </div>
        </div>
      </section>

      {/* Options */}
      <section className="py-10 px-4 md:px-16 bg-[#f9f9f9]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-lg font-bold text-gray-900 mb-2 text-center">
            Choose from the wide range of options for Perth Airport taxi
          </h2>
          <p className="text-sm text-gray-500 text-center mb-6">
            For those looking for a hassle-free taxi experience and maximum
            convenience, a myriad of options are available. Passengers can
            choose from the options that best suit their preferences. Glimpse
            through a few best options available at Perth Airport.
          </p>
          <div className="flex flex-col gap-4">
            {options.map((o) => (
              <div
                key={o.title}
                className="flex items-start gap-4 border border-gray-200 p-4 bg-white"
              >
                <span className="text-2xl mt-1">{o.icon}</span>
                <div>
                  <h3 className="text-sm font-bold text-gray-800 mb-1">
                    {o.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {o.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="py-10 px-4 md:px-16 bg-white">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-10 items-start">
          <div className="flex-1">
            <h2 className="text-lg font-bold text-gray-900 mb-3">
              Why Choose Perth Airport taxi
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              For matchless and reliable airport taxis, Perth Taxi Service is a
              smart choice. Have a look at the wide range of features Perth Taxi
              offers.
            </p>
            <ul className="flex flex-col gap-2 mb-6">
              {whyList.map((w) => (
                <li
                  key={w}
                  className="flex items-center gap-2 text-sm text-gray-700"
                >
                  <svg
                    className="w-4 h-4 text-gray-500 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                  {w}
                </li>
              ))}
            </ul>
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
          <div className="w-full md:w-[280px] flex-shrink-0">
            <img
              src="/images/services/airport-driver.webp"
              alt="Driver"
              className="w-full object-cover rounded"
              onError={(e) => {
                e.currentTarget.src =
                  "https://placehold.co/280x300/dddddd/888888?text=Driver";
              }}
            />
          </div>
        </div>
      </section>

      {/* When to book */}
      <section className="py-10 px-4 md:px-16 bg-[#f9f9f9]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-lg font-bold text-gray-900 mb-3">
            Why Choose Perth Airport taxi
          </h2>
          <p className="text-sm text-gray-600 mb-3">
            With careful consideration of your preferences and travel dates,
            booking a taxi Perth Airport is the best. Though transporting to the
            airport can be a hassle, booking Perth Taxi relieves you of stress
            and offers a peaceful journey. If you are heading to Perth Airport,
            Perth Taxi is an impeccable choice. It is mandatory to book a Perth
            Taxi Airport during the following scenarios:
          </p>
          <ul className="flex flex-col gap-2 mb-5 text-sm text-gray-600 list-none">
            {[
              "During time-sensitive appointments such as business meetings or events and flight departures. Booking in advance is better, rather than booking a last-minute taxi, as advance reservations are recommended.",
              "Book Taxis during peak hours such as weekends, holidays, and major events in Perth. Booking a taxi ahead of time is recommended as the demand for taxis rises during peak seasons and holidays.",
              "For late-night or early-morning flight departures and arrivals, booking taxi Perth Airport is an ideal choice.",
            ].map((t, i) => (
              <li key={i} className="flex items-start gap-2">
                <svg
                  className="w-4 h-4 text-gray-500 flex-shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
                {t}
              </li>
            ))}
          </ul>
          <p className="text-sm text-gray-600">
            However, for time-sensitive appointments such as flight departures
            and important meetings, booking Taxis in advance is advised.
          </p>
        </div>
      </section>

      {/* About Airport + Corporates */}
      <section className="py-10 px-4 md:px-16 bg-white">
        <div className="max-w-5xl mx-auto flex flex-col gap-8">
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-2">
              About Perth City Airport
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Perth Airport is also known as Perth International Airport. It is
              the primary international airport serving Perth, Western
              Australia. Perth Airport serves as a significant gateway to
              Australia and handles both international and domestic flights. It
              plays a crucial role in Western Australia&apos;s economy and connects
              Perth to major cities across Australia and the world.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-2">
              Airport taxi Perth for Corporates
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Airport taxi Perth meets the transportation necessities of
              corporate travelers by providing cabs with an amalgam of
              convenience, luxury, professionalism, and efficiency. For
              conferences, business meetings, or airport transfers, Perth Taxi
              airport services stand out from the rest.
            </p>
            <ul className="flex flex-wrap gap-x-8 gap-y-1 mt-2 text-sm text-gray-600">
              {[
                "Punctual airport transfers",
                "Professionalism",
                "Meet and greet services",
                "Customised services",
                "Executive vehicles",
                "Luxury and comfort",
                "Budget-friendly",
              ].map((i) => (
                <li key={i} className="flex items-center gap-1">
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
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                  {i}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-10 px-4 md:px-16 bg-[#f9f9f9]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-lg font-bold text-gray-900 mb-5">FAQs:</h2>
          <div className="flex flex-col gap-2">
            {faqs.map((f, i) => (
              <details
                key={i}
                className="border border-gray-200 bg-white group"
              >
                <summary className="px-4 py-3 text-sm font-medium text-gray-800 cursor-pointer flex items-center justify-between list-none">
                  {f.q}
                  <span className="text-gray-400 group-open:rotate-180 transition-transform duration-200">
                    ▼
                  </span>
                </summary>
                <p className="px-4 pb-3 text-sm text-gray-600 leading-relaxed">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
