import { BOYS_PAGE, GIRLS_PAGE, buildNamePage, type NamePageContent } from "./name-pages";
import freeFire from "./name-content/free-fire";
import pubg from "./name-content/pubg";
import instagram from "./name-content/instagram";
import tiktok from "./name-content/tiktok";
import discord from "./name-content/discord";
import whatsapp from "./name-content/whatsapp";
import facebook from "./name-content/facebook";
import couple from "./name-content/couple";
import attitude from "./name-content/attitude";
import aesthetic from "./name-content/aesthetic";
import cute from "./name-content/cute";
import gaming from "./name-content/gaming";
import clan from "./name-content/clan";
import youtube from "./name-content/youtube";

/** Every name idea page, in the order shown on the hub and in the footer. */
export const NAME_PAGES: NamePageContent[] = [
  buildNamePage(freeFire),
  buildNamePage(pubg),
  buildNamePage(instagram),
  buildNamePage(tiktok),
  BOYS_PAGE,
  GIRLS_PAGE,
  buildNamePage(attitude),
  buildNamePage(aesthetic),
  buildNamePage(cute),
  buildNamePage(couple),
  buildNamePage(gaming),
  buildNamePage(clan),
  buildNamePage(discord),
  buildNamePage(whatsapp),
  buildNamePage(facebook),
  buildNamePage(youtube),
];

export function getNamePage(slug: string): NamePageContent {
  const page = NAME_PAGES.find((p) => p.slug === slug);
  if (!page) throw new Error(`Unknown name page "${slug}"`);
  return page;
}

/** A few other name pages to link from the given page. */
export function relatedNamePages(slug: string, count = 3): NamePageContent[] {
  const index = NAME_PAGES.findIndex((p) => p.slug === slug);
  return Array.from({ length: count }, (_, i) => NAME_PAGES[(index + 1 + i) % NAME_PAGES.length]!);
}
