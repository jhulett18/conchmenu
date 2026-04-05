const features = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    title: "Live in 60 Seconds",
    description:
      "Type today's specials, hit publish, done. Your page is live and ready to share before the lunch rush hits.",
    accent: "coral",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m9.07-9.07l4.5-4.5a4.5 4.5 0 016.364 6.364l-1.757 1.757" />
      </svg>
    ),
    title: "One Link, Every Customer",
    description:
      "Get a clean URL that works everywhere — text it, post it on Instagram, drop it in Google Maps. Customers see your specials 24/7, not just for 24 hours.",
    accent: "teal",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 013.75 9.375v-4.5zM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 01-1.125-1.125v-4.5zM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0113.5 9.375v-4.5z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 6.75h.75v.75h-.75v-.75zM6.75 16.5h.75v.75h-.75v-.75zM16.5 6.75h.75v.75h-.75v-.75zM13.5 13.5h.75v.75h-.75v-.75zM13.5 19.5h.75v.75h-.75v-.75zM19.5 13.5h.75v.75h-.75v-.75zM19.5 19.5h.75v.75h-.75v-.75zM16.5 16.5h.75v.75h-.75v-.75z" />
      </svg>
    ),
    title: "Print a QR, Fill More Seats",
    description:
      "Download a QR code and tape it to your counter, window, or menu board. Customers scan it and see exactly what's fresh today.",
    accent: "amber",
  },
];

const accentMap: Record<string, { bg: string; text: string }> = {
  coral: { bg: "bg-coral/10", text: "text-coral" },
  teal: { bg: "bg-teal/10", text: "text-teal" },
  amber: { bg: "bg-amber-100", text: "text-amber-600" },
};

export default function Features() {
  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2
            className="text-3xl sm:text-4xl font-extrabold text-midnight tracking-tight"
            style={{ fontFamily: "var(--font-outfit)" }}
          >
            Simpler than posting a story
          </h2>
          <p className="mt-3 text-midnight/50 text-lg">
            Three steps. Zero tech skills needed. Your specials page is permanent.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {features.map((feature, i) => {
            const colors = accentMap[feature.accent];
            return (
              <div
                key={i}
                className="group relative bg-white rounded-2xl p-8 border border-midnight/5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${colors.bg} ${colors.text} mb-5`}
                >
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-midnight mb-2">
                  {feature.title}
                </h3>
                <p className="text-midnight/55 leading-relaxed text-[15px]">
                  {feature.description}
                </p>
                <div className="absolute top-6 right-6 text-5xl font-black text-midnight/[0.03]">
                  {i + 1}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
