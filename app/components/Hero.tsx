"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
// const slides = [
//   {
//     id: 1,
//     image: "/ggl.jpg",
//     title: "Short Courses",
//     subtitle: "That Build Careers",
//     desc: "Practical, industry-relevant short courses tailored to develop professional skills and career readiness.",
//   },
//   {
//     id: 2,
//     image: "/slide.jpg",
//     title: "Diploma Programmes",
//     subtitle: "For Careers",
//     desc: "Comprehensive diploma programmes focused on real-world knowledge, applied learning, and career growth.",
//   },
//   {
//     id: 3,
//     image: "/slid3.jpg",
//     title: "Learn Modern Skills",
//     subtitle: "With Confidence",
//     desc: "Helping learners gain valuable skills through quality training, expert guidance, and flexible study pathways.",
//   },
// ];


const slidesEn = [
  {
    id: 1,
    image: "/ggl.jpg",
    title: "Short Courses",
    subtitle: "That Build Careers",
    desc: "Practical, industry-relevant short courses tailored to develop professional skills and career readiness.",
  },
  {
    id: 2,
    image: "/slide.jpg",
    title: "Diploma Programmes",
    subtitle: "",
    desc: "Comprehensive diploma programmes focused on real-world knowledge, applied learning, and career growth.",
  },
  {
    id: 3,
    image: "/stud.jpg",
    title: "Learn Modern Skills",
    subtitle: "With Confidence",
    desc: "Helping learners gain valuable skills through quality training, expert guidance, and flexible study pathways.",
  },
];

const slidesAr = [
  {
    id: 1,
    image: "/ggl.jpg",
    title: "الدورات القصيرة",
    subtitle: "لبناء المسارات المهنية",
    desc: "دورات قصيرة عملية ومواكبة لسوق العمل، صُممت لتطوير المهارات المهنية وتعزيز الجاهزية الوظيفية.",
  },
  {
    id: 2,
    image: "/slide.jpg",
    title: "برامج الدبلوم",
    subtitle: "للتأهيل المهني",
    desc: "برامج دبلوم شاملة تركز على المعرفة العملية، والتعلم التطبيقي، والنمو المهني.",
  },
  {
    id: 3,
    image: "/slid3.jpg",
    title: "تعلّم المهارات الحديثة",
    subtitle: "بكل ثقة",
    desc: "نساعد المتعلمين على اكتساب مهارات قيّمة من خلال تدريب عالي الجودة، وإرشاد متخصص، ومسارات دراسية مرنة.",
  },
];




export default function HeroSlider() {
    const pathname = usePathname();
  const isArabic = pathname.startsWith("/ar");
  const slides = isArabic ? slidesAr : slidesEn;

  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const SLIDE_TIME = 6000;

  const nextSlide = () => {
    setProgress(0);
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const goToSlide = (index: number) => {
    setProgress(0);
    setCurrent(index);
  };

  useEffect(() => {
    let start = Date.now();

    const animate = () => {
      const elapsed = Date.now() - start;
      const percent = (elapsed / SLIDE_TIME) * 100;

      if (percent >= 100) {
        nextSlide();
        return;
      }

      setProgress(percent);
      timerRef.current = setTimeout(animate, 16);
    };

    animate();

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [current]);

  return (
    <>
      {/* LEFT SCROLL INDICATOR */}
      <div className="fixed bottom-14 left-5 z-40 hidden lg:flex flex-col items-center">
        <div className="mb-3 flex h-[34px] w-[22px] items-start justify-center rounded-full border border-white/45 pt-[5px]">
          <div className="h-[7px] w-[2px] animate-bounce rounded-full bg-white/80" />
        </div>

        <div className="relative mb-3 h-14 w-[1px] overflow-hidden bg-white/20">
          <div
            className="absolute left-0 w-full bg-yellow-400"
            style={{
              height: "40%",
              animation: "scrollLine 1.6s linear infinite",
            }}
          />
        </div>

        <span
          className="text-[10px] font-medium tracking-[0.28em] text-white/85"
          style={{
            writingMode: "vertical-rl",
            transform: "rotate(180deg)",
            textTransform: "uppercase",
          }}
        >
          Scroll to explore
        </span>
      </div>

      {/* RIGHT SOCIAL BAR */}
      <div className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 lg:flex flex-col items-center gap-4">
        <span
          className="text-[10px] font-semibold tracking-[0.28em] text-white/85"
          style={{
            writingMode: "vertical-rl",
            transform: "rotate(180deg)",
            textTransform: "uppercase",
          }}
        >
          Follow Us
        </span>

        <div className="h-7 w-[1px] bg-white/25" />

        <div className="flex flex-col items-center gap-3">
          {[
            { label: "in", aria: "LinkedIn" },
            { label: "ig", aria: "Instagram" },
            { label: "x", aria: "Twitter / X" },
            { label: "yt", aria: "YouTube" },
          ].map((item) => (
            <a
              key={item.aria}
              href="#"
              aria-label={item.aria}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:scale-110 hover:border-yellow-400 hover:bg-yellow-400/10 hover:text-yellow-400"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="h-10 w-[2px] rounded-full bg-yellow-400" />
      </div>

      {/* HERO */}
      <section className="relative h-screen min-h-[760px] w-full overflow-hidden bg-[#081526]">
        {/* background glow blobs */}
        <div className="pointer-events-none absolute inset-0 z-[1]">
          <div className="absolute -left-16 top-[14%] h-[240px] w-[240px] rounded-full bg-[#60a5fa]/10 blur-[120px]" />
          <div className="absolute right-[8%] top-[12%] h-[200px] w-[200px] rounded-full bg-[#93c5fd]/10 blur-[110px]" />
          <div className="absolute bottom-[-50px] right-[20%] h-[260px] w-[260px] rounded-full bg-[#3b82f6]/10 blur-[130px]" />
          <div className="absolute bottom-[12%] left-[26%] h-[170px] w-[170px] rounded-full bg-white/8 blur-[100px]" />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={slides[current].id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0"
          >
            <motion.div
              initial={{ scale: 1.08 }}
              animate={{ scale: 1 }}
              transition={{ duration: 6 }}
              className="absolute inset-0"
            >
              <Image
                src={slides[current].image}
                alt={slides[current].title}
                fill
                priority
                className="object-cover brightness-[1.08]"
              />
            </motion.div>

            {/* lighter premium overlays */}
            <div className="absolute inset-0 bg-black/4" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,8,20,0.34)_0%,rgba(3,8,20,0.18)_24%,rgba(3,8,20,0.04)_52%,rgba(7,25,61,0.04)_74%,rgba(7,25,61,0.12)_100%)]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071a3d]/30 via-[#071a3d]/5 to-transparent" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_24%,rgba(96,165,250,0.16),transparent_26%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_62%_88%,rgba(59,130,246,0.14),transparent_34%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_22%,rgba(255,255,255,0.10),transparent_24%)]" />

            {/* spotlight around text area */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_42%,rgba(255,255,255,0.10),transparent_24%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_34%_58%,rgba(96,165,250,0.10),transparent_28%)]" />
          </motion.div>
        </AnimatePresence>

        {/* CONTENT */}
<div className="absolute inset-0 z-20 flex items-start px-6 pt-[180px] sm:px-10 sm:pt-[190px] lg:px-24 lg:pt-[170px] xl:px-28 xl:pt-[180px]"><div
  className={`max-w-[780px] ${isArabic ? "ml-auto text-right" : "text-left"}`}
  dir={isArabic ? "rtl" : "ltr"}
> 
  
             <motion.div
              key={`label-${current}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-5 inline-flex items-center gap-3  px-4 py-2 text-[11px] font-medium uppercase tracking-[0.28em] text-white/90 backdrop-blur-md shadow-[0_8px_30px_rgba(37,99,235,0.10)]"
            >
            </motion.div>

            <motion.div
  key={`title-${current}`}
  initial={{ y: 34, opacity: 0 }}
  animate={{ y: 0, opacity: 1 }}
  exit={{ y: 18, opacity: 0 }}
  transition={{ duration: 0.7 }}
  className="relative"
>
  <div className="mb-5 flex items-center gap-4">
    <span className="h-[2px] w-14 rounded-full bg-yellow-400 shadow-[0_0_16px_rgba(250,204,21,0.8)]" />
    <span className="text-[11px] font-medium uppercase tracking-[0.35em] text-white/80">
      Professional Education
    </span>
  </div>

  <h1 className="text-white drop-shadow-[0_12px_34px_rgba(0,0,0,0.18)]">
    <span className="block text-[48px] font-semibold leading-[0.92] sm:text-[60px] lg:text-[78px] xl:text-[88px] 2xl:text-[96px] [text-shadow:0_0_40px_rgba(255,255,255,0.16)]">
      {slides[current].title}
    </span>

    <span className="mt-3 block text-[30px] font-light leading-[1.02] text-white/95 sm:text-[40px] lg:text-[54px] xl:text-[62px] [text-shadow:0_0_28px_rgba(255,255,255,0.10)]">
      {slides[current].subtitle}
    </span>
  </h1>

</motion.div>
            <motion.p
              key={`desc-${current}`}
              initial={{ y: 26, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 14, opacity: 0 }}
              transition={{ duration: 0.7, delay: 0.12 }}
              className="mt-7 max-w-[620px] text-base leading-8 text-white/90 drop-shadow-[0_6px_16px_rgba(0,0,0,0.10)] sm:text-lg"
            >
              {slides[current].desc}
            </motion.p>
          </div>
        </div>

        {/* BOTTOM AREA */}
        <div className="absolute bottom-0 left-0 z-30 w-full px-6 pb-8 sm:px-10 lg:px-24 xl:px-28">
          <div className="mb-5 h-[2px] w-full overflow-hidden rounded-full bg-white/20">
            <div
              className="h-full bg-yellow-400 shadow-[0_0_22px_rgba(250,204,21,0.9)] transition-all duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex flex-wrap items-end gap-4 sm:gap-5">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                onClick={() => goToSlide(index)}
                type="button"
                className={`group relative h-[78px] w-[118px] overflow-hidden rounded-2xl border transition-all duration-300 sm:h-[88px] sm:w-[140px] ${
                  current === index
                    ? "scale-[1.03] border-yellow-400 shadow-[0_12px_36px_rgba(0,0,0,0.18),0_0_24px_rgba(250,204,21,0.22)]"
                    : "border-white/10 opacity-80 hover:opacity-100"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              >
                <Image
                  src={slide.image}
                  alt={`Thumbnail ${index + 1}`}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/12" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.10),transparent_40%)] opacity-0 transition duration-500 group-hover:opacity-100" />
                {current === index && (
                  <div className="absolute inset-0 ring-2 ring-yellow-400" />
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      <style jsx global>{`
        @keyframes scrollLine {
          0% {
            top: -40%;
          }
          100% {
            top: 140%;
          }
        }
      `}</style>
    </>
  );
}