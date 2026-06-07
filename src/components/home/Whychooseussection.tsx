export default function WhyChooseUsSection() {
  const features = [
    {
      title: "Vehicles of a High Standard",
      icon: "/images/home/icons/highStandard.webp",
    },
    {
      title: "Premium Services",
      icon: "/images/home/icons/premium-car.webp",
    },
    {
      title: "Reliable Transfers",
      icon: "/images/home/icons/dependable.webp",
    },
    {
      title: "Available 24/7",
      icon: "/images/home/icons/24-hours.webp",
    },
  ];

  return (
    <section
      className="relative py-16 px-4 md:px-8 lg:px-16 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/images/home/whyChooseUsBg.webp')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 max-w-5xl mx-auto">
        <h2 className="text-center text-white text-xl md:text-2xl font-semibold mb-10">
          Why Choose Us | Perth Taxi Service
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <div
              key={i}
              className="bg-white flex flex-col items-center justify-center text-center px-4 py-8 gap-4 hover:shadow-lg transition-shadow duration-300 group"
            >
              <div className="text-gray-700 group-hover:text-[#69727d] transition-colors duration-300">
                {/* {f.icon} */}
                <img src={f.icon} alt="cars" width={40} className="" />
              </div>
              <p className="text-sm font-medium text-gray-800">{f.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
