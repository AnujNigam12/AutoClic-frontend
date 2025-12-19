import FooterSection from "@/components/homePage/FooterSection";
import Topbar from "@/components/homePage/Topbar";
import OTPForm from "@/components/Buyer/otpPage/otpForm";
import { Suspense } from 'react';

export default function OTPrPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <div>
        <Topbar />
        <OTPForm />
        <FooterSection />
      </div>
    </Suspense>
  );
}
