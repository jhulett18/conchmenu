"use client";

import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";

interface SuccessViewProps {
  slug: string;
  businessName: string;
  onReset: () => void;
}

export default function SuccessView({ slug, businessName, onReset }: SuccessViewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [copied, setCopied] = useState(false);
  const [menuUrl, setMenuUrl] = useState("");

  useEffect(() => {
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    const url = `${origin}/m/${slug}`;
    setMenuUrl(url);

    if (canvasRef.current) {
      QRCode.toCanvas(canvasRef.current, url, {
        width: 200,
        margin: 2,
        color: {
          dark: "#1A1A2E",
          light: "#FFFFFF",
        },
      });
    }
  }, [slug]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(menuUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const input = document.createElement("input");
      input.value = menuUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const downloadQR = () => {
    if (!canvasRef.current) return;
    const link = document.createElement("a");
    link.download = `${slug}-qr-code.png`;
    link.href = canvasRef.current.toDataURL("image/png");
    link.click();
  };

  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-lg mx-auto px-4 sm:px-6 text-center">
        {/* Success animation */}
        <div className="animate-fade-up mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-teal/10 mb-6">
            <svg className="w-10 h-10 text-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2
            className="text-3xl sm:text-4xl font-extrabold text-midnight tracking-tight"
            style={{ fontFamily: "var(--font-outfit)" }}
          >
            You&apos;re live!
          </h2>
          <p className="mt-2 text-midnight/50 text-lg">
            <strong className="text-midnight">{businessName}</strong>&apos;s specials page is ready to share.
          </p>
        </div>

        <div className="animate-fade-up delay-200 bg-white rounded-3xl border border-midnight/5 shadow-xl shadow-midnight/[0.03] p-6 sm:p-8 space-y-6">
          {/* Shareable Link */}
          <div>
            <label className="block text-xs font-bold text-midnight/40 uppercase tracking-wider mb-2">
              Shareable Link
            </label>
            <div className="flex items-center gap-2 bg-sand/50 border border-midnight/10 rounded-xl p-1.5">
              <span className="flex-1 text-sm text-midnight truncate pl-3 text-left font-mono">
                {menuUrl || `/m/${slug}`}
              </span>
              <button
                onClick={copyLink}
                className={`shrink-0 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  copied
                    ? "bg-teal text-white"
                    : "bg-midnight text-white hover:bg-midnight/80"
                }`}
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
          </div>

          {/* QR Code */}
          <div>
            <label className="block text-xs font-bold text-midnight/40 uppercase tracking-wider mb-3">
              QR Code
            </label>
            <div className="flex flex-col items-center gap-4">
              <div className="bg-white p-3 rounded-2xl border border-midnight/5 shadow-sm">
                <canvas ref={canvasRef} />
              </div>
              <button
                onClick={downloadQR}
                className="inline-flex items-center gap-2 text-sm font-semibold text-teal hover:text-teal-dark transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                </svg>
                Download QR Code
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3 pt-2">
            <a
              href={`/m/${slug}`}
              className="w-full py-3.5 rounded-xl text-sm font-bold text-white bg-coral hover:bg-coral-dark transition-colors shadow-md shadow-coral/20 text-center block"
            >
              View Your Page
            </a>
            <button
              onClick={onReset}
              className="w-full py-3.5 rounded-xl text-sm font-semibold text-midnight/50 hover:text-midnight bg-midnight/5 hover:bg-midnight/10 transition-colors text-center"
            >
              Create Another
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
