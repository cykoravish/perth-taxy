
"use client"
import Footer from "@/components/home/Footer";
import BookingForm from "@/components/BookingForm";

const benefits = [
  { title: "Safety:", desc: "Perth Taxi Services emphasises safety and ensures that disabled individuals travel safely. The state-of-the-art wheelchair locking system ensures the wheelchair is locked to the cab and also ensures the disabled individual is safely seated with seat belts. The expert and compassionate drivers are well-trained and licensed with the best driving skills. The taxis are well-maintained, licensed, and insured without any troubles for traveling. All these aspects ensure the safe traveling of passengers to their destinations." },
  { title: "Accessibility:", desc: "Perth Taxi Service provides wheelchair-accessible vehicles for disabled customers. The vehicles are equipped with ramps or lifts that help in easy entry and exit of passengers. By booking our services, disabled people are assisted by our drivers till they reach their location." },
  { title: "Convenience:", desc: "It is convenient to book a wheelchair taxi with a few taps on your smartphone. The convenient and user-friendly platform for booking makes Perth Taxi the preferred taxi by all." },
  { title: "Reliability:", desc: "The reliability and punctuality of Perth Taxi Service is amazing. Passengers are assured of reaching their destinations on time as the drivers of Perth Taxi maintain their timing." },
  { title: "Comfort:", desc: "Perth Taxi services provide a comfortable and stress-free journey for passengers. The spacious interiors and safe seating are an added advantage for a relaxed journey." },
  { title: "Cost-effective:", desc: "Perth Taxi services are pocket-friendly services satisfying all travel needs economically. We have transparent pricing without additional charges at anytime of the journey. Since our services are affordable, many customers book Perth Taxis for our splendid service. Perth Taxi wheelchair taxi services offer a compassionate and comprehensive solution for passengers with physical disabilities. With such benefits, they can move around the city with ease and safety. Book your journey with Perth Taxi wheelchair taxi service now for happy traveling." },
];

const factors = [
  "Our professional, experienced, and passionate drivers stay as the backbone for the success of our service.",
  "The wide range of vehicles allows customers to choose their choice for comfort traveling.",
  "The affordable taxi fare has made disabled individuals travel to their desired destinations through wheelchair taxis.",
  "The comfortable and luxurious experience due to spacious interiors offers an unforgettable experience.",
  "The care and friendliness drivers offer to make the passengers feel secured and cared for.",
];

export default function WheelchairTaxiPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative min-h-[420px] flex items-center bg-cover bg-center"
        style={{ backgroundImage: "url('https://silvertaxiservicesydney.com/wp-content/uploads/2022/10/wheelchair-taxi-silver-taxi-service-sydney.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 md:px-16 flex flex-col md:flex-row items-center justify-between gap-8 py-12">
          <h1 className="text-white text-2xl md:text-4xl font-bold leading-snug">
         Wheelchair Taxi<br />Service Perth
          </h1>
          <BookingForm />
        </div>
      </section>

      {/* Welcome */}
      <section className="py-12 px-4 md:px-16 bg-white">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-8 items-start">
          <div className="flex-1">
            <h2 className="text-lg font-bold text-gray-900 mb-3">Welcome to Perth Taxi Service - Wheelchair Accessible Taxi Service In Sydney.</h2>
            <p className="text-sm text-gray-600 leading-relaxed mb-3">
              Our heart is filled with excitement and happiness when traveling plans are made as we explore new locations, make new friends, and gather memories. However, people with disabilities also need to travel for fun and the relaxing process. It is said that communication skills, social skills, and self-esteem improve when disabled people travel. In that manner, transportation for disabled people has become simple with Perth Taxi Service Sydney. The wheelchair-accessible taxis of Perth Taxi service in Sydney is a tremendous option for disabled individual to travel across Sydney.
            </p>
          </div>
          <div className="w-full md:w-[260px] flex-shrink-0">
            <img src="https://silvertaxiservicesydney.com/wp-content/uploads/2022/10/wheelchair-taxi-accessible-silver-taxi-service-sydney.jpg" alt="Wheelchair Taxi"
              className="w-full object-cover rounded"
              onError={(e) => { e.currentTarget.src = "https://placehold.co/260x280/eeeeee/888888?text=Wheelchair+Taxi"; }} />
          </div>
        </div>
      </section>

      {/* Best Wheelchair */}
      <section className="py-10 px-4 md:px-16 bg-[#f9f9f9]">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-8 items-start">
          <div className="flex-1">
            <h2 className="text-lg font-bold text-gray-900 mb-3">Perth Taxi Provides Best Wheelchair Taxi Service In Sydney.</h2>
            <p className="text-sm text-gray-600 leading-relaxed mb-3">
              A successful taxi service is one that makes taxi services accessible to all. In that manner, disabled people participate in tourism and satisfy all their travel needs with the support of Perth Taxi Service. Perth Taxi Service stands out for its steady commitment to accessibility and service.
            </p>
            <p className="text-sm text-gray-600 leading-relaxed">
              These are specially designed vehicles attached with advanced locking systems for wheelchairs for safe and comfortable transportation of disabled people. Our services offer a sense of independence and empowerment to disabled individuals as they can satisfy all their travel needs, such as medical appointments, getting across Sydney, airport transfers, attending weddings, social gatherings, etc. Hence, Perth Taxi Service stands with pride as the best wheelchair cab service in Sydney.
            </p>
          </div>
          {/* Wheelchair type card */}
          <div className="w-full md:w-[240px] flex-shrink-0 border border-gray-200 bg-white p-4 text-center">
            <h3 className="text-sm font-bold text-gray-800 mb-3">Types Of Wheelchair</h3>
            <img src="https://silvertaxiservicesydney.com/wp-content/uploads/2022/10/manual-wheelchair-silver-taxi-service-sydney.jpg" alt="Manual Wheelchair"
              className="w-full object-contain mb-2 rounded"
              onError={(e) => { e.currentTarget.src = "https://placehold.co/200x160/eeeeee/888888?text=Manual+Wheelchair"; }} />
            <p className="text-sm font-medium text-gray-700 mb-3">Manual Wheelchair</p>
            <a href="tel:1300216823" className="block bg-[#3d3d3d] hover:bg-[#555] text-white text-xs font-semibold px-4 py-2 transition-colors">CALL US</a>
          </div>
        </div>
      </section>

      {/* Book Now */}
      <section className="py-10 px-4 md:px-16 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-lg font-bold text-gray-900 mb-3">Book Your Wheelchair Taxi Now</h2>
          <p className="text-sm text-gray-600 leading-relaxed mb-2">
            Booking a wheelchair taxi is one of the easiest tasks anyone can do. Book the Perth Taxi Service by navigating the Perth Taxi website and clicking the book Perth Taxi option. Fill in all the travel details such as location, contact number, timing, pickup, drop location, etc., and click on book now for prompt booking.
          </p>
          <p className="text-sm text-gray-600 leading-relaxed">
            Wheelchair taxis can also be booked by dialling (02917 25629), which takes less than a minute. The passenger must provide all details and also mention the request for a wheelchair taxi. Our Perth Taxi Service is prompt in service and picks up the passengers on time. Remember to book Perth Taxi for immediate wheelchair-accessible taxis.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-10 px-4 md:px-16 bg-[#f9f9f9]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-lg font-bold text-gray-900 mb-2">Benefits Of Booking Wheelchair Taxi With Us.</h2>
          <p className="text-sm text-gray-500 mb-5">If you&apos; re booking a wheelchair taxi with Perth Taxi, enjoy the innumerable benefits.</p>
          <div className="flex flex-col gap-3">
            {benefits.map((b) => (
              <div key={b.title} className="flex items-start gap-2 text-sm text-gray-600">
                <svg className="w-4 h-4 text-gray-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                <span><strong>{b.title}</strong> {b.desc}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-3 mt-6">
            <a href="#booknow" className="bg-[#3d3d3d] hover:bg-[#555] text-white text-sm font-semibold px-6 py-2.5 transition-colors">BOOK NOW</a>
            <a href="tel:1300216823" className="bg-[#3d3d3d] hover:bg-[#555] text-white text-sm font-semibold px-6 py-2.5 transition-colors">CALL US</a>
          </div>
        </div>
      </section>

      {/* Best in Sydney + Friendly */}
      <section className="py-10 px-4 md:px-16 bg-white">
        <div className="max-w-5xl mx-auto flex flex-col gap-8">
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3">Best Wheelchair Taxi In Sydney.</h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              The best wheelchair taxi is one that is more than a transportation service. In that way, Perth Taxi Sydney services have a team of professionals who are supportive and friendly to disabled passengers. The drivers are compassionate and greet the customers with a smile. They take complete responsibility for disabled passengers and help them in every travel step. Apart from personalised assistance, our taxis offer the best safety features for travelers. With such amazing features, disabled individuals feel a sense of independence and pride to travel around the city for their needs.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3">Wheelchair-Friendly Vehicle Options</h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              The wheelchair-friendly vehicle options have revolutionised transportation for individuals with mobility issues. These vehicles are crafted in a way they are accessible and comfortable for disabled individuals. Features like a secure wheelchair locking system, lifts, ramps, etc., ensure safe and hassle-free entry and exit of a wheelchair. Many vehicles come with wheelchair accessibility, such as minivans, Maxi cabs, taxis, etc., that accommodate different groups of people. Perth Taxi services have made the world more accessible by providing exclusive wheelchair taxi services.
            </p>
          </div>
        </div>
      </section>

      {/* Factors */}
      <section className="py-10 px-4 md:px-16 bg-[#f9f9f9]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-lg font-bold text-gray-900 mb-3">The Factors that Make Perth Taxi Service a Superior Wheelchair Taxi Provider in Sydney</h2>
          <p className="text-sm text-gray-600 mb-4">Though countless services make Perth Taxi Service a superior wheelchair taxi service provider in Sydney, let&apos; s glimpse through a few.</p>
          <div className="flex flex-col gap-2 mb-6">
            {factors.map((f, i) => (
              <div key={i} className="flex items-start gap-2 text-sm text-gray-600">
                <svg className="w-4 h-4 text-gray-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                {f}
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-600 mb-5">All these aspects and Perth Taxi&apos; s dedication to customer service are a few factors that make us the top transportation service in the field. Since it is a medical appointment at the healthcare center, a meeting at a social gathering, a party, running errands in the city, or city touring, do not forget to dial Perth Taxi Service for exceptional wheelchair taxi services.</p>
          <div className="flex gap-3">
            <a href="#booknow" className="bg-[#3d3d3d] hover:bg-[#555] text-white text-sm font-semibold px-6 py-2.5 transition-colors">BOOK NOW</a>
            <a href="tel:1300216823" className="bg-[#3d3d3d] hover:bg-[#555] text-white text-sm font-semibold px-6 py-2.5 transition-colors">CALL US</a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}