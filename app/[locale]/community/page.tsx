import { NewsletterSection } from "@/app/components/shared/NewsletterSection";
import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/metadata";
import { ArticlesSection } from "./components/ArticlesSection";
import { ChannelsSection } from "./components/ChannelsSection";
import { CommunityHero } from "./components/CommunityHero";
import { EventsSection } from "./components/EventsSection";

export const generateMetadata = pageMetadata({ namespace: "community.meta", path: ROUTES.community });

export default function CommunityPage() {
  return (
    <>
      <CommunityHero />
      <ChannelsSection />
      <EventsSection />
      <ArticlesSection />
      <NewsletterSection />
    </>
  );
}
