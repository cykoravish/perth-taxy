"use client"
export default function HappyCustomers() {
  const reviews = [
    {
      text: "So far the best taxi service i have used in Sydney, would recommend to everyone who has or haven't used these silver service cabs/ taxi in Sydney City.",
      name: "Vanissa",
      avatar: "/images/reviews/review-1.webp",
    },
    {
      text: "Professional, just relaxing from pick up to drop-off. Our driver, arrived ahead of time and was so helpful. highly Recommend taxi sydney , Great service.",
      name: "George",
    avatar: "/images/reviews/review-2.webp",
    },
    {
      text: "My colleagues at work recommended to use this silver taxi service for my work travel in Sydney for often very early and late night pick ups to airport. Exceptional service. Never delayed.",
      name: "St Adams",
      avatar: "/images/reviews/review-3.webp",
    },
  ];
 
  return (
    <section className="bg-white py-14 px-4 md:px-8 lg:px-16">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-center text-xl md:text-2xl font-bold text-gray-900 mb-8">
          Happy Customers!
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {reviews.map((r) => (
            <div
              key={r.name}
              className="border border-gray-200 p-5 flex flex-col justify-between gap-5 hover:shadow-md transition-shadow duration-300"
            >
              <p className="text-sm text-gray-600 leading-relaxed">{r.text}</p>
              <div className="flex items-center gap-3">
                <img
                  src={r.avatar}
                  alt={r.name}
                  className="w-10 h-10 rounded-full object-cover"
                  onError={(e) => { e.currentTarget.src = `https://placehold.co/40x40/cccccc/666666?text=${r.name[0]}`; }}
                />
                <span className="text-sm font-medium text-gray-800">{r.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}