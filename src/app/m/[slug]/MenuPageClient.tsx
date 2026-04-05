"use client";

import { useEffect, useState } from "react";
import MenuDisplay from "@/components/MenuDisplay";
import type { MenuResponse } from "@/types";
import Link from "next/link";

interface MenuPageClientProps {
  slug: string;
}

export default function MenuPageClient({ slug }: MenuPageClientProps) {
  const [menu, setMenu] = useState<MenuResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMenu() {
      try {
        const res = await fetch(`/api/menus/${slug}`);
        if (!res.ok) {
          if (res.status === 404) {
            setError("This menu was not found. It may have expired or the link is incorrect.");
          } else {
            setError("Something went wrong loading this menu. Please try again.");
          }
          return;
        }
        const data = await res.json();
        setMenu(data);
      } catch {
        setError("Could not connect to the server. Please check your connection.");
      } finally {
        setLoading(false);
      }
    }

    fetchMenu();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-warm-white">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 mb-4">
            <svg className="w-8 h-8 text-coral animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
          </div>
          <p className="text-sm text-midnight/40 font-medium">Loading menu...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-warm-white px-4">
        <div className="text-center max-w-sm">
          <div className="text-5xl mb-4">🐚</div>
          <h1
            className="text-2xl font-extrabold text-midnight mb-2"
            style={{ fontFamily: "var(--font-outfit)" }}
          >
            Menu not found
          </h1>
          <p className="text-midnight/50 text-sm mb-6">{error}</p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-coral hover:bg-coral-dark px-6 py-3 rounded-full transition-colors"
          >
            Create Your Own
          </Link>
        </div>
      </div>
    );
  }

  if (!menu) return null;

  return <MenuDisplay menu={menu} />;
}
