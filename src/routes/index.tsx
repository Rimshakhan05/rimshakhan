import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "framer-motion";
import { SiteNav } from "@/components/portfolio/SiteNav";
import { Hero } from "@/components/portfolio/Hero";
import { Profile } from "@/components/portfolio/Profile";
import { SelectedWork } from "@/components/portfolio/SelectedWork";
import { BeyondTheBrief } from "@/components/portfolio/BeyondTheBrief";
import { MyThing } from "@/components/portfolio/MyThing";
import { Skills } from "@/components/portfolio/Skills";
import { PageTone } from "@/components/portfolio/PageTone";
import { LanguageProvider } from "@/lib/i18n";
import { ContactFooter } from "@/components/portfolio/ContactFooter";

const title = "Rimsha Khan — Communications & Brand Strategy";
const description =
  "Portfolio of Rimsha Khan, communications professional and brand strategist in Paris. Global 360° campaigns for Renault and Nestlé at Publicis Conseil.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <LanguageProvider>
    <MotionConfig reducedMotion="user">
      <PageTone>
        <SiteNav />
        <Hero />
        <Profile />
        <SelectedWork />
        <BeyondTheBrief />
        <MyThing />
        <Skills />
        <ContactFooter />
      </PageTone>
    </MotionConfig>
    </LanguageProvider>
  );
}
