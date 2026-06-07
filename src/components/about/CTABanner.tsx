export default function CTABanner() {
  return (
    <section className="bg-[#4a4f55] py-10 px-4 text-center">
      <div className="flex flex-col items-center gap-5">
        <div className="flex items-center gap-3">
          <svg
            className="w-8 h-8 text-blue-400"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
          </svg>
          <p className="text-white text-base md:text-lg font-medium">
            Looking For A Perth Taxi? Then Call Us Now. Free Fare Estimate
          </p>
        </div>
        <a
          href="tel:0412412961"
          className="inline-flex items-center gap-2 bg-[#69727d] hover:bg-[#555e68] text-white text-sm font-semibold px-6 py-2.5 transition-colors duration-200"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.39 21 3 13.61 3 4.5a1 1 0 011-1H7.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.24 1.01l-2.21 2.2z" />
          </svg>
          Call 0412 412 961
        </a>
      </div>
    </section>
  );
}
