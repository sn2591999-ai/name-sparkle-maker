import { createFileRoute } from "@tanstack/react-router";
import { NamePage } from "@/components/names/NamePage";
import { namePageHead } from "@/lib/name-seo";
import { getNamePage } from "@/lib/name-registry";

const content = getNamePage("stylish-names-for-boys");

export const Route = createFileRoute("/stylish-names-for-boys")({
  staticData: { sitemap: true },
  head: () => namePageHead(content),
  component: () => <NamePage content={content} />,
});
