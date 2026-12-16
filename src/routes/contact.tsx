import { createFileRoute } from "@tanstack/react-router";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SimplePage } from "@/components/site/SimplePage";
import { CONTACT_EMAIL, SITE_NAME, SITE_URL, breadcrumbLd, jsonLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  staticData: { sitemap: true },
  head: () => ({
    ...pageHead({
      path: "/contact",
      title: "Contact Us – StylishNameMaker",
      description:
        "Get in touch with StylishNameMaker. Send feedback, report a style that doesn't display, suggest new name ideas or ask a question by email.",
    }),
    scripts: [
      jsonLd({
        "@context": "https://schema.org",
        "@type": "ContactPage",
        name: `Contact ${SITE_NAME}`,
        url: `${SITE_URL}/contact`,
      }),
      breadcrumbLd([
        { name: "Home", path: "/" },
        { name: "Contact us", path: "/contact" },
      ]),
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SimplePage
      title="Contact us"
      intro={
        <p>
          We'd love to hear from you. Whether you found a style that doesn't show up correctly, have
          an idea for a new name page, or just want to say hello, send us an email and we'll get
          back to you as soon as we can.
        </p>
      }
      sections={[
        {
          id: "what",
          title: "What you can contact us about",
          body: (
            <ul className="list-disc space-y-2 pl-5 marker:text-primary">
              <li>A font style that shows boxes or breaks in a particular app or game.</li>
              <li>Ideas for new styles or new name idea pages.</li>
              <li>Corrections to anything written on the site.</li>
              <li>Questions about our privacy policy or terms of use.</li>
              <li>Business or advertising enquiries.</li>
            </ul>
          ),
        },
        {
          id: "response",
          title: "Response time",
          body: (
            <p>
              We're a small team and usually reply within a few working days. Please don't send
              passwords, payment details or other sensitive personal information by email.
            </p>
          ),
        },
      ]}
    >
      <div className="mt-8 flex flex-col items-start gap-3 rounded-2xl border border-border bg-card p-6 shadow-card">
        <p className="font-display text-lg font-bold text-foreground">Email us</p>
        <p className="break-all text-muted-foreground">{CONTACT_EMAIL}</p>
        <Button asChild variant="hero" size="pill">
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`${SITE_NAME} feedback`)}`}
          >
            <Mail /> Send an email
          </a>
        </Button>
      </div>
    </SimplePage>
  );
}
