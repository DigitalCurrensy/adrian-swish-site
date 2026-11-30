import { jsonLdScriptJson } from "@/lib/public-surface";

export function PublicJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLdScriptJson() }}
    />
  );
}
