import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { Route as IndexRoute } from "@/routes/index";
import { Route as AboutRoute } from "@/routes/about";
import { Route as PrivacyRoute } from "@/routes/privacy";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

  it.each(["/", "/about", "/privacy"])("matches a page for %s instead of not found", (path) => {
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
    expect(canonical).toEqual([{ rel: "canonical", href: path }]);
  });
});
