import FooterSection from "@/components/homePage/FooterSection";
import Topbar from "@/components/homePage/Topbar";
import RegisterForm from "@/components/Supplier/registerPage/registerform";
import { Suspense } from 'react';

export default function RegisterPage() {
  return (
              <Suspense fallback={<div>Loading Top Selling...</div>}>
    <div>
      <Topbar />
      <RegisterForm />
      <FooterSection />
    </div>
    </Suspense>
  );
}
