import { notFound } from "next/navigation";
import { getSupabase } from "@/lib/supabase";
import { themes } from "@/lib/themes";
import { buildEmbedUrl } from "@/lib/sanitize";
import type { Metadata } from "next";

interface Valentine {
  slug: string;
  recipient: string;
  sender: string;
  message: string;
  song_url: string | null;
  theme: string;
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function getValentine(slug: string): Promise<Valentine | null> {
  const { data, error } = await getSupabase()
    .from("valentines")
    .select("slug, recipient, sender, message, song_url, theme")
    .eq("slug", slug)
    .single();

  if (error || !data) return null;
  return data as Valentine;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const valentine = await getValentine(slug);

  if (!valentine) {
    return { title: "Valentine Not Found" };
  }

  return {
    title: `A Valentine for ${valentine.recipient}`,
    description: `${valentine.sender} sent a Valentine to ${valentine.recipient}`,
    openGraph: {
      title: `A Valentine for ${valentine.recipient}`,
      description: `${valentine.sender} has a special message for you!`,
    },
  };
}

export default async function ValentinePage({ params }: PageProps) {
  const { slug } = await params;
  const valentine = await getValentine(slug);

  if (!valentine) {
    notFound();
  }

  const theme = themes[valentine.theme] || themes.rose;
  const embedUrl = valentine.song_url
    ? buildEmbedUrl(valentine.song_url)
    : null;
  const isSpotify = valentine.song_url?.includes("spotify.com");

  return (
    <div
      className={`flex min-h-screen items-center justify-center px-4 py-12 ${theme.bg}`}
    >
      <div
        className={`w-full max-w-md rounded-3xl ${theme.card} p-8 shadow-2xl backdrop-blur-sm`}
      >
        {/* Header */}
        <div className="mb-6 text-center">
          <span className="text-5xl">
            {valentine.theme === "midnight" ? "\u2764\uFE0F" : "\u{1F49D}"}
          </span>
          <h1 className={`mt-3 text-2xl font-bold ${theme.text}`}>
            Dear {valentine.recipient},
          </h1>
        </div>

        {/* Message */}
        <div className={`mb-6 whitespace-pre-wrap text-lg leading-relaxed ${theme.text}`}>
          {valentine.message}
        </div>

        {/* Song Embed */}
        {embedUrl && (
          <div className="mb-6">
            {isSpotify ? (
              <iframe
                src={embedUrl}
                width="100%"
                height="152"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                className="rounded-xl"
              />
            ) : (
              <iframe
                src={embedUrl}
                width="100%"
                height="200"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
                className="rounded-xl"
              />
            )}
          </div>
        )}

        {/* Sender */}
        <p className={`text-right text-lg font-semibold ${theme.accent}`}>
          With love, {valentine.sender}
        </p>

        {/* Footer */}
        <div className="mt-8 border-t border-black/10 pt-4 text-center">
          <a
            href="/create"
            className={`text-sm font-medium ${theme.accent} hover:underline`}
          >
            Create your own Valentine &rarr;
          </a>
        </div>
      </div>
    </div>
  );
}
