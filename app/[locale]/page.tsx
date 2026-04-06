import HeroSection from "../components/Hero";
import WhatIsFBIT from "../components/whatfbt";
import OurProgrammes from "../components/programmes";
import WhyChooseFBT from "../components/WhyChooseFBT";
import TestimonialsSection from "../components/TestimonialsSection";
export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isArabic = locale === "ar";

  return (
    <main dir={isArabic ? "rtl" : "ltr"} className="w-full overflow-x-hidden">
      <HeroSection />
      <WhatIsFBIT isArabic={isArabic} />

      <OurProgrammes locale={isArabic ? "ar" : "en"} /> 
      <WhyChooseFBT locale={isArabic ? "ar" : "en"} />
      <TestimonialsSection locale={isArabic ? "ar" : "en"} />A
    </main>
  );
}