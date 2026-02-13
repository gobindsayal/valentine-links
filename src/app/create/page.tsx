"use client";

import { useState } from "react";
import Link from "next/link";
import { THEME_KEYS, type ThemeKey } from "@/themes";

const MAX_NAME = 30;
const MAX_MSG = 200;

const THEME_META: Record<
  ThemeKey,
  { label: string; emoji: string; desc: string; gradient: string; tag: string }
> = {
  cat: {
    label: "Cat",
    emoji: "🐱",
    desc: "Envelope → letter → celebration",
    gradient: "from-rose-100 via-pink-50 to-rose-50",
    tag: "3 screens",
  },
  bear: {
    label: "Bear",
    emoji: "🐻",
    desc: "Growing Yes button until they cave",
    gradient: "from-amber-50 via-orange-50 to-rose-50",
    tag: "2 screens",
  },
};

export default function CreatePage() {
  const [toName, setToName] = useState("");
  const [fromName, setFromName] = useState("");
  const [message, setMessage] = useState("");
  const [theme, setTheme] = useState<ThemeKey>("cat");
  const [error, setError] = useState("");
  const [link, setLink] = useState("");
  const [copied, setCopied] = useState(false);

  function handleSubmit() {
    setError("");
    setLink("");

    const to = toName.trim();
    const from = fromName.trim();
    const msg = message.trim();

    if (!to || !from || !msg) {
      setError("Please fill in all fields.");
      return;
    }
    if (to.length > MAX_NAME || from.length > MAX_NAME) {
      setError(`Names must be ${MAX_NAME} characters or less.`);
      return;
    }
    if (msg.length > MAX_MSG) {
      setError(`Message must be ${MAX_MSG} characters or less.`);
      return;
    }

    const params = new URLSearchParams({ theme, to, from, msg });
    const url = `${window.location.origin}/v?${params.toString()}`;
    setLink(url);
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* fallback: the link is already select-all */
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#faf5f5]">
      {/* Ambient blurs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-gradient-to-b from-rose-200/30 to-transparent blur-[100px]" />
        <div className="absolute -bottom-20 -right-40 h-[400px] w-[400px] rounded-full bg-pink-100/40 blur-[80px]" />
      </div>

      {/* Nav */}
      <nav className="fade-in relative z-10 flex items-center justify-between px-6 py-5 sm:px-10">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-rose-500 to-pink-500 shadow-sm shadow-rose-500/20">
            <span className="text-sm leading-none text-white">{"\u{1F49D}"}</span>
          </div>
          <span className="text-sm font-semibold text-neutral-800">Valentine Links</span>
        </Link>
      </nav>

      <main className="relative z-10 px-6 pb-20 pt-8 sm:pt-12">
        <div className="mx-auto max-w-lg">
          {/* Header */}
          <div className="fade-in-up mb-10 text-center">
            <h1 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
              Create your{" "}
              <span className="bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 bg-clip-text text-transparent">
                Valentine
              </span>
            </h1>
            <p className="mt-2 text-sm text-neutral-500">
              Fill in the details and get a shareable link in seconds.
            </p>
          </div>

          {/* Form card */}
          <div className="fade-in-up stagger-1 rounded-2xl border border-neutral-200/50 bg-white/60 p-6 shadow-xl shadow-neutral-900/[0.03] backdrop-blur-sm sm:p-8">
            {/* Theme picker */}
            <fieldset className="mb-8">
              <legend className="mb-3 text-xs font-semibold uppercase tracking-widest text-neutral-400">
                Theme
              </legend>
              <div className="grid grid-cols-2 gap-3">
                {THEME_KEYS.map((key) => {
                  const t = THEME_META[key];
                  const selected = theme === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setTheme(key)}
                      className={`relative overflow-hidden rounded-xl border-2 bg-gradient-to-br ${t.gradient} p-4 text-left transition-all ${
                        selected
                          ? "border-rose-400 shadow-md shadow-rose-500/10"
                          : "border-transparent hover:border-neutral-200"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <span className="text-2xl">{t.emoji}</span>
                        {selected && (
                          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-rose-500">
                            <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                            </svg>
                          </div>
                        )}
                      </div>
                      <h3 className="mt-2 text-sm font-semibold text-neutral-900">{t.label}</h3>
                      <p className="mt-0.5 text-xs text-neutral-500">{t.desc}</p>
                      <span className="mt-2 inline-block rounded-full bg-white/70 px-2 py-0.5 text-[10px] font-medium text-neutral-500">
                        {t.tag}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Name fields */}
            <div className="mb-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-neutral-400">
                  To
                </label>
                <input
                  type="text"
                  maxLength={MAX_NAME}
                  value={toName}
                  onChange={(e) => setToName(e.target.value)}
                  placeholder="Their name"
                  className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-300 transition-colors focus:border-rose-300 focus:outline-none focus:ring-2 focus:ring-rose-100"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-neutral-400">
                  From
                </label>
                <input
                  type="text"
                  maxLength={MAX_NAME}
                  value={fromName}
                  onChange={(e) => setFromName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-300 transition-colors focus:border-rose-300 focus:outline-none focus:ring-2 focus:ring-rose-100"
                />
              </div>
            </div>

            {/* Message */}
            <div className="mb-8">
              <div className="mb-1.5 flex items-center justify-between">
                <label className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
                  Message
                </label>
                <span className={`text-xs tabular-nums ${message.length > MAX_MSG * 0.9 ? "text-rose-400" : "text-neutral-300"}`}>
                  {message.length}/{MAX_MSG}
                </span>
              </div>
              <textarea
                maxLength={MAX_MSG}
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write something from the heart..."
                className="w-full resize-none rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm leading-relaxed text-neutral-900 placeholder:text-neutral-300 transition-colors focus:border-rose-300 focus:outline-none focus:ring-2 focus:ring-rose-100"
              />
            </div>

            {/* Error */}
            {error && (
              <div className="mb-6 flex items-center gap-2 rounded-xl border border-red-100 bg-red-50/80 px-4 py-3 text-sm text-red-600">
                <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
                </svg>
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              onClick={handleSubmit}
              className="group w-full rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 py-3.5 text-sm font-semibold text-white shadow-lg shadow-rose-500/20 transition-all hover:shadow-xl hover:shadow-rose-500/25 hover:brightness-105"
            >
              Generate Link
            </button>
          </div>

          {/* ── Result ── */}
          {link && (
            <div className="fade-in-up mt-6 rounded-2xl border border-emerald-200/60 bg-white/70 p-6 shadow-lg shadow-neutral-900/[0.03] backdrop-blur-sm">
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100">
                  <svg className="h-4 w-4 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                  </svg>
                </div>
                <p className="text-sm font-semibold text-neutral-900">
                  Your Valentine link is ready!
                </p>
              </div>

              <div className="mb-5 rounded-xl border border-neutral-200/60 bg-neutral-50/80 px-4 py-3">
                <p className="select-all break-all text-sm text-neutral-600">{link}</p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={copyLink}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-neutral-900 py-3 text-sm font-semibold text-white transition-all hover:bg-neutral-800 hover:shadow-md"
                >
                  {copied ? (
                    <>
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                      </svg>
                      Copied!
                    </>
                  ) : (
                    <>
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0 0 13.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 0 1-.75.75H9.75a.75.75 0 0 1-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 0 1-2.25 2.25H6.75A2.25 2.25 0 0 1 4.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 0 1 1.927-.184" />
                      </svg>
                      Copy link
                    </>
                  )}
                </button>
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-white py-3 text-sm font-semibold text-neutral-700 transition-all hover:border-neutral-300 hover:shadow-md"
                >
                  Open preview
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
                  </svg>
                </a>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
