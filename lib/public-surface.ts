// Public crawl facts for adrianswish.xyz.
// Canonical origin checked 2026-11-30: https://adrianswish.xyz returns 308 to www.

export const CANONICAL_ORIGIN = "https://www.adrianswish.xyz";

export const APP_ROUTES = [
  "/",
  "/about",
  "/ai-suite",
  "/contact",
  "/cookie-notice",
  "/investments",
  "/media",
  "/mixtape-vault",
  "/newsletter",
  "/newsletter/vol-13",
  "/nft-gallery",
  "/panels",
  "/philanthropy",
  "/press",
  "/privacy-policy",
  "/projects",
  "/services",
  "/shop",
  "/terms-of-service",
  "/video-games",
] as const;

// The command-center copy lives in this file. Pretty URLs iframe it.
export const SOURCE_DOCUMENT = "/exact/adrian-swish-website-code.html";

export const AI_CRAWLERS = [
  "*",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "anthropic-ai",
  "Google-Extended",
  "PerplexityBot",
  "Applebot-Extended",
  "Amazonbot",
  "Bytespider",
  "CCBot",
  "cohere-ai",
  "Meta-ExternalAgent",
] as const;

const SAME_AS = [
  "https://instagram.com/iamadrianswish",
  "https://x.com/IAmAdrianSwish",
  "https://www.linkedin.com/in/adrianswish/",
  "https://medium.com/@labeliqai",
] as const;

export function absoluteUrl(path: string): string {
  if (path === "/") return `${CANONICAL_ORIGIN}/`;
  return `${CANONICAL_ORIGIN}${path}`;
}

export function sitemapPaths(): string[] {
  return [...APP_ROUTES, SOURCE_DOCUMENT];
}

export function robotRules(): { userAgent: string; allow: string }[] {
  return AI_CRAWLERS.map((userAgent) => ({ userAgent, allow: "/" }));
}

export function securityHeaders(): { key: string; value: string }[] {
  return [
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  ];
}

export function redirects(): { source: string; destination: string; permanent: boolean }[] {
  return [
    {
      source: "/valueandcompute",
      destination: "/newsletter/vol-13",
      permanent: false,
    },
  ];
}

export function publicJsonLd(): Record<string, unknown> {
  const personId = `${CANONICAL_ORIGIN}/#person`;
  const organizationId = `${CANONICAL_ORIGIN}/#organization`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${CANONICAL_ORIGIN}/#website`,
        name: "Adrian Swish",
        url: `${CANONICAL_ORIGIN}/`,
        inLanguage: "en",
        description:
          "Official founder site for Adrian Swish. Music, AI, sports tech, and Digital Currensy Inc.",
        publisher: { "@id": organizationId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: "Adrian Swish",
        url: `${CANONICAL_ORIGIN}/`,
        email: "mailto:swish@digitalcurrensy.com",
        sameAs: [...SAME_AS],
      },
      {
        "@type": "Organization",
        "@id": organizationId,
        name: "Digital Currensy Inc.",
        url: "https://www.digitalcurrensy.com",
        founder: { "@id": personId },
      },
      {
        "@type": "Book",
        name: "Artist Managers Anonymous: The Complete Guide to Artist Management in Hip Hop and Rap",
        url: "https://www.amazon.com/ARTIST-MANAGERS-COMPLETE-GUIDE-MANAGEMENT-ebook/dp/B0CPBGSMTY",
        bookFormat: "https://schema.org/EBook",
        author: { "@id": personId },
      },
      {
        "@type": "Book",
        name: "GAME ON: Winning Strategies For NIL Success",
        url: "https://www.amazon.com/GAME-Winning-Strategies-NIL-Success-ebook/dp/B0D9VM32NJ",
        bookFormat: "https://schema.org/EBook",
        author: { "@id": personId },
      },
    ],
  };
}

export function jsonLdScriptJson(): string {
  return JSON.stringify(publicJsonLd()).replace(/</g, "\\u003c");
}
