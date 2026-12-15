import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { sitemapStaticPaths, sitemapXML } from "@/lib/sitemap";
import { SITE_URL } from "@/lib/seo";

import { routeTree } from "@/routeTree.gen";
import { Route as IndexRoute } from "@/routes/index";
import { Route as AboutRoute } from "@/routes/about";
import { Route as PrivacyRoute } from "@/routes/privacy";
import { Route as BoysRoute } from "@/routes/stylish-names-for-boys";
import { Route as GirlsRoute } from "@/routes/stylish-names-for-girls";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

  it.each(["/", "/about", "/privacy", "/stylish-names-for-boys", "/stylish-names-for-girls"])("matches a page for %s instead of not found", (path) => {
    expect(router.matchRoutes(path).at(-1)?.routeId).not.toBe(rootRouteId);
  });
});

type HeadResult = {
  meta?: Array<Record<string, string | undefined>>;
  links?: Array<{ rel: string; href: string }>;
};

const pages = [
  { path: "/", route: IndexRoute },
  { path: "/about", route: AboutRoute },
  { path: "/privacy", route: PrivacyRoute },
  { path: "/stylish-names-for-boys", route: BoysRoute },
  { path: "/stylish-names-for-girls", route: GirlsRoute },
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
    expect(canonical).toEqual([{ rel: "canonical", href: `https://name-sparkle-maker.vercel.app${path}` }]);
  });

  it.each(pages)("$path uses the final domain in og:url", ({ path, route }) => {
    const url = headOf(route).meta?.find((m) => m["property"] === "og:url")?.["content"];
    expect(url).toBe(`https://name-sparkle-maker.vercel.app${path}`);
  });
});

describe("Sitemap", () => {
  it("includes exactly all public pages at the final domain without fallback dates", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const paths = sitemapStaticPaths(router);
    expect(paths).toEqual(["/", "/about", "/privacy", "/stylish-names-for-boys", "/stylish-names-for-girls"]);
    const xml = sitemapXML(SITE_URL, paths.map((path) => ({ path })));
    const document = new DOMParser().parseFromString(xml, "application/xml");
    expect(document.querySelector("parsererror")).toBeNull();
    expect(Array.from(document.getElementsByTagName("loc"), (loc) => loc.textContent)).toEqual([
      "https://name-sparkle-maker.vercel.app/",
      "https://name-sparkle-maker.vercel.app/about",
      "https://name-sparkle-maker.vercel.app/privacy",
      "https://name-sparkle-maker.vercel.app/stylish-names-for-boys",
      "https://name-sparkle-maker.vercel.app/stylish-names-for-girls",
    ]);
    expect(document.getElementsByTagName("lastmod")).toHaveLength(0);
  });

  it("links robots.txt to the final-domain sitemap", () => {
    const robots = readFileSync("public/robots.txt", "utf8");
    expect(robots).toContain("Sitemap: https://name-sparkle-maker.vercel.app/sitemap.xml");
  });
});
