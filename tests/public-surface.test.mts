import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import {
  APP_ROUTES,
  CANONICAL_ORIGIN,
  SOURCE_DOCUMENT,
  absoluteUrl,
  jsonLdScriptJson,
  publicJsonLd,
  redirects,
  robotRules,
  securityHeaders,
  sitemapPaths,
} from "../lib/public-surface.ts";

const root = path.resolve(import.meta.dirname, "..");

function discoverAppRoutes(): string[] {
  const appDir = path.join(root, "app");
  const routes: string[] = [];

  function walk(dir: string) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith("_") || entry.name === "api") continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
        continue;
      }
      if (entry.name === "page.tsx" || entry.name === "page.ts") {
        const rel = path.relative(appDir, dir);
        routes.push(rel === "" ? "/" : `/${rel.split(path.sep).join("/")}`);
      }
    }
  }

  walk(appDir);
  return routes.sort();
}

test("canonical origin is the www host that production serves", () => {
  assert.equal(CANONICAL_ORIGIN, "https://www.adrianswish.xyz");
  assert.equal(absoluteUrl("/"), "https://www.adrianswish.xyz/");
  assert.equal(
    absoluteUrl("/newsletter/vol-13"),
    "https://www.adrianswish.xyz/newsletter/vol-13",
  );
});

test("every App Router page is in the public route list", () => {
  assert.deepEqual([...APP_ROUTES].sort(), discoverAppRoutes());
});

test("sitemap lists app routes and the production HTML document", () => {
  const paths = sitemapPaths();
  for (const route of APP_ROUTES) assert.ok(paths.includes(route));
  assert.ok(paths.includes(SOURCE_DOCUMENT));
  assert.equal(new Set(paths).size, paths.length);
});

test("robots allow AI crawlers and name the www sitemap", () => {
  const rules = robotRules();
  assert.ok(rules.some((rule) => rule.userAgent === "*" && rule.allow === "/"));
  for (const rule of rules) {
    assert.equal(rule.allow, "/");
    assert.equal("disallow" in rule, false);
  }
  const names = rules.map((rule) => rule.userAgent);
  for (const bot of ["GPTBot", "ClaudeBot", "Google-Extended", "PerplexityBot"]) {
    assert.ok(names.includes(bot), bot);
  }
  const robotsSource = fs.readFileSync(path.join(root, "app/robots.ts"), "utf8");
  assert.match(robotsSource, /CANONICAL_ORIGIN/);
  assert.doesNotMatch(robotsSource, /Disallow/);
});

test("valueandcompute stays a temporary redirect to the letter", () => {
  assert.deepEqual(redirects(), [
    {
      source: "/valueandcompute",
      destination: "/newsletter/vol-13",
      permanent: false,
    },
  ]);
  const config = fs.readFileSync(path.join(root, "next.config.ts"), "utf8");
  assert.match(config, /redirects\(\)/);
  assert.match(config, /securityHeaders\(\)/);
});

test("security headers do not open a payment or auth switch", () => {
  const headers = securityHeaders();
  const keys = headers.map((header) => header.key);
  assert.ok(keys.includes("X-Content-Type-Options"));
  assert.ok(keys.includes("Referrer-Policy"));
  assert.equal(
    headers.find((header) => header.key === "X-Content-Type-Options")?.value,
    "nosniff",
  );
  const joined = JSON.stringify(headers);
  assert.equal(joined.includes("STRIPE_LIVE_ENABLED"), false);
  assert.equal(joined.includes("PAYOUT_RAIL_ENABLED"), false);
});

test("JSON-LD uses the www origin and the handles published in the README", () => {
  const graph = publicJsonLd();
  const json = jsonLdScriptJson();
  assert.equal(graph["@context"], "https://schema.org");
  assert.equal(json.includes("adrianswish.com"), false);
  assert.equal(json.includes("iamadrianswiswish"), false);
  assert.match(json, /https:\/\/www\.adrianswish\.xyz\//);
  assert.match(json, /mailto:swish@digitalcurrensy\.com/);
  assert.match(json, /https:\/\/x\.com\/IAmAdrianSwish/);
  assert.match(json, /https:\/\/instagram\.com\/iamadrianswish/);
  assert.match(json, /https:\/\/www\.linkedin\.com\/in\/adrianswish\//);
  assert.match(json, /B0CPBGSMTY/);
  assert.match(json, /B0D9VM32NJ/);
  assert.equal(json.includes("<"), false);
});

test("llms.txt names every app route on the www origin", () => {
  const llms = fs.readFileSync(path.join(root, "public/llms.txt"), "utf8");
  for (const route of APP_ROUTES) {
    assert.ok(llms.includes(absoluteUrl(route)), route);
  }
  assert.ok(llms.includes(absoluteUrl(SOURCE_DOCUMENT)));
  assert.equal(llms.includes("adrianswish.com"), false);
  assert.equal(llms.includes("\u2014"), false);
  assert.equal(llms.includes("\u2013"), false);
  assert.equal(/lorem|placeholder|TODO/i.test(llms), false);
});

test("unused canned placeholder page stays deleted", () => {
  assert.equal(
    fs.existsSync(path.join(root, "components/ui/PlaceholderPage.tsx")),
    false,
  );
});

test("files added for the crawl surface contain no em or en dashes", () => {
  const files = [
    "lib/public-surface.ts",
    "app/robots.ts",
    "app/sitemap.ts",
    "app/template.tsx",
    "components/site/PublicJsonLd.tsx",
    "public/llms.txt",
    "next.config.ts",
    "docs/ARCHITECTURE.md",
    "tests/public-surface.test.mts",
    "tsconfig.json",
    "package.json",
  ];
  for (const file of files) {
    const text = fs.readFileSync(path.join(root, file), "utf8");
    assert.equal(text.includes("\u2014"), false, `${file} em dash`);
    assert.equal(text.includes("\u2013"), false, `${file} en dash`);
  }
});
