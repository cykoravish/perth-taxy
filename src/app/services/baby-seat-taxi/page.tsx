
"use client"
import Footer from "@/components/home/Footer";
import BookingForm from "@/components/BookingForm";

const whyList = [
  { title: "Safety:", desc: "We prioritize passenger and baby safety during transportation. Hence, our taxis own the latest safety features for wheelchairs, baby seats, and passengers." },
  { title: "Reliability:", desc: "The team of Perth Taxi service is reliable and punctual. We are dedicated to our service and will pick up or drop off passengers on-time." },
  { title: "Affordable:", desc: "Perth Taxi Service offers affordable passenger pricing compared to other transport services. There are no hidden or surprise charges billed after transportation." },
  { title: "Convenience:", desc: "Trouble-free booking with multiple ways such as online booking and phone booking are convenient for passengers to book taxis." },
  { title: "Customer service:", desc: "Perth Taxi services offer a stress-free and pleasant travel experience by providing exclusive customer support to passengers." },
  { title: "Range of vehicles:", desc: "Perth Taxi services own a fleet where passengers can choose vehicles according to the number of passengers and luggage." },
  { title: "Comfort:", desc: "Perth Taxi provides comfortable traveling with soft seating and luxurious interiors. The taxis have ample space with extra legroom for happy seating." },
];

export default function BabySeatTaxiPage() {
  return (
    <>

      {/* Hero */}
      <section
        className="relative min-h-[420px] flex items-center bg-cover bg-center"
        style={{ backgroundImage: "url('https://silvertaxiservicesydney.com/wp-content/uploads/2022/10/baby-seat-taxi-silver-taxi-service-sydney.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 md:px-16 flex flex-col md:flex-row items-center justify-between gap-8 py-12">
          <h1 className="text-white text-2xl md:text-4xl font-bold leading-snug">
              Baby Seat Taxi<br />Perth
          </h1>
          <BookingForm />
        </div>
      </section>

      {/* Intro */}
      <section className="py-12 px-4 md:px-16 bg-white">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-8 items-start">
          <div className="flex-1">
            <h2 className="text-lg font-bold text-gray-900 mb-3">Perth Taxi Service Sydney</h2>
            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              The plan of traveling with babies is nerve-wracking and filled with anxiety. Parents are worried about the safety of babies during transportation and, for the same reason, avoid traveling. The fact is that traveling cannot be avoided as parents need to travel for business or personal reasons. In that manner, Perth Taxi Services Sydney is a professional service that offers dedicated baby seat transfers.
            </p>
            <div className="flex gap-3">
              <a href="#booknow" className="bg-[#3d3d3d] hover:bg-[#555] text-white text-sm font-semibold px-6 py-2.5 transition-colors">BOOK NOW</a>
              <a href="tel:1300216823" className="bg-[#3d3d3d] hover:bg-[#555] text-white text-sm font-semibold px-6 py-2.5 transition-colors">CALL US</a>
            </div>
          </div>
          <div className="w-full md:w-[200px] flex-shrink-0">
            <img src="https://silvertaxiservicesydney.com/wp-content/uploads/2022/10/baby-seat-silver-taxi-service-sydney.png" alt="Baby Seat"
              className="w-full object-contain"
              onError={(e) => { e.currentTarget.src = "https://placehold.co/200x200/eeeeee/888888?text=Baby+Seat"; }} />
          </div>
        </div>
      </section>

      {/* Free Baby Seats */}
      <section className="py-10 px-4 md:px-16 bg-[#f9f9f9]">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-8 items-center">
          <div className="flex-1">
            <h2 className="text-lg font-bold text-gray-900 mb-3">We provide up to 2 Free Baby Seats.</h2>
            <p className="text-sm text-gray-600 leading-relaxed mb-3">
              Perth Taxi is a prestigious taxi service in Sydney that provides family-friendly transportation services with free baby seat transfers. Such thoughtful service portrays their intention toward baby safety and security during travel.
            </p>
            <p className="text-sm text-gray-600 leading-relaxed mb-3">
              Perth Taxi are equipped with secured and certified baby seats and ensure that the youngest traveler travels safely and comfortably. We have age-appropriate seats such as baby seats, baby capsules, and booster seats for the safe traveling of babies of various ages.
            </p>
            <p className="text-sm text-gray-600 leading-relaxed">
              Whether a short trip across the city or a long journey, caretakers and parents can travel peacefully by booking baby seat taxis from Perth Taxi Service. Traveling with babies has become a happy moment associated with Perth Taxi service as they are reliable, trusted, and safe for traveling with babies.
            </p>
          </div>
          <div className="w-full md:w-[260px] flex-shrink-0">
            <img src="https://silvertaxiservicesydney.com/wp-content/uploads/2022/10/baby-seat-taxi-free-silver-taxi-service-sydney.jpg" alt="Free Baby Seat"
              className="w-full object-contain rounded"
              onError={(e) => { e.currentTarget.src = "https://placehold.co/260x300/eeeeee/888888?text=Baby+Seat+Taxi"; }} />
          </div>
        </div>
      </section>

      {/* Welcome Baby Seat Taxi */}
      <section className="py-10 px-4 md:px-16 bg-white">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-8 items-start">
          <div className="flex-1">
            <h2 className="text-lg font-bold text-gray-900 mb-3">Welcome To Baby Seat Taxi</h2>
            <p className="text-sm text-gray-600 leading-relaxed mb-3">
              Perth Taxi Service is one of Sydney&apos; most renowned, family-friendly, safe baby seat transportation services. We understand the importance of baby safety and offer state-of-the-art safety-equipped baby taxis. Our safety features and lock systems ensure small babies, toddlers, and infants are assured of safety and comfort during the journey.
            </p>
            <p className="text-sm text-gray-600 leading-relaxed">
              Our drivers are experienced not only in driving but also in assisting babies and their parents. Handling the babies and seating them appropriately with safety locks are our drivers&apos;  duties. Our drivers are concerned about the family&apos; s well-being and ensure safe traveling with families. Always book Perth Taxi Service for all your safe travel needs with babies. Welcome to Perth Taxi Baby seat taxis for happy and safe travelling across Sydney. Welcome aboard to create beautiful memories with your young ones.
            </p>
          </div>
          <div className="w-full md:w-[200px] flex-shrink-0">
            <img src="https://silvertaxiservicesydney.com/wp-content/uploads/2022/10/baby-seat-booster-silver-taxi-service-sydney.png" alt="Booster Seat"
              className="w-full object-contain"
              onError={(e) => { e.currentTarget.src = "https://placehold.co/200x220/eeeeee/888888?text=Booster+Seat"; }} />
          </div>
        </div>
      </section>

      {/* Book Secure */}
      <section className="py-10 px-4 md:px-16 bg-[#f9f9f9]">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-8 items-start">
          <div className="w-full md:w-[200px] flex-shrink-0">
            <img src="https://silvertaxiservicesydney.com/wp-content/uploads/2022/10/baby-seat-capsule-silver-taxi-service-sydney.png" alt="Baby Capsule"
              className="w-full object-contain"
              onError={(e) => { e.currentTarget.src = "https://placehold.co/200x220/eeeeee/888888?text=Baby+Capsule"; }} />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-bold text-gray-900 mb-3">Book Save And Secure Baby Seat Taxi</h2>
            <p className="text-sm text-gray-600 leading-relaxed mb-3">
              Book baby seat taxi with Perth Taxi Service in advance for worry-free traveling with your babies. Booking taxis and saving for required future dates is necessary for medical appointments, airport transfers, special occasions, etc. Such appointments need punctuality and must always be on time. Book baby seat taxis and travel securely with your babies in such cases.
            </p>
            <p className="text-sm text-gray-600 leading-relaxed mb-5">
              Pre-booking a baby seat taxi is necessary as traveling needs punctuality. Make easy booking of baby seat taxi by moving to the website and providing all travel details or by calling Perth Taxi Services. Always ensure to request or mention a baby seat while booking taxis. By holding hands with us, parents can relax and travel as the baby&apos; s safety is assured. Remember to call Perth Taxi and book baby seat taxis immediately.
            </p>
            <div className="flex gap-3">
              <a href="#booknow" className="bg-[#3d3d3d] hover:bg-[#555] text-white text-sm font-semibold px-6 py-2.5 transition-colors">BOOK NOW</a>
              <a href="tel:1300216823" className="bg-[#3d3d3d] hover:bg-[#555] text-white text-sm font-semibold px-6 py-2.5 transition-colors">CALL US</a>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="py-10 px-4 md:px-16 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-lg font-bold text-gray-900 mb-2 text-center">Why Choose Perth Taxi Service.</h2>
          <p className="text-sm text-gray-500 text-center mb-6">There are compelling reasons that make Perth Taxi Service the ultimate taxi service in Sydney.</p>
          <div className="flex flex-col gap-3">
            {whyList.map((w) => (
              <div key={w.title} className="flex items-start gap-2 text-sm text-gray-600">
                <svg className="w-4 h-4 text-gray-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                <span><strong>{w.title}</strong> {w.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Book Your Trip */}
      <section className="py-10 px-4 md:px-16 bg-[#f9f9f9]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-lg font-bold text-gray-900 mb-3 text-center">Book Your Trip With Us.</h2>
          <p className="text-sm text-gray-600 leading-relaxed text-center mb-5">
            Customers looking for tourism across Sydney, appointments, airport transfers, wedding transfers, etc., must book a trip with Perth Taxi services for top-notch transportation. Our dedicated and professional drivers render safe and smooth travel security to passengers. Do not hesitate to book us if you&apos; re traveling with babies or disabled people, as we have specialized taxis for special people. Call us at 1300 158 060 for free baby seat taxis, or visit the Perth Taxi website to satisfy all your travel needs.
          </p>
          <div className="flex justify-center gap-3">
            <a href="#booknow" className="bg-[#3d3d3d] hover:bg-[#555] text-white text-sm font-semibold px-6 py-2.5 transition-colors">BOOK NOW</a>
            <a href="tel:1300216823" className="bg-[#3d3d3d] hover:bg-[#555] text-white text-sm font-semibold px-6 py-2.5 transition-colors">CALL US</a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}