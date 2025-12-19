import FooterSection from "@/components/homePage/FooterSection";
import Topbar from "@/components/homePage/Topbar";
import ForgetPasswordForm from "@/components/Buyer/forgotPassword/password";
import { Suspense } from 'react';

export default function LoginPage() {
  return (
            <Suspense fallback={<div>Loading Top Selling...</div>}>
    <div>
      <Topbar />
      <ForgetPasswordForm />
      <FooterSection />
    </div>
    </Suspense>
  );
}
