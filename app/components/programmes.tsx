"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import Link from "next/link";

type Programme = {
  title: string;
  href: string;
  image: string;
};

type Dir = -1 | 0 | 1;

type ProgrammeSliderProps = {
  locale?: string;
};

export default function ProgrammeSlider({
  locale = "en",
}: ProgrammeSliderProps) {
  const isArabic = locale === "ar";

  const items = useMemo<Programme[]>(
    () =>
      isArabic
        ? [
            {
              title: "دبلوم إدارة الأعمال",
              href: "/programmes/diploma-business-management",
              image: "/buis.jpg",
            },
            {
              title: "دبلوم تقنية المعلومات",
              href: "/programmes/diploma-information-technology",
              image: "/adv.jpg",
            },
            {
              title: "دبلوم الأمن السيبراني والشبكات",
              href: "/programmes/diploma-cyber-security-networking",
              image: "/cyber.webp",
            },
            {
              title: "الإنجليزية للمبتدئين",
              href: "/programmes/english-for-beginners",
              image: "/img4.jpg",
            },
            {
              title: "الإنجليزية للمستوى المتوسط",
              href: "/programmes/english-for-intermediate",
              image: "/img5.jpg",
            },
            {
              title: "الإنجليزية المتقدمة",
              href: "/programmes/advanced-english",
              image: "/img6.jpg",
            },
          ]
        : [
            {
              title: "Diploma in Business Management",
              href: "/programmes/diploma-business-management",
              image: "/buis.jpg",
            },
            {
              title: "Diploma in Information Technology",
              href: "/programmes/diploma-information-technology",
              image: "/adv.jpg",
            },
            {
              title: "Diploma in Cyber Security and Networking",
              href: "/programmes/diploma-cyber-security-networking",
              image: "/cyber.webp",
            },
            {
              title: "English for Beginners",
              href: "/programmes/english-for-beginners",
              image: "/img4.jpg",
            },
            {
              title: "English for Intermediate",
              href: "/programmes/english-for-intermediate",
              image: "/img5.jpg",
            },
            {
              title: "Advanced English",
              href: "/programmes/advanced-english",
              image: "/img6.jpg",
            },
          ],
    [isArabic]
  );

  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const isDown = useRef(false);
  const startX = useRef(0);
  const startScroll = useRef(0);
  const moved = useRef(false);
  const DRAG_SPEED = 1.8;
  const MOVE_THRESHOLD = 6;
  const [pressed, setPressed] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [cursor, setCursor] = useState({
    x: 0,
    y: 0,
    visible: false,
    dir: 0 as Dir,
  });
  const lastClientX = useRef(0);

  const updateCursor = (clientX: number, clientY: number) => {
    const dx = clientX - lastClientX.current;
    lastClientX.current = clientX;

    let dir: Dir = 0;
    if (dx > 2) dir = 1;
    else if (dx < -2) dir = -1;

    setCursor((p) => ({ ...p, x: clientX, y: clientY, visible: true, dir }));
  };

  const onPointerEnter = (e: React.PointerEvent) => {
    lastClientX.current = e.clientX;
    updateCursor(e.clientX, e.clientY);
  };

  const onPointerLeave = () => {
    if (!isDown.current) {
      setCursor((p) => ({ ...p, visible: false, dir: 0 }));
    }
  };

  const onPointerDown = (e: React.PointerEvent) => {
    const el = scrollerRef.current;
    if (!el) return;

    try {
      if (e.pointerType !== "mouse") {
        e.currentTarget.setPointerCapture(e.pointerId);
      }
    } catch {}

    isDown.current = true;
    moved.current = false;
    setPressed(true);
    setDragging(false);

    const rect = el.getBoundingClientRect();
    startX.current = e.clientX - rect.left;
    startScroll.current = el.scrollLeft;

    updateCursor(e.clientX, e.clientY);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    updateCursor(e.clientX, e.clientY);

    const el = scrollerRef.current;
    if (!el || !isDown.current) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const dx = x - startX.current;

    if (!moved.current && Math.abs(dx) > MOVE_THRESHOLD) {
      moved.current = true;
      setDragging(true);
    }

    if (moved.current) {
      e.preventDefault();
      el.scrollLeft = startScroll.current - dx * DRAG_SPEED;
    }
  };

  const endPointer = () => {
    isDown.current = false;
    setPressed(false);
    setDragging(false);
    moved.current = false;
  };

  const onPointerUp = () => endPointer();
  const onPointerCancel = () => endPointer();

  const scrollByCard = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;

    const card = el.querySelector<HTMLElement>("[data-card='true']");
    const w = card?.offsetWidth ?? 360;
    const gap = 24;

    el.scrollBy({ left: dir * (w + gap), behavior: "smooth" });
  };

  const cursorLabel = isArabic
    ? pressed
      ? cursor.dir === -1
        ? "←"
        : cursor.dir === 1
        ? "→"
        : "↔"
      : "اسحب"
    : pressed
    ? cursor.dir === -1
      ? "←"
      : cursor.dir === 1
      ? "→"
      : "↔"
    : "DRAG";

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="relative w-full overflow-hidden bg-[linear-gradient(180deg,#f8fbff_0%,#eef4fb_48%,#f7f9fc_100%)] text-[#0f172a]"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#344fab]/25 to-transparent" />
        <div className="absolute left-[-120px] top-[-40px] h-[320px] w-[320px] rounded-full bg-[#344fab]/10 blur-[120px]" />
        <div className="absolute right-[-90px] top-[40px] h-[260px] w-[260px] rounded-full bg-[#d4a437]/12 blur-[120px]" />
        <div className="absolute bottom-[-100px] left-[30%] h-[280px] w-[280px] rounded-full bg-[#344fab]/8 blur-[130px]" />
      </div>

      <div className="relative w-full px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className={`max-w-3xl ${isArabic ? "lg:text-right" : ""}`}>
              <h2 className="text-4xl font-semibold leading-[1.02] text-[#0c2340] sm:text-5xl lg:text-[58px]">
                {isArabic ? "استكشف برامج FBT" : "Explore FBT"}
                <span className="block text-[#344fab]">
                  {isArabic ? "مسارات التعلم" : "learning pathways"}
                </span>
              </h2>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                {isArabic
                  ? "برامج دبلوم وبرامج لغة إنجليزية مصممة بأسلوب تعليمي حديث، وتقديم احترافي، ومسارات عملية تناسب الطلاب والمهنيين."
                  : "Career-focused diploma and English programmes designed with a modern learning approach, premium delivery, and practical progression for students and professionals."}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => scrollByCard(-1)}
                className="inline-flex items-center justify-center rounded-full border border-[#344fab]/15 bg-white px-5 py-3 text-sm font-semibold text-[#0c2340] shadow-[0_12px_30px_rgba(15,23,42,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#344fab]/30 hover:bg-[#f8fbff] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#344fab]/40"
                aria-label={isArabic ? "البرامج السابقة" : "Previous programmes"}
              >
                {isArabic ? "السابق →" : "← Prev"}
              </button>

              <button
                onClick={() => scrollByCard(1)}
                className="inline-flex items-center justify-center rounded-full bg-[#344fab] px-5 py-3 text-sm font-semibold text-white shadow-[0_14px_34px_rgba(52,79,171,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2e4599] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#344fab]/50"
                aria-label={isArabic ? "البرامج التالية" : "Next programmes"}
              >
                {isArabic ? "التالي ←" : "Next →"}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 w-full">
          <div className="relative w-full">
            <div
              className={`
                pointer-events-none fixed z-50 hidden md:block
                transition-opacity duration-150
                ${cursor.visible ? "opacity-100" : "opacity-0"}
              `}
              style={{
                transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0)`,
              }}
            >
              <div className="relative -translate-x-1/2 -translate-y-1/2">
                <div
                  className={`
                    flex h-14 w-14 items-center justify-center rounded-full
                    border border-white/70 bg-white/80 backdrop-blur-md
                    text-xs font-bold tracking-widest text-[#0c2340]
                    ${pressed ? "scale-110" : "scale-100"}
                  `}
                >
                  {cursorLabel}
                </div>
              </div>
            </div>

            <div
              ref={scrollerRef}
              onPointerEnter={onPointerEnter}
              onPointerLeave={onPointerLeave}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerCancel}
              onDragStart={(e) => e.preventDefault()}
              style={{ touchAction: "pan-y" }}
              className={`
                flex gap-7 overflow-x-auto pb-5 scroll-smooth
                snap-x snap-proximity
                [scrollbar-width:none] [-ms-overflow-style:none]
                md:cursor-none
                ${pressed ? "select-none" : ""}
              `}
            >
              <div className="w-4 flex-shrink-0 sm:w-6 lg:w-8" />

              {items.map((p) => (
                <Link
                  key={p.href}
                  href={p.href}
                  data-card="true"
                  className={`
                    group relative snap-start shrink-0 overflow-hidden rounded-[32px]
                    w-[86%] sm:w-[440px] lg:w-[500px]
                    h-[400px] sm:h-[440px]
                    bg-white
                    transition-all duration-300 ease-out
                  `}
                  onClick={(e) => {
                    if (dragging) {
                      e.preventDefault();
                      e.stopPropagation();
                    }
                  }}
                >
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(max-width: 640px) 86vw, (max-width: 1024px) 440px, 500px"
                    className="object-cover transition duration-700 ease-out group-hover:scale-110"
                    draggable={false}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20 transition-opacity duration-300 group-hover:from-black/80 group-hover:via-black/40" />

                  <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100 bg-[linear-gradient(135deg,rgba(52,79,171,0.08)_0%,rgba(52,79,171,0.14)_45%,rgba(212,164,55,0.12)_100%)]" />

                  <div className="absolute bottom-0 left-0 right-0 h-1 w-0 bg-[#d4a437] transition-all duration-500 ease-out group-hover:w-full" />

                  <div
                    className={`absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-7 ${
                      isArabic ? "flex-row-reverse text-right" : ""
                    }`}
                  >
                    <div className="max-w-[80%]">
                      <h3 className="text-[24px] font-bold leading-tight tracking-tight text-white drop-shadow-lg sm:text-[30px]">
                        {p.title}
                      </h3>
                    </div>

                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm text-white transition-all duration-300 group-hover:scale-110 group-hover:bg-[#344fab] group-hover:text-white group-hover:shadow-lg">
                      {isArabic ? "←" : "→"}
                    </span>
                  </div>
                </Link>
              ))}

              <div className="w-4 flex-shrink-0 sm:w-6 lg:w-8" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}