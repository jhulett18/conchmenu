import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import SpecialsForm from "@/components/SpecialsForm";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />

        {/* Social Proof Strip */}
        <section className="py-6 border-y border-midnight/5 bg-midnight/[0.015]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <p className="text-center text-sm text-midnight/40 font-medium tracking-wide">
              Trusted by restaurants and food trucks across South Florida &middot; Miami &middot; Fort Lauderdale &middot; West Palm Beach
            </p>
          </div>
        </section>

        <Features />

        {/* Urgency / Value Reinforcement */}
        <section className="pb-12 sm:pb-16">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
            <p
              className="text-2xl sm:text-3xl font-extrabold text-midnight tracking-tight"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              Your customers are searching for today&apos;s specials right now.
            </p>
            <p className="mt-3 text-midnight/50 text-base">
              Give them a page that&apos;s always up to date — not a story that vanished 20 hours ago.
            </p>
          </div>
        </section>

        <SpecialsForm />
      </main>
      <footer className="py-8 text-center border-t border-midnight/5">
        <p className="text-xs text-midnight/30">
          &copy; {new Date().getFullYear()} ConcMenu. Built for South Florida restaurants, food trucks, and cafes.
        </p>
      </footer>
    </>
  );
}
