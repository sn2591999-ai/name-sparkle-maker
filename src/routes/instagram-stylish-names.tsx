import { createFileRoute } from "@tanstack/react-router";
import { NamePage } from "@/components/names/NamePage";
import { namePageHead } from "@/lib/name-seo";
import { getNamePage } from "@/lib/name-registry";

const content = getNamePage("instagram-stylish-names");

export const Route = createFileRoute("/instagram-stylish-names")({
  staticData: { sitemap: true },
  head: () => namePageHead(content),
  component: () => <NamePage content={content} />,
});
