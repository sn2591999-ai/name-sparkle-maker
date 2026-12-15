import { createFileRoute } from "@tanstack/react-router";
import { NamePage } from "@/components/names/NamePage";
import { namePageHead } from "@/lib/name-seo";
import { getNamePage } from "@/lib/name-registry";

const content = getNamePage("tiktok-stylish-names");

export const Route = createFileRoute("/tiktok-stylish-names")({
  staticData: { sitemap: true },
  head: () => namePageHead(content),
  component: () => <NamePage content={content} />,
});
