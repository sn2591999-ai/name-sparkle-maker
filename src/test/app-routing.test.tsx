import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { sitemapStaticPaths, sitemapXML } from "@/lib/sitemap";
import { SITE_URL } from "@/lib/seo";
import { pageLastUpdated } from "@/lib/page-dates";

import { routeTree } from "@/routeTree.gen";
import { Route as IndexRoute } from "@/routes/index";
import { Route as AboutRoute } from "@/routes/about";
import { Route as PrivacyRoute } from "@/routes/privacy";
import { NAME_PAGES } from "@/lib/name-registry";

const EXTRA_PATHS = [
  "/contact",
  "/terms",
  "/disclaimer",
  "/name-ideas",
  ...NAME_PAGES.map((p) => `/${p.slug}`),
];
const ALL_PATHS = ["/", "/about", "/privacy", ...EXTRA_PATHS];

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

  it.each(ALL_PATHS)("matches a page for %s instead of not found", (path) => {
    expect(router.matchRoutes(path).at(-1)?.routeId).not.toBe(rootRouteId);
  });
});

type HeadResult = {
  meta?: Array<Record<string, string | undefined>>;
  links?: Array<{ rel: string; href: string }>;
};

type AnyHeadRoute = { options: { head?: unknown } };
const router0 = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
const routeFor = (path: string) =>
  router0.routesByPath[path as keyof typeof router0.routesByPath] as unknown as AnyHeadRoute;

const pages: { path: string; route: AnyHeadRoute }[] = [
  { path: "/", route: IndexRoute },
  { path: "/about", route: AboutRoute },
  { path: "/privacy", route: PrivacyRoute },
  ...EXTRA_PATHS.map((path) => ({ path, route: routeFor(path) })),
];

function headOf(route: { options: { head?: unknown } }): HeadResult {
  const head = route.options.head as (ctx: unknown) => HeadResult;
  return head({});
}

describe("SEO metadata", () => {
  it("gives every page a unique title and description", () => {
    const titles = pages.map((p) => headOf(p.route).meta?.find((m) => m["title"])?.["title"]);
    const descriptions = pages.map(
      (p) => headOf(p.route).meta?.find((m) => m["name"] === "description")?.["content"],
    );
    expect(titles.every(Boolean)).toBe(true);
    expect(new Set(titles).size).toBe(pages.length);
    expect(new Set(descriptions).size).toBe(pages.length);
  });

  it.each(pages)("$path has a canonical link pointing at itself", ({ path, route }) => {
    const canonical = headOf(route).links?.filter((l) => l.rel === "canonical");
    expect(canonical).toEqual([
      { rel: "canonical", href: `https://name-sparkle-maker.vercel.app${path}` },
    ]);
  });

  it.each(pages)("$path uses the final domain in og:url", ({ path, route }) => {
    const url = headOf(route).meta?.find((m) => m["property"] === "og:url")?.["content"];
    expect(url).toBe(`https://name-sparkle-maker.vercel.app${path}`);
  });
});

describe("Sitemap", () => {
  it("includes exactly all public pages at the final domain with hand-set dates", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const paths = sitemapStaticPaths(router);
    expect(paths).toEqual([...ALL_PATHS].sort());
    const xml = sitemapXML(
      SITE_URL,
      paths.map((path) => ({ path, lastmod: pageLastUpdated(path) })),
    );
    const document = new DOMParser().parseFromString(xml, "application/xml");
    expect(document.querySelector("parsererror")).toBeNull();
    expect(Array.from(document.getElementsByTagName("loc"), (loc) => loc.textContent)).toEqual(
      [...ALL_PATHS].sort().map((p) => `https://name-sparkle-maker.vercel.app${p}`),
    );
    const lastmods = Array.from(document.getElementsByTagName("lastmod"), (l) => l.textContent);
    expect(lastmods).toHaveLength(paths.length);
    expect(lastmods.every((d) => /^\d{4}-\d{2}-\d{2}$/.test(d ?? ""))).toBe(true);
  });

  it("gives every page an absolute og:image and twitter:image", () => {
    for (const { route } of pages) {
      const meta = headOf(route).meta ?? [];
      const og = meta.find((m) => m["property"] === "og:image")?.["content"];
      const tw = meta.find((m) => m["name"] === "twitter:image")?.["content"];
      expect(og).toMatch(/^https:\/\/name-sparkle-maker\.vercel\.app\/og\/.+\.jpg$/);
      expect(tw).toBe(og);
    }
  });

  it("links robots.txt to the final-domain sitemap", () => {
    const robots = readFileSync("public/robots.txt", "utf8");
    expect(robots).toContain("Sitemap: https://name-sparkle-maker.vercel.app/sitemap.xml");
  });
});

describe("Name idea pages", () => {
  it.each(NAME_PAGES)("$slug has at least 40 ideas, a guide and FAQs", (page) => {
    expect(page.ideas.length).toBeGreaterThanOrEqual(40);
    expect(page.guide.length).toBeGreaterThanOrEqual(3);
    expect(page.faqs.length).toBeGreaterThanOrEqual(4);
    expect(new Set(page.ideas.map((i) => i.name)).size).toBe(page.ideas.length);
  });
});
