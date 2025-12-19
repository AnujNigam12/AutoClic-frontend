import Image from "next/image";
import Topbar from "@/components/homePage/Topbar";
import HeroSection from "@/components/homePage/HeroSection";
import PlatformOverview from "@/components/homePage/PlatformOverview";
import TestimonialSection from "@/components/homePage/TestimonialSection";
import StartJourney from "@/components/homePage/StartJourney";
import SupplierBuyerNetwork from "@/components/homePage/SupplierBuyerNetwork";
import PartnerSection from "@/components/homePage/PartnerSection";
import AccountTypeSection from "@/components/homePage/AccountTypeSection";
import TrustedBrandsSection from "@/components/homePage/TrustedBrandsSection";
import InsightsSection from "@/components/homePage/InsightsSection";
import FooterSection from "@/components/homePage/FooterSection";
import SubFooterSection from "@/components/homePage/SubFooterSection";
import { Suspense } from 'react';

export default function Home() {
  return (
              <Suspense fallback={<div>Loading Top Selling...</div>}>
      <div className="min-h-screen">
        <Topbar />
        <HeroSection />
        <PlatformOverview />
        <TestimonialSection />
        <StartJourney />
        <SupplierBuyerNetwork />
        <PartnerSection />
        <AccountTypeSection />
        <TrustedBrandsSection />
        <InsightsSection />
        <SubFooterSection />
        <FooterSection />
    </div>
    </Suspense>
  );
}
