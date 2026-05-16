import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { Stats } from "@/components/landing/Stats";
import { Services } from "@/components/landing/Services";
import { Industries } from "@/components/landing/Industries";
import { Projects } from "@/components/landing/Projects";
import { WhyUs } from "@/components/landing/WhyUs";
import { Process } from "@/components/landing/Process";
import { Testimonials } from "@/components/landing/Testimonials";
import { CTA } from "@/components/landing/CTA";
import { Footer } from "@/components/landing/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SkyGrid Technologies — Premium Digital Solutions for Every Industry" },
      {
        name: "description",
        content:
          "SkyGrid Technologies builds cloud platforms, websites, mobile apps, UI/UX systems, and enterprise software for startups, businesses, and industries worldwide.",
      },
      { property: "og:title", content: "SkyGrid Technologies — Building Digital Solutions" },
      {
        property: "og:description",
        content:
          "Cloud, web, mobile, UI/UX, and custom software for ambitious companies. Trusted by 50+ enterprises worldwide.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <Industries />
      <Projects />
      <WhyUs />
      <Process />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
