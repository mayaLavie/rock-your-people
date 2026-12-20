import { DesktopEditorialShell } from "@/components/DesktopEditorialShell";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TopSectionShell } from "@/components/TopSectionShell";
import { ProductCards } from "@/components/ProductCards";
import { SocialProof } from "@/components/SocialProof";
import { FAQSection } from "@/components/FAQSection";
import { ProductDetails } from "@/components/ProductDetails";
import { ReviewsSection } from "@/components/ReviewsSection";
import { Gallery } from "@/components/Gallery";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { SongSignupPopup } from "@/components/SongSignupPopup";
import type { SongSignupShow } from "@/lib/constants";

/** The full site page. `show` picks which show's song sign-up teaser appears on it. */
export function HomePage({ show }: { show?: SongSignupShow }) {
  return (
    <DesktopEditorialShell>
      <Header />
      <TopSectionShell>
        <div className="relative flex min-h-dvh flex-col">
          <Hero />
        </div>
      </TopSectionShell>
      <ProductCards
        beforeEngagement={
          <div className="bg-magenta">
            <Gallery />
          </div>
        }
      />
      <ProductDetails />
      <ReviewsSection />
      <main className="bg-magenta">
        <SocialProof />
        <FAQSection />
      </main>
      <ContactSection />
      <div className="bg-magenta">
        <Footer />
      </div>
      <SongSignupPopup show={show} />
    </DesktopEditorialShell>
  );
}
