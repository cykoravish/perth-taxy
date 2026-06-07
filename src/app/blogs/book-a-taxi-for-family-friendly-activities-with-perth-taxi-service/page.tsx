
"use client"
import Footer from "@/components/home/Footer";

const attractions = [
  {
    name: "Opera House:",
    image: "https://silvertaxiservicesydney.com/wp-content/uploads/2023/10/opera-house-silver-taxi-service-sydney.jpg",
    imageLeft: false,
    text: "Sydney Opera House is well-known for its cultural significance and offers plenty of family-friendly activities. Families can go around for a guided backstage tour, knowing about the theatre's history and secrets. Kids enjoy the junior adventure tour that offers educational and interactive experiences. Book Perth Taxi and participate in the Opera House family-oriented performances hosted by the Opera House. The above includes dance shows, concerts, and plays. Moreover, book our cab services and enjoy the location near Opera Houses Harbour, which is a flawless place for picnics, walks, and stunning views to be enjoyed with family.",
  },
  {
    name: "Olympic Park:",
    image: "https://silvertaxiservicesydney.com/wp-content/uploads/2023/10/olympic-park-silver-taxi-service-sydney.jpg",
    imageLeft: true,
    text: "For family-friendly activities and attractions, Sydney Olympic Park is an ideal location. The sprawling park offers adventure and entertainment for the complete family. Families get an opportunity to know the rich history and view the dinosaur footprints by exploring the Brickpit Ring Walk. Enjoy hours of aquatic fun at the aquatic center with pools and water slides. Families can enjoy bird-watching, cycling, and picnics in the larger green spaces of Bicentennial Park. BMX enthusiasts and skateboarders must never miss the Monster skate park for a thrilling experience. Get to the dynamic destination and enjoy a memorable experience and outdoor adventure by booking Perth Taxi services.",
  },
  {
    name: "Taronga Zoo Sydney",
    image: "https://silvertaxiservicesydney.com/wp-content/uploads/2023/10/taronga-zoo-sydney-silver-taxi-service-sydney.jpg",
    imageLeft: false,
    text: "Taronga Zoo was opened in 1916 and is located in Mosman, which grabs the attention of a mass of visitors arriving in Sydney. Spread over 28 hectares, the zoo is divided into numerous geographic zones. The zoo is open from 9:30 am to 5 pm, with a fantastic array of family-friendly activities. Adults and children can enjoy the family-friendly wonderland and capture memories with animals around the world.\n\nThe zoo has engaging exhibits for families, such as Tiger Trek and Lemur Forest Adventure, which provide immersive learning experiences. For breathtaking views, the sky safari cable car offers a gorgeous view of the Harbour and also transports you around the zoo. When you are around with the family, kids enjoy the popular wild rope adventure and animal encounter shows. Enjoy every aspect of Taronga Zoo by traveling to the destination with Perth Taxi service.",
  },
  {
    name: "Luna Park Sydney",
    image: "https://silvertaxiservicesydney.com/wp-content/uploads/2023/10/luna-park-sydney-silver-taxi-service-sydney.jpg",
    imageLeft: true,
    text: "The iconic amusement park assures you endless family-friendly fun. The carnival games, thrilling rides, and lively entertainment are exclusive entertainment options for the family. Get to Luna Park on time by booking cabs with Perth Taxi service. Our app is an excellent feature that helps in the prompt booking of taxis for heading toward family-friendly activities. The smiling face keeps you lively and uplifts your spirits. The charm and stunning waterfront views provide an entertaining and unforgettable day for the family.\n\nPerth Taxi service is one of the top taxi services with experienced, skilled, and efficient drivers. The Perth Taxi service makes sure to offer a comfortable and safe journey for you and your family. Book Perth Taxi services for family-friendly activities to be enjoyed in Sydney.",
  },
];

export default function FamilyActivitiesBlogPage() {
  return (
    <>
      <main className="max-w-4xl mx-auto px-4 md:px-8 py-10">
        {/* Hero image grid */}
        <div className="flex gap-0 mb-6">
          <div className="w-3/4 grid grid-cols-2 grid-rows-2 gap-0">
            {[
              { src: "https://silvertaxiservicesydney.com/wp-content/uploads/2023/10/opera-house-silver-taxi-service-sydney.jpg", label: "Opera House" },
              { src: "https://silvertaxiservicesydney.com/wp-content/uploads/2023/10/luna-park-sydney-silver-taxi-service-sydney.jpg", label: "Luna Park Sydney" },
              { src: "https://silvertaxiservicesydney.com/wp-content/uploads/2023/10/olympic-park-silver-taxi-service-sydney.jpg", label: "Olympic Park" },
              { src: "https://silvertaxiservicesydney.com/wp-content/uploads/2023/10/taronga-zoo-sydney-silver-taxi-service-sydney.jpg", label: "Taronga Zoo Sydney" },
            ].map((item) => (
              <div key={item.label} className="relative overflow-hidden" style={{ height: "160px" }}>
                <img
                  src={item.src}
                  alt={item.label}
                  className="w-full h-full object-cover"
                  onError={(e) => { e.currentTarget.src = `https://placehold.co/400x160/cccccc/666666?text=${encodeURIComponent(item.label)}`; }}
                />
                <span className="absolute bottom-0 left-0 bg-black/50 text-white text-xs px-2 py-1">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
          {/* Thumbnail sidebar */}
          <div className="w-1/4">
            <img
              src="https://silvertaxiservicesydney.com/wp-content/uploads/2023/10/book-a-taxi-for-family-friendly-activities-with-silver-taxi-service-1.jpg"
              alt="Book a Taxi for Family Friendly Activities"
              className="w-full h-full object-cover"
              style={{ maxHeight: "320px" }}
              onError={(e) => { e.currentTarget.src = "https://placehold.co/250x320/eeeeee/888888?text=Thumbnail"; }}
            />
          </div>
        </div>

        {/* Title & intro */}
        <h1 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
          Book a Taxi for Family-Friendly Activities with Perth Taxi Service
        </h1>
        <p className="text-sm text-gray-600 leading-relaxed mb-8">
         Perth is a place for boundless entertainment, not just for individual travelers but for the whole family. Glimpse through our guide about family-friendly activities enjoyed by booking Perth Taxi services.
        </p>

        {/* Attraction sections */}
        <div className="flex flex-col gap-6">
          {attractions.map((a) => (
            <div
              key={a.name}
              className="border border-gray-200 p-5 flex flex-col md:flex-row gap-5"
            >
              {a.imageLeft && (
                <img
                  src={a.image}
                  alt={a.name}
                  className="w-full md:w-[240px] flex-shrink-0 object-cover"
                  style={{ maxHeight: "200px" }}
                  onError={(e) => { e.currentTarget.src = `https://placehold.co/240x200/dddddd/888888?text=${encodeURIComponent(a.name)}`; }}
                />
              )}
              <div className="flex-1">
                <h2 className="text-base font-bold text-gray-900 mb-2">{a.name}</h2>
                {a.text.split("\n\n").map((para, i) => (
                  <p key={i} className="text-sm text-gray-600 leading-relaxed mb-2">{para}</p>
                ))}
              </div>
              {!a.imageLeft && (
                <img
                  src={a.image}
                  alt={a.name}
                  className="w-full md:w-[240px] flex-shrink-0 object-cover"
                  style={{ maxHeight: "200px" }}
                  onError={(e) => { e.currentTarget.src = `https://placehold.co/240x200/dddddd/888888?text=${encodeURIComponent(a.name)}`; }}
                />
              )}
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
}