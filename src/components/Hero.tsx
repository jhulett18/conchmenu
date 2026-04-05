export default function Hero() {
  return (
    <section className="relative mesh-gradient overflow-hidden">
      {/* Decorative floating shapes */}
      <div className="absolute top-12 left-8 w-24 h-24 bg-coral/10 rounded-full blur-2xl" />
      <div className="absolute bottom-20 right-12 w-32 h-32 bg-teal/10 rounded-full blur-2xl" />
      <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-amber-300/10 rounded-full blur-xl" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 pt-20 pb-24 sm:pt-28 sm:pb-32 text-center">
        <div className="animate-fade-up">
          <span className="inline-block text-sm font-semibold text-teal bg-teal/10 px-4 py-1.5 rounded-full mb-6 tracking-wide uppercase">
            100% Free &middot; No signup &middot; Live in 60 seconds
          </span>
        </div>

        <h1
          className="animate-fade-up delay-100 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-midnight leading-[1.08] tracking-tight max-w-3xl mx-auto"
          style={{ fontFamily: "var(--font-outfit)" }}
        >
          Stop losing specials
          <br />
          <span className="text-coral">to disappearing stories.</span>
        </h1>

        <p className="animate-fade-up delay-200 mt-6 text-lg sm:text-xl text-midnight/60 max-w-xl mx-auto leading-relaxed">
          Publish your daily specials on a permanent, shareable page — with a
          QR code for your counter. No app to download. No account to create.
        </p>

        <div className="animate-fade-up delay-300 mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#create"
            className="group inline-flex items-center gap-2 text-base font-bold text-white bg-coral hover:bg-coral-dark px-8 py-4 rounded-full transition-all duration-200 shadow-lg shadow-coral/25 hover:shadow-xl hover:shadow-coral/30 hover:-translate-y-0.5"
          >
            Publish Your Specials — Free
            <svg
              className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
          <span className="text-sm text-midnight/40">Takes less than 60 seconds — seriously</span>
        </div>
      </div>
    </section>
  );
}
