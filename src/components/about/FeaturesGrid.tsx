export default function FeaturesGrid() {
  const features = [
    "24 Hour Services",
    "Airport & Cruise Transfers",
    "Baby Seat & Wheelchair",
    "Free Quotations",
    "Reliable & Ontime",
    "Hassle Free Booking",
  ];
 
  return (
    <section className="py-10 px-4 md:px-8 lg:px-16 bg-white border-t border-gray-100">
      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4">
        {features.map((f) => (
          <div key={f} className="flex items-center gap-2 text-sm text-gray-700">
            <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" />
            </svg>
            {f}
          </div>
        ))}
      </div>
    </section>
  );
}