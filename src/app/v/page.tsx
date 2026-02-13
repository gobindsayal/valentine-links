"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { THEMES, isThemeKey } from "@/themes";

const MAX_NAME = 30;
const MAX_MSG = 200;

function clamp(value: string, max: number): string {
  return value.slice(0, max);
}

function ValentineView() {
  const searchParams = useSearchParams();

  const themeParam = searchParams.get("theme") ?? "";
  const to = searchParams.get("to") ?? "";
  const from = searchParams.get("from") ?? "";
  const msg = searchParams.get("msg") ?? "";

  if (!isThemeKey(themeParam) || !to || !from || !msg) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-rose-50 to-pink-100 px-4">
        <div className="max-w-sm rounded-2xl bg-white/80 p-8 text-center shadow-lg backdrop-blur-sm">
          <span className="text-5xl">💌</span>
          <h1 className="mt-4 text-xl font-bold text-rose-900">
            This Valentine link isn&apos;t valid
          </h1>
          <p className="mt-2 text-rose-600">
            It might be missing some details. Try creating a new one!
          </p>
          <a
            href="/create"
            className="mt-6 inline-block rounded-xl bg-rose-600 px-6 py-2.5 font-semibold text-white transition-colors hover:bg-rose-700"
          >
            Create a Valentine
          </a>
        </div>
      </div>
    );
  }

  const ThemeComponent = THEMES[themeParam];

  return (
    <ThemeComponent
      toName={clamp(to, MAX_NAME)}
      fromName={clamp(from, MAX_NAME)}
      message={clamp(msg, MAX_MSG)}
    />
  );
}

export default function ValentinePage() {
  return (
    <Suspense>
      <ValentineView />
    </Suspense>
  );
}
