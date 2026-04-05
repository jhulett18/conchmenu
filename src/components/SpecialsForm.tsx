"use client";

import { useState } from "react";
import { COLOR_THEMES } from "@/types";
import type { Special, MenuData } from "@/types";
import SuccessView from "./SuccessView";

function emptySpecial(): Special {
  return { name: "", description: "", price: "" };
}

export default function SpecialsForm() {
  const [businessName, setBusinessName] = useState("");
  const [tagline, setTagline] = useState("");
  const [specials, setSpecials] = useState<Special[]>([
    emptySpecial(),
    emptySpecial(),
    emptySpecial(),
  ]);
  const [colorTheme, setColorTheme] = useState("coral");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successSlug, setSuccessSlug] = useState<string | null>(null);

  const updateSpecial = (index: number, field: keyof Special, value: string) => {
    setSpecials((prev) =>
      prev.map((s, i) => (i === index ? { ...s, [field]: value } : s))
    );
  };

  const addSpecial = () => {
    setSpecials((prev) => [...prev, emptySpecial()]);
  };

  const removeSpecial = (index: number) => {
    if (specials.length <= 1) return;
    setSpecials((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!businessName.trim()) {
      setError("Please enter your business name.");
      return;
    }

    const validSpecials = specials.filter((s) => s.name.trim() && s.price.trim());
    if (validSpecials.length === 0) {
      setError("Add at least one special with a name and price.");
      return;
    }

    const payload: MenuData = {
      businessName: businessName.trim(),
      tagline: tagline.trim(),
      specials: validSpecials.map((s) => ({
        name: s.name.trim(),
        description: s.description.trim(),
        price: s.price.trim(),
      })),
      colorTheme,
    };

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/menus", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      const data = await res.json();
      setSuccessSlug(data.slug);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (successSlug) {
    return (
      <SuccessView
        slug={successSlug}
        businessName={businessName}
        onReset={() => {
          setSuccessSlug(null);
          setBusinessName("");
          setTagline("");
          setSpecials([emptySpecial(), emptySpecial(), emptySpecial()]);
          setColorTheme("coral");
        }}
      />
    );
  }

  return (
    <section id="create" className="py-20 sm:py-28 scroll-mt-20">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2
            className="text-3xl sm:text-4xl font-extrabold text-midnight tracking-tight"
            style={{ fontFamily: "var(--font-outfit)" }}
          >
            Create your specials page
          </h2>
          <p className="mt-3 text-midnight/50 text-lg">
            Fill in the details and publish in seconds.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl border border-midnight/5 shadow-xl shadow-midnight/[0.03] p-6 sm:p-10 space-y-8"
        >
          {/* Business Info */}
          <div className="space-y-4">
            <div>
              <label
                htmlFor="businessName"
                className="block text-sm font-semibold text-midnight mb-1.5"
              >
                Business Name <span className="text-coral">*</span>
              </label>
              <input
                id="businessName"
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="e.g. Captain Jack\u2019s Fish Tacos"
                className="w-full px-4 py-3 bg-sand/50 border border-midnight/10 rounded-xl text-midnight placeholder:text-midnight/30 focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent transition-shadow"
              />
            </div>
            <div>
              <label
                htmlFor="tagline"
                className="block text-sm font-semibold text-midnight mb-1.5"
              >
                Tagline{" "}
                <span className="text-midnight/30 font-normal">(optional)</span>
              </label>
              <input
                id="tagline"
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                placeholder="e.g. Fresh catch, daily specials"
                className="w-full px-4 py-3 bg-sand/50 border border-midnight/10 rounded-xl text-midnight placeholder:text-midnight/30 focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent transition-shadow"
              />
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-dashed border-midnight/10" />

          {/* Specials */}
          <div>
            <h3 className="text-sm font-semibold text-midnight mb-4">
              Today&apos;s Specials <span className="text-coral">*</span>
            </h3>
            <div className="space-y-4">
              {specials.map((special, index) => (
                <div
                  key={index}
                  className="relative bg-sand/30 border border-midnight/5 rounded-2xl p-4 sm:p-5 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-midnight/25 uppercase tracking-wider">
                      Special #{index + 1}
                    </span>
                    {specials.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeSpecial(index)}
                        className="text-midnight/25 hover:text-coral transition-colors p-1"
                        aria-label={`Remove special ${index + 1}`}
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    )}
                  </div>
                  <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
                    <input
                      type="text"
                      value={special.name}
                      onChange={(e) => updateSpecial(index, "name", e.target.value)}
                      placeholder="Dish name"
                      aria-label={`Special ${index + 1} name`}
                      className="w-full px-3.5 py-2.5 bg-white border border-midnight/10 rounded-lg text-midnight placeholder:text-midnight/30 focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent text-sm"
                    />
                    <input
                      type="text"
                      value={special.price}
                      onChange={(e) => updateSpecial(index, "price", e.target.value)}
                      placeholder="$0.00"
                      aria-label={`Special ${index + 1} price`}
                      className="w-full sm:w-28 px-3.5 py-2.5 bg-white border border-midnight/10 rounded-lg text-midnight placeholder:text-midnight/30 focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent text-sm"
                    />
                  </div>
                  <input
                    type="text"
                    value={special.description}
                    onChange={(e) =>
                      updateSpecial(index, "description", e.target.value)
                    }
                    placeholder="Brief description (optional)"
                    aria-label={`Special ${index + 1} description`}
                    className="w-full px-3.5 py-2.5 bg-white border border-midnight/10 rounded-lg text-midnight placeholder:text-midnight/30 focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent text-sm"
                  />
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={addSpecial}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal hover:text-teal-dark transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
              Add another special
            </button>
          </div>

          {/* Divider */}
          <div className="border-t border-dashed border-midnight/10" />

          {/* Color Theme */}
          <div>
            <h3 className="text-sm font-semibold text-midnight mb-4">
              Color Theme
            </h3>
            <div className="flex flex-wrap gap-3">
              {Object.entries(COLOR_THEMES).map(([key, theme]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setColorTheme(key)}
                  className={`relative flex items-center gap-2.5 px-4 py-2.5 rounded-xl border-2 transition-all duration-200 ${
                    colorTheme === key
                      ? "border-midnight shadow-md scale-[1.02]"
                      : "border-midnight/10 hover:border-midnight/25"
                  }`}
                  aria-label={`Select ${theme.name} theme`}
                  aria-pressed={colorTheme === key}
                >
                  <span className="flex gap-1">
                    <span
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: theme.primary }}
                    />
                    <span
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: theme.accent }}
                    />
                  </span>
                  <span className="text-xs font-semibold text-midnight/70">
                    {theme.name}
                  </span>
                  {colorTheme === key && (
                    <svg
                      className="w-3.5 h-3.5 text-teal absolute -top-1.5 -right-1.5 bg-white rounded-full"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="bg-coral/5 border border-coral/20 text-coral rounded-xl px-4 py-3 text-sm font-medium" role="alert">
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 rounded-2xl text-base font-bold text-white bg-coral hover:bg-coral-dark disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 shadow-lg shadow-coral/20 hover:shadow-xl hover:shadow-coral/30"
          >
            {isSubmitting ? (
              <span className="inline-flex items-center gap-2">
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Publishing...
              </span>
            ) : (
              "Publish Specials"
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
