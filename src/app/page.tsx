import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/sections/Hero";
import { MarketsAccess } from "@/components/sections/MarketsAccess";
import { TrustAndMarkets } from "@/components/sections/TrustAndMarkets";
import { FeaturesGrid } from "@/components/sections/FeaturesGrid";
import { Withdrawals } from "@/components/sections/Withdrawals";
import { DailyUpdates } from "@/components/sections/DailyUpdates";
import { Testimonials } from "@/components/sections/Testimonials";
import { CTA } from "@/components/sections/CTA";
import { Footer } from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <MarketsAccess />
        <TrustAndMarkets />
        <FeaturesGrid />
        <Withdrawals />
        <DailyUpdates />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  );
}

