import type { ReactNode } from "react";
import Navbar from "../components/Navbar";
import Footer from  "@/app/components/Footer"
export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isArabic = locale === "ar";

  return (
    <div
      lang={locale}
      dir={isArabic ? "rtl" : "ltr"}
      className="min-h-screen bg-white text-black [font-family:var(--font-poppins)]"
    >
      <Navbar />
      <main>{children}</main>
   <Footer/>
<div className="bg-gray-100 text-center py-5">
  
  
  </div> 
     </div>
      
  );
}