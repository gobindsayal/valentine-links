"use client";

import { useState } from "react";
import CatTheme from "@/themes/CatTheme";
import BearTheme from "@/themes/BearTheme";

const PROPS = { toName: "Ananya", fromName: "Gobind", message: "Dinner at 8?" };

export default function PreviewPage() {
  const [theme, setTheme] = useState<"cat" | "bear">("cat");

  return (
    <>
      <div
        style={{
          position: "fixed",
          top: 12,
          right: 12,
          zIndex: 9999,
          display: "flex",
          gap: 8,
        }}
      >
        <button
          onClick={() => setTheme("cat")}
          style={{
            padding: "6px 14px",
            borderRadius: 8,
            border: "none",
            cursor: "pointer",
            background: theme === "cat" ? "#e11d48" : "#fff",
            color: theme === "cat" ? "#fff" : "#333",
            fontWeight: 600,
            boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
          }}
        >
          Cat
        </button>
        <button
          onClick={() => setTheme("bear")}
          style={{
            padding: "6px 14px",
            borderRadius: 8,
            border: "none",
            cursor: "pointer",
            background: theme === "bear" ? "#e11d48" : "#fff",
            color: theme === "bear" ? "#fff" : "#333",
            fontWeight: 600,
            boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
          }}
        >
          Bear
        </button>
      </div>

      {theme === "cat" ? <CatTheme {...PROPS} /> : <BearTheme {...PROPS} />}
    </>
  );
}
