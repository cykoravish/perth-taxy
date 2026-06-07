"use client";
export default function AboutContentSection() {
  return (
    <section className="py-10 px-4 md:px-8 lg:px-16 bg-white">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-10 items-start">
        {/* Left text */}
        <div className="flex-1">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">
            We At Perth Taxi
          </h2>
          <div className="flex flex-col gap-3 text-sm text-gray-600 leading-relaxed">
            <p>
              Our company provides special luxury cab services to those visiting
              from or going to Perth Airport.
            </p>
            <p>
              Perth airport taxi services have confirmed confidence in our
              service because of the various services offered at very low and
              affordable fares.
            </p>
            <p>
              If you are seeking a taxi to Perth Airport or from Perth Airport,
              our Perth Taxi services will definitely help you reach your
              destination.
            </p>
            <p>
              Perth Taxi Service has earned its name because of hard work and
              dedication. Customer Satisfaction is our investment to carry this
              business for the long term.
            </p>
          </div>
        </div>

        {/* Right car images */}
        <div className="w-full md:w-[320px] flex-shrink-0 flex flex-col gap-3">
          {[
            "/images/fleet/sedan-1.webp",
            "/images/fleet/maxi7-1.webp",
            "/images/fleet/maxi12-1.webp",
          ].map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`Fleet car ${i + 1}`}
              className="w-full object-contain"
              onError={(e) => {
                e.currentTarget.src = `https://placehold.co/320x100/eeeeee/999999?text=Car+${i + 1}`;
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
