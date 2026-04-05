import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-warm-white/80 border-b border-midnight/5">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-2xl" role="img" aria-label="conch shell">
            🐚
          </span>
          <span
            className="text-xl font-extrabold tracking-tight text-midnight"
            style={{ fontFamily: "var(--font-outfit)" }}
          >
            Conc<span className="text-coral">Menu</span>
          </span>
        </Link>
        <a
          href="#create"
          className="text-sm font-semibold text-white bg-coral hover:bg-coral-dark px-5 py-2 rounded-full transition-colors duration-200 shadow-sm hover:shadow-md"
        >
          Publish Specials — Free
        </a>
      </div>
    </nav>
  );
}
