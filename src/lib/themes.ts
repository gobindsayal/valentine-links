export interface Theme {
  key: string;
  label: string;
  bg: string;
  card: string;
  text: string;
  accent: string;
  emoji: string;
}

export const themes: Record<string, Theme> = {
  rose: {
    key: "rose",
    label: "Rose",
    bg: "bg-gradient-to-br from-rose-100 to-pink-200",
    card: "bg-white/80",
    text: "text-rose-900",
    accent: "text-rose-600",
    emoji: "\u{1F339}",
  },
  lavender: {
    key: "lavender",
    label: "Lavender",
    bg: "bg-gradient-to-br from-purple-100 to-violet-200",
    card: "bg-white/80",
    text: "text-purple-900",
    accent: "text-purple-600",
    emoji: "\u{1F338}",
  },
  sunset: {
    key: "sunset",
    label: "Sunset",
    bg: "bg-gradient-to-br from-orange-100 to-rose-200",
    card: "bg-white/80",
    text: "text-orange-900",
    accent: "text-orange-600",
    emoji: "\u{1F305}",
  },
  midnight: {
    key: "midnight",
    label: "Midnight",
    bg: "bg-gradient-to-br from-indigo-900 to-purple-950",
    card: "bg-white/10",
    text: "text-indigo-100",
    accent: "text-pink-400",
    emoji: "\u{1F319}",
  },
  blush: {
    key: "blush",
    label: "Blush",
    bg: "bg-gradient-to-br from-pink-50 to-rose-100",
    card: "bg-white/80",
    text: "text-pink-900",
    accent: "text-pink-500",
    emoji: "\u{1F495}",
  },
};

export const themeKeys = Object.keys(themes);
