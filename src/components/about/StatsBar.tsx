export default function StatsBar() {
  const stats = [
    {
      value: "10",
      label: "Years In Service",
      icon: (
        <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 17l-3-3m0 0l3-3m-3 3h12M3 7h18" />
          <rect x="3" y="3" width="18" height="18" rx="2" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      value: "24",
      label: "Hours service",
      icon: (
        <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 3" />
          <text x="7" y="14" fontSize="6" fill="currentColor" stroke="none" fontWeight="bold">24</text>
        </svg>
      ),
    },
    {
      value: "5",
      label: "Star rating",
      icon: (
        <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ),
    },
    {
      value: "35",
      label: "Suburbs Covered",
      icon: (
        <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <rect x="2" y="7" width="20" height="14" rx="1" strokeLinecap="round" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2M9 12h6M9 16h6" />
        </svg>
      ),
    },
  ];
 
  return (
    <section className="bg-[#f4f4f4] py-12 px-4 md:px-8 lg:px-16">
      <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col items-center gap-2">
            {s.icon}
            <span className="text-3xl font-bold text-gray-900">{s.value}</span>
            <span className="text-sm text-gray-600">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}