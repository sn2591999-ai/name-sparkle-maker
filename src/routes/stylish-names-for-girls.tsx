import { createFileRoute } from "@tanstack/react-router";
import { NamePage } from "@/components/names/NamePage";
import { namePageHead } from "@/lib/name-seo";
import { getNamePage } from "@/lib/name-registry";

const content = getNamePage("stylish-names-for-girls");

export const Route = createFileRoute("/stylish-names-for-girls")({
  staticData: { sitemap: true },
  head: () => namePageHead(content),
  component: () => <NamePage content={content} />,
});
