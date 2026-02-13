const htmlEscapes: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export function escapeHtml(str: string): string {
  return str.replace(/[&<>"']/g, (ch) => htmlEscapes[ch]);
}

const ALLOWED_SONG_DOMAINS = [
  "open.spotify.com",
  "spotify.com",
  "youtube.com",
  "www.youtube.com",
  "youtu.be",
  "music.youtube.com",
];

export function validateSongUrl(url: string): boolean {
  if (!url) return true; // optional field
  try {
    const parsed = new URL(url);
    return ALLOWED_SONG_DOMAINS.includes(parsed.hostname);
  } catch {
    return false;
  }
}

export function buildEmbedUrl(url: string): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);

    // Spotify: https://open.spotify.com/track/xxx -> embed
    if (parsed.hostname === "open.spotify.com") {
      const path = parsed.pathname; // e.g. /track/abc123
      return `https://open.spotify.com/embed${path}`;
    }

    // YouTube: various formats -> embed
    if (
      parsed.hostname === "www.youtube.com" ||
      parsed.hostname === "youtube.com" ||
      parsed.hostname === "music.youtube.com"
    ) {
      const videoId = parsed.searchParams.get("v");
      if (videoId) return `https://www.youtube.com/embed/${videoId}`;
    }

    // youtu.be short links
    if (parsed.hostname === "youtu.be") {
      const videoId = parsed.pathname.slice(1);
      if (videoId) return `https://www.youtube.com/embed/${videoId}`;
    }

    return null;
  } catch {
    return null;
  }
}
