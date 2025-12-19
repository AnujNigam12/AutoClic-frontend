import FooterSection from "@/components/homePage/FooterSection";
import Topbar from "@/components/homePage/Topbar";
import ResetPassword from "@/components/resetPassword/ResetPassword";
import { Suspense } from 'react';

export default function LoginPage() {
  return (
              <Suspense fallback={<div>Loading Top Selling...</div>}>
    <div>
      <Topbar />
      <ResetPassword />
      <FooterSection />
    </div>
    </Suspense>
  );
}
