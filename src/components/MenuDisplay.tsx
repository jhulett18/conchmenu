"use client";

import { COLOR_THEMES } from "@/types";
import type { MenuResponse } from "@/types";
import Link from "next/link";

interface MenuDisplayProps {
  menu: MenuResponse;
}

export default function MenuDisplay({ menu }: MenuDisplayProps) {
  const theme = COLOR_THEMES[menu.colorTheme] || COLOR_THEMES.coral;

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const isDark = menu.colorTheme === "midnight";

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: theme.bg, color: theme.text }}
    >
      {/* Header */}
      <header className="pt-8 pb-6 px-4 sm:px-6 text-center">
        <div className="max-w-lg mx-auto">
          {/* Decorative accent line */}
          <div
            className="w-12 h-1 rounded-full mx-auto mb-6"
            style={{ backgroundColor: theme.primary }}
          />

          <h1
            className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight"
            style={{ fontFamily: "var(--font-outfit)", color: theme.text }}
          >
            {menu.businessName}
          </h1>

          {menu.tagline && (
            <p
              className="mt-2 text-base sm:text-lg"
              style={{ color: isDark ? `${theme.text}99` : `${theme.text}88` }}
            >
              {menu.tagline}
            </p>
          )}

          <div className="mt-5 flex items-center justify-center gap-2">
            <div
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full"
              style={{
                backgroundColor: isDark ? "rgba(255,255,255,0.08)" : `${theme.primary}15`,
                color: theme.primary,
              }}
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M5.75 2a.75.75 0 01.75.75V4h7V2.75a.75.75 0 011.5 0V4h.25A2.75 2.75 0 0118 6.75v8.5A2.75 2.75 0 0115.25 18H4.75A2.75 2.75 0 012 15.25v-8.5A2.75 2.75 0 014.75 4H5V2.75A.75.75 0 015.75 2zm-1 5.5c-.69 0-1.25.56-1.25 1.25v6.5c0 .69.56 1.25 1.25 1.25h10.5c.69 0 1.25-.56 1.25-1.25v-6.5c0-.69-.56-1.25-1.25-1.25H4.75z"
                  clipRule="evenodd"
                />
              </svg>
              Today&apos;s Specials
            </div>
          </div>
          <p
            className="mt-2 text-xs"
            style={{ color: isDark ? `${theme.text}60` : `${theme.text}55` }}
          >
            {today}
          </p>
        </div>
      </header>

      {/* Specials List */}
      <main className="flex-1 px-4 sm:px-6 pb-8">
        <div className="max-w-lg mx-auto space-y-3">
          {menu.specials.map((special, i) => (
            <div
              key={i}
              className="relative rounded-2xl p-5 transition-all duration-200"
              style={{
                backgroundColor: isDark ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.8)",
                borderWidth: "1px",
                borderColor: isDark ? "rgba(255,255,255,0.08)" : `${theme.text}08`,
                backdropFilter: "blur(8px)",
              }}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-bold leading-snug">
                    {special.name}
                  </h3>
                  {special.description && (
                    <p
                      className="mt-1 text-sm leading-relaxed"
                      style={{
                        color: isDark ? `${theme.text}80` : `${theme.text}70`,
                      }}
                    >
                      {special.description}
                    </p>
                  )}
                </div>
                <span
                  className="shrink-0 text-base font-extrabold tabular-nums"
                  style={{ color: theme.primary }}
                >
                  {special.price}
                </span>
              </div>
              {/* Decorative dot */}
              <div
                className="absolute top-5 -left-1.5 w-3 h-3 rounded-full"
                style={{
                  backgroundColor: theme.accent,
                  opacity: 0.5,
                }}
              />
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer
        className="py-6 px-4 text-center border-t"
        style={{
          borderColor: isDark ? "rgba(255,255,255,0.06)" : `${theme.text}08`,
        }}
      >
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium transition-opacity hover:opacity-80"
          style={{ color: isDark ? `${theme.text}50` : `${theme.text}40` }}
        >
          <span>🐚</span>
          Powered by ConcMenu
        </Link>
      </footer>
    </div>
  );
}
