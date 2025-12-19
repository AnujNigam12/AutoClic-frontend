import FooterSection from "@/components/homePage/FooterSection";
import Topbar from "@/components/homePage/Topbar";
import LoginForm from "@/components/Supplier/loginPage/loginForm";
import { Suspense } from 'react';

export default function LoginPage() {
  return (
              <Suspense fallback={<div>Loading Top Selling...</div>}>
    <div>
      <Topbar />
      <LoginForm />
      <FooterSection />
    </div>
    </Suspense>
  );
}
