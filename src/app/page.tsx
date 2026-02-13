"use client";

import { useState } from "react";
import { THEMES, type ThemeKey } from "@/themes";

const TO = "Tanvi";
const FROM = "Gobind";
const MESSAGE = "<3";

export default function Home() {
  const [picked, setPicked] = useState<ThemeKey | null>(null);

  if (picked) {
    const ThemeComponent = THEMES[picked];
    return <ThemeComponent toName={TO} fromName={FROM} message={MESSAGE} />;
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#faf5f5] px-6">
      {/* Ambient blurs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-gradient-to-b from-rose-200/30 to-transparent blur-[100px]" />
        <div className="absolute -bottom-20 -left-40 h-[400px] w-[400px] rounded-full bg-pink-100/40 blur-[80px]" />
        <div className="absolute -bottom-20 -right-40 h-[400px] w-[400px] rounded-full bg-rose-100/30 blur-[80px]" />
      </div>

      {/* Floating hearts */}
      <div className="pointer-events-none absolute inset-0">
        {[...Array(5)].map((_, i) => (
          <span
            key={i}
            className="floating-heart absolute text-rose-300/30"
            style={{
              left: `${15 + i * 16}%`,
              animationDelay: `${i * 2.4}s`,
              fontSize: `${12 + (i % 3) * 5}px`,
            }}
          >
            &hearts;
          </span>
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Badge */}
        <div className="fade-in-up mb-6 inline-flex items-center gap-1.5 rounded-full border border-rose-200/60 bg-white/70 px-3.5 py-1.5 text-xs font-medium text-rose-600 shadow-sm backdrop-blur-sm">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-rose-400" />
          Someone special sent you this
        </div>

        <h1 className="fade-in-up stagger-1 text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
          Hey {TO},{" "}
          <span className="bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 bg-clip-text text-transparent">
            you have a Valentine
          </span>
        </h1>

        <p className="fade-in-up stagger-2 mt-4 max-w-sm text-base text-neutral-500">
          Pick a vibe to open it.
        </p>

        {/* Theme picker */}
        <div className="fade-in-up stagger-3 mt-10 grid w-full max-w-md grid-cols-2 gap-4">
          <button
            onClick={() => setPicked("cat")}
            className="group relative overflow-hidden rounded-2xl border-2 border-transparent bg-gradient-to-br from-rose-100 via-pink-50 to-rose-50 p-6 text-left transition-all hover:border-rose-300 hover:shadow-lg hover:shadow-rose-500/10 sm:p-8"
          >
            <span className="text-4xl">🐱</span>
            <h3 className="mt-3 text-lg font-semibold text-neutral-900">Cat</h3>
            <p className="mt-1 text-xs text-neutral-500">
              Open an envelope to find a secret letter
            </p>
            <div className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-rose-500 opacity-0 transition-opacity group-hover:opacity-100">
              Choose
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </div>
            <div className="pointer-events-none absolute -bottom-4 -right-4 text-7xl opacity-[0.07] transition-transform group-hover:scale-110">🐱</div>
          </button>

          <button
            onClick={() => setPicked("bear")}
            className="group relative overflow-hidden rounded-2xl border-2 border-transparent bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 p-6 text-left transition-all hover:border-amber-300 hover:shadow-lg hover:shadow-amber-500/10 sm:p-8"
          >
            <span className="text-4xl">🐻</span>
            <h3 className="mt-3 text-lg font-semibold text-neutral-900">Bear</h3>
            <p className="mt-1 text-xs text-neutral-500">
              Will you say yes? (The button won&apos;t take no)
            </p>
            <div className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-amber-600 opacity-0 transition-opacity group-hover:opacity-100">
              Choose
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </div>
            <div className="pointer-events-none absolute -bottom-4 -right-4 text-7xl opacity-[0.07] transition-transform group-hover:scale-110">🐻</div>
          </button>
        </div>
      </div>
    </div>
  );
}
