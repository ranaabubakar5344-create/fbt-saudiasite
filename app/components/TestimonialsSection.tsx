"use client";

import Image from "next/image";
import { useMemo, useRef, useEffect } from "react";
import {
  Quote,
  Star,
  ArrowRight,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

type Testimonial = {
  name: string;
  role: string;
  text: string;
  avatar?: string;
};

type TestimonialsSectionProps = {
  locale?: string;
};

export default function TestimonialsSection({
  locale = "en",
}: TestimonialsSectionProps) {
  const isArabic = locale === "ar";
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);
  const isHoveringRef = useRef(false);

  const content = useMemo(() => {
    return isArabic
      ? {
          eyebrow: "آراء الطلاب",
          title: "ماذا يقول طلابنا عن FBT Saudia",
          subtitle:
            "آراء وتجارب حقيقية من طلابنا حول جودة التعلم، ودعم المدربين، والبيئة التعليمية الحديثة.",
          testimonials: [
  {
    name: "أحمد خالد",
    role: "طالب دبلوم إدارة الأعمال",
    text: "كانت التجربة التعليمية ممتازة ومنظمة جداً، واستفدت كثيراً من أسلوب التدريس العملي والدعم المستمر.",
    avatar: "/testimonials/student-1.jpg",
  },
  {
    name: "سارة محمد",
    role: "طالبة لغة إنجليزية",
    text: "ساعدني البرنامج على تطوير مستواي بشكل واضح، وكانت البيئة التعليمية مريحة ومحفزة للغاية.",
    avatar: "/testimonials/student-2.jpg",
  },
  {
    name: "عبدالله حسن",
    role: "طالب دبلوم تقنية المعلومات",
    text: "أعجبني التركيز على المهارات العملية، وشعرت أن المحتوى مفيد فعلاً لمساري الأكاديمي والمهني.",
    avatar: "/testimonials/student-3.jpg",
  },
  {
    name: "نورة علي",
    role: "طالبة لغة إنجليزية",
    text: "المدربون متعاونون جداً وطريقة الشرح واضحة، مما ساعدني على بناء ثقة أكبر في التواصل.",
    avatar: "/testimonials/student-4.jpg",
  },
  {
    name: "رانا أبو بكر",
    role: "طالبة إدارة الأعمال",
    text: "وفّر لي FBT Saudia بيئة تعليمية داعمة وساعدني على تطوير الثقة في التواصل والمهارات العملية.",
    avatar: "/testimonials/student-5.jpg",
  },
  {
    name: "حسن مالك",
    role: "طالب دبلوم الأمن السيبراني",
    text: "أعجبني الأسلوب المهني في التدريس والطريقة التي يربط بها البرنامج بين التعلم والتطوير المهني العملي.",
    avatar: "/testimonials/student-6.jpg",
  },
  {
    name: "مريم سعيد",
    role: "طالبة لغة إنجليزية",
    text: "كانت الحصص ممتعة ومنظمة بشكل ممتاز، وشعرت براحة أكبر في استخدام اللغة الإنجليزية والتحدث بثقة.",
    avatar: "/testimonials/student-7.jpg",
  },
] as Testimonial[],
          prev: "السابق",
          next: "التالي",
          footer: "ثقة. مهارة. مستقبل.",
        }
      : {
          eyebrow: "Student Testimonials",
          title: "What Our Students Say About FBT Saudia",
          subtitle:
            "Real feedback from our students on learning quality, trainer support, and the modern study experience.",
         testimonials: [
  {
    name: "Ahmed Khalid",
    role: "Business Management Diploma Student",
    text: "The learning experience was excellent and well organised. I especially appreciated the practical teaching style and ongoing support.",
    avatar: "/testimonials/student-1.jpg",
  },
  {
    name: "Sarah Mohammed",
    role: "English Language Student",
    text: "This programme helped me improve my English in a clear and structured way. The environment felt supportive and motivating.",
    avatar: "/testimonials/student-2.jpg",
  },
  {
    name: "Abdullah Hassan",
    role: "Information Technology Diploma Student",
    text: "I really liked the strong focus on practical skills. The content felt useful for both academic and future career growth.",
    avatar: "/testimonials/student-3.jpg",
  },
  {
    name: "Noura Ali",
    role: "English Language Student",
    text: "The trainers were very supportive and the lessons were explained clearly, which helped me build more confidence in communication.",
    avatar: "/testimonials/student-4.jpg",
  },
  {
    name: "Rana Abubakar",
    role: "Cyber Security Diploma Student",
    text: "FBT Saudia gave me a supportive learning environment and helped me build more confidence in both communication and practical skills.",
    avatar: "/ra.jpg",
  },
  {
    name: "Hassan Malik",
    role: "Buisness Management Student",
    text: "I appreciated the professional teaching approach and the way the programme connected learning with practical career development.",
    avatar: "/ra.jpg",
  },
  {
    name: "Mariam Saeed",
    role: "English Language Student",
    text: "The classes were engaging and well structured. I felt more comfortable using English and speaking with confidence after joining.",
    avatar: "/testimonials/student-7.jpg",
  },
] as Testimonial[],
          prev: "Prev",
          next: "Next",
          footer: "Confidence. Skills. Future.",
        };
  }, [isArabic]);

  const scrollByCard = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;

    const card = el.querySelector<HTMLElement>("[data-testimonial-card='true']");
    const width = card?.offsetWidth ?? 360;
    const gap = 20;

    el.scrollBy({
      left: dir * (width + gap),
      behavior: "smooth",
    });
  };

  const autoScrollNext = () => {
    const el = scrollerRef.current;
    if (!el) return;

    const card = el.querySelector<HTMLElement>("[data-testimonial-card='true']");
    const width = card?.offsetWidth ?? 360;
    const gap = 20;
    const moveAmount = width + gap;
    const maxScrollLeft = el.scrollWidth - el.clientWidth;

    if (el.scrollLeft + moveAmount >= maxScrollLeft - 5) {
      el.scrollTo({
        left: 0,
        behavior: "smooth",
      });
    } else {
      el.scrollBy({
        left: moveAmount,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    autoPlayRef.current = setInterval(() => {
      if (!isHoveringRef.current) {
        autoScrollNext();
      }
    }, 3500);

    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, []);

  const getInitials = (name: string) => {
    const parts = name.trim().split(" ").filter(Boolean);
    if (parts.length === 1) return parts[0].slice(0, 1).toUpperCase();
    return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`.toUpperCase();
  };

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-[linear-gradient(180deg,#f8fbff_0%,#eef4fb_55%,#ffffff_100%)] py-16 sm:py-20 lg:py-24"
    >
      {/* subtle background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-80px] top-12 h-[220px] w-[220px] rounded-full bg-[#344fab]/6 blur-[110px]" />
        <div className="absolute right-[-60px] top-20 h-[200px] w-[200px] rounded-full bg-[#d4a437]/8 blur-[110px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#344fab]/20 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* heading */}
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

        {/* controls */}
        <div
          className={`mt-10 flex items-center justify-end gap-3 ${
            isArabic ? "flex-row-reverse" : ""
          }`}
        >
          <button
            onClick={() => scrollByCard(-1)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#344fab]/15 bg-white text-[#0c2340] shadow-sm transition-all duration-300 hover:border-[#344fab]/30 hover:bg-[#f8fbff]"
            aria-label={content.prev}
          >
            {isArabic ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </button>

          <button
            onClick={() => scrollByCard(1)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#344fab] text-white shadow-[0_12px_26px_rgba(52,79,171,0.22)] transition-all duration-300 hover:bg-[#2e4599]"
            aria-label={content.next}
          >
            {isArabic ? (
              <ChevronLeft className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
          </button>
        </div>

        {/* slider */}
        <div className="relative mt-8">
          <div
            ref={scrollerRef}
            onMouseEnter={() => {
              isHoveringRef.current = true;
            }}
            onMouseLeave={() => {
              isHoveringRef.current = false;
            }}
            className="flex gap-5 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [-ms-overflow-style:none] snap-x snap-mandatory"
          >
            <div className="w-1 shrink-0 sm:w-2" />

            {content.testimonials.map((item, index) => (
              <div
                key={index}
                data-testimonial-card="true"
                className="group relative w-[85%] shrink-0 snap-start overflow-hidden rounded-[28px] border border-[#e2e8f0] bg-white p-5 transition-all duration-300 sm:w-[360px] lg:w-[390px]"
              >
                <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#344fab] to-[#d4a437]" />

                <div className="relative z-10">
                  <div
                    className={`flex items-start justify-between gap-4 ${
                      isArabic ? "flex-row-reverse" : ""
                    }`}
                  >
                    <div
                      className={`flex items-center gap-3 ${
                        isArabic ? "flex-row-reverse" : ""
                      }`}
                    >
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[#dbe5f1] bg-[linear-gradient(135deg,#344fab_0%,#4b66d1_100%)]">
                        {item.avatar ? (
                          <Image
                            src={item.avatar}
                            alt={item.name}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-sm font-semibold text-white">
                            {getInitials(item.name)}
                          </div>
                        )}
                      </div>

                      <div className={isArabic ? "text-right" : ""}>
                        <h3 className="text-[17px] font-semibold text-[#0c2340]">
                          {item.name}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-[#344fab]">
                          {item.role}
                        </p>
                      </div>
                    </div>

                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#f5f8ff] text-[#344fab]">
                      <Quote className="h-4 w-4" />
                    </div>
                  </div>

                  <div
                    className={`mt-5 flex items-center gap-1 ${
                      isArabic ? "justify-end" : ""
                    }`}
                  >
                    {[...Array(5)].map((_, starIndex) => (
                      <Star
                        key={starIndex}
                        className="h-3.5 w-3.5 fill-[#d4a437] text-[#d4a437]"
                      />
                    ))}
                  </div>

                  <p
                    className={`mt-4 text-[14px] leading-7 text-slate-600 ${
                      isArabic ? "text-right" : ""
                    }`}
                  >
                    {item.text}
                  </p>

                  <div className="mt-5 h-px w-full bg-[#e8edf5]" />

                  <div
                    className={`mt-4 flex items-center justify-between gap-4 ${
                      isArabic ? "flex-row-reverse" : ""
                    }`}
                  >
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#344fab]">
                      {content.footer}
                    </span>

                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#344fab]/10 bg-[#f8fbff] text-[#344fab] transition duration-300 group-hover:bg-[#344fab] group-hover:text-white">
                      {isArabic ? (
                        <ArrowLeft className="h-4 w-4" />
                      ) : (
                        <ArrowRight className="h-4 w-4" />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <div className="w-1 shrink-0 sm:w-2" />
          </div>
        </div>
      </div>
    </section>
  );
}