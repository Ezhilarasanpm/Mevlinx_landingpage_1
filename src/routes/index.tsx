import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
// import { Stats } from "@/components/landing/Stats";
import { Services } from "@/components/landing/Services";
import { Industries } from "@/components/landing/Industries";
import { Projects } from "@/components/landing/Projects";
import { WhyUs } from "@/components/landing/WhyUs";
import { Process } from "@/components/landing/Process";

import { CTA } from "@/components/landing/CTA";
import { Footer } from "@/components/landing/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "MevlinX Technologies — Premium Digital Solutions for Every Industry",
      },
      {
        name: "description",
        content:
          "MevlinX Technologies builds cloud platforms, websites, mobile apps, UI/UX systems, and enterprise software for startups, businesses, and industries worldwide.",
      },
      { name: "robots", content: "index,follow" },

      // Canonical (helps avoid duplicate URL issues)
      {
        rel: "canonical",
        href: "/",
      },

      // OpenGraph
      {
        property: "og:title",
        content: "MevlinX Technologies — Building Digital Solutions",
      },
      {
        property: "og:description",
        content:
          "Cloud, web, mobile, UI/UX, and custom software for ambitious companies.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { property: "og:locale", content: "en_US" },

      // Twitter
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "MevlinX Technologies — Building Digital Solutions",
      },
      {
        name: "twitter:description",
        content:
          "Cloud, web, mobile, UI/UX, and custom software for ambitious companies.",
      },

      // Prefer a stable, local image (best practice). If you later add a real domain,
      // replace this with https://yourdomain.com/seo-og-image.png.
      { property: "og:image", content: "/seo-og-image.png" },
      { name: "twitter:image", content: "/seo-og-image.png" },
    ],
    // Structured data (rich-result eligibility)
    // Note: TanStack Router supports `script` inside head in this project setup.
    script: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "MevlinX Technologies",
          url: "/",
          description:
            "MevlinX Technologies builds cloud platforms, websites, mobile apps, UI/UX systems, and enterprise software for startups, businesses, and industries worldwide.",
          sameAs: [],
          logo: "/logo-dark.png",
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          url: "/",
          name: "MevlinX Technologies",
          potentialAction: {
            "@type": "SearchAction",
            target: "/?q={search_term_string}",
            "query-input": "required name=search_term_string",
          },
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <Services />
      <Industries />
      <Projects />
      <WhyUs />
      <Process />

      <CTA />
      <Footer />
    </main>
  );
}

