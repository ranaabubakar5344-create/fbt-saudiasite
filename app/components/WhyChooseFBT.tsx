import Link from "next/link";
import {
  BriefcaseBusiness,
  GraduationCap,
  MonitorSmartphone,
  Users,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";

type WhyChooseFBTProps = {
  locale?: string;
};

export default function WhyChooseFBT({
  locale = "en",
}: WhyChooseFBTProps) {
  const isArabic = locale === "ar";

  const content = isArabic
    ? {
        eyebrow: "لماذا تختار FBT",
        title: "ابنِ مستقبلك المهني مع FBT Saudia",
        subtitle:
          "نقدّم تجربة تعليمية عملية وحديثة تساعد الطلاب والمهنيين على تطوير المهارات، وبناء الثقة، والاستعداد لفرص أفضل في المستقبل.",
        cards: [
          {
            title: "برامج تركّز على المسار المهني",
            desc: "برامج دبلوم ولغة إنجليزية مصممة لتطوير المهارات العملية والمعرفة التي يحتاجها الطلاب في الواقع المهني.",
            icon: BriefcaseBusiness,
          },
          {
            title: "مدربون ذوو خبرة",
            desc: "التعلّم مع مدربين ذوي خبرة يقدّمون إرشاداً واضحاً ونهجاً عملياً داخل بيئة تعليمية داعمة.",
            icon: GraduationCap,
          },
          {
            title: "تعلّم مرن وحديث",
            desc: "نوفّر أساليب تعلّم مرنة وتجربة تعليمية حديثة تناسب احتياجات الطلاب والمهنيين.",
            icon: MonitorSmartphone,
          },
          {
            title: "دعم يركّز على الطالب",
            desc: "من بداية الرحلة إلى التقدّم الأكاديمي، نحرص على دعم الطالب في كل خطوة بثقة ووضوح.",
            icon: Users,
          },
        ],
        ctaTitle: "ابدأ خطوتك القادمة مع FBT Saudia",
        ctaText:
          "استكشف برامجنا واختر المسار الذي يساعدك على تطوير مهاراتك وبناء مستقبلك المهني.",
        primary: "استكشف البرامج",
        secondary: "تواصل معنا",
      }
    : {
        eyebrow: "Why Choose FBT",
        title: "Build Your Career with FBT Saudia",
        subtitle:
          "We provide a modern, practical learning experience designed to help students and professionals build skills, confidence, and stronger future opportunities.",
        cards: [
          {
            title: "Career-Focused Programmes",
            desc: "Diploma and English programmes designed to build practical skills and relevant knowledge for real academic and professional growth.",
            icon: BriefcaseBusiness,
          },
          {
            title: "Experienced Trainers",
            desc: "Learn from experienced trainers who bring clear guidance, practical teaching, and supportive classroom delivery.",
            icon: GraduationCap,
          },
          {
            title: "Flexible Modern Learning",
            desc: "A modern learning environment with flexible delivery approaches that support both students and working professionals.",
            icon: MonitorSmartphone,
          },
          {
            title: "Student-Centred Support",
            desc: "From getting started to progressing with confidence, we support learners at every stage of their journey.",
            icon: Users,
          },
        ],
        ctaTitle: "Take the Next Step with FBT Saudia",
        ctaText:
          "Explore our programmes and choose a pathway that helps you strengthen your skills and move forward with confidence.",
        primary: "Explore Programmes",
        secondary: "Contact Us",
      };

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f7fafe_45%,#eef4fb_100%)] py-16 sm:py-20 lg:py-24"
    >
      {/* background glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-90px] top-10 h-[240px] w-[240px] rounded-full bg-[#344fab]/8 blur-[110px]" />
        <div className="absolute right-[-70px] top-24 h-[220px] w-[220px] rounded-full bg-[#d4a437]/10 blur-[110px]" />
        <div className="absolute bottom-[-80px] left-[30%] h-[220px] w-[220px] rounded-full bg-[#344fab]/8 blur-[120px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#344fab]/20 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* top intro */}
        <div className={`mx-auto max-w-3xl ${isArabic ? "text-right" : "text-center"}`}>
          <div
            className={`mb-5 inline-flex items-center gap-3 rounded-full border border-[#344fab]/12 bg-white/80 px-4 py-2 shadow-sm ${
              isArabic ? "flex-row-reverse" : ""
            }`}
          >
            <span className="h-2 w-2 rounded-full bg-[#d4a437]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#344fab]">
              {content.eyebrow}
            </span>
          </div>

          <h2 className="text-4xl font-semibold leading-[1.05] text-[#2a4ba8] sm:text-5xl lg:text-[56px]">
            {content.title}
          </h2>

          <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
            {content.subtitle}
          </p>
        </div>

        {/* cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {content.cards.map((card, index) => {
            const Icon = card.icon;

            return (
              <div
                key={index}
                className="group relative overflow-hidden rounded-[28px] border border-[#dbe5f1] bg-white/90 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_22px_60px_rgba(15,23,42,0.10)]"
              >
                <div className="absolute inset-x-0 top-0 h-4 bg-gradient-to-r from-[#344fab] via-[#5c73cf] to-[#d4a437]" />
                <div className="absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100 bg-[linear-gradient(135deg,rgba(52,79,171,0.04)_0%,rgba(212,164,55,0.05)_100%)]" />

                <div className={`relative z-10 ${isArabic ? "text-right" : ""}`}>
                  <div
                    className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#344fab_0%,#4964cc_100%)] text-white shadow-[0_12px_24px_rgba(52,79,171,0.22)] ${
                      isArabic ? "mr-auto" : ""
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="text-xl font-semibold leading-snug text-[#0c2340]">
                    {card.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {card.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA panel */}
        <div className="mt-12 overflow-hidden rounded-[34px] border border-[#dbe5f1] bg-[linear-gradient(135deg,#0c2340_0%,#17345f_58%,#23467a_100%)] p-8 shadow-[0_24px_80px_rgba(12,35,64,0.16)] sm:p-10">
          <div className="relative">
            <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#d4a437]/15 blur-3xl" />
            <div className="pointer-events-none absolute -left-10 bottom-0 h-24 w-24 rounded-full bg-[#5b75db]/20 blur-3xl" />

            <div
              className={`relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between ${
                isArabic ? "lg:flex-row-reverse" : ""
              }`}
            >
              <div className={`max-w-2xl ${isArabic ? "text-right" : ""}`}>
                <h3 className="text-3xl font-semibold leading-tight text-white sm:text-4xl">
                  {content.ctaTitle}
                </h3>
                <p className="mt-4 text-sm leading-7 text-white/80 sm:text-base">
                  {content.ctaText}
                </p>
              </div>

              <div
                className={`flex flex-col gap-3 sm:flex-row ${
                  isArabic ? "sm:flex-row-reverse" : ""
                }`}
              >
                <Link
                  href="/training-programs"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#d4a437] px-6 py-3.5 text-sm font-semibold text-[#0c2340] shadow-[0_12px_28px_rgba(212,164,55,0.28)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#e1b346]"
                >
                  {content.primary}
                  {isArabic ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-white/15"
                >
                  {content.secondary}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}