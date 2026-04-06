"use client";

import Link from "next/link";
import Image from "next/image";
import { Search, ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const pathname = usePathname();
  const router = useRouter();

  const isArabic = pathname.startsWith("/ar");
  const currentLocale = isArabic ? "/ar" : "/en";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const navItems = isArabic
    ? [
        { label: "الرئيسية", href: "/" },
        { label: "من نحن", href: "/about", dropdown: true },
        { label: "جائزة التميز", href: "/excellence-award" },
        { label: "الخدمات", href: "/services" },
        { label: "المركز الإعلامي", href: "/media-center", dropdown: true },
        { label: "اتصل بنا", href: "/contact" },
      ]
    : [
        { label: "Home", href: "/" },
        { label: "About us", href: "/about", dropdown: true },
        { label: "Excellence Award", href: "/excellence-award" },
        { label: "Services", href: "/services" },
        { label: "Media Center", href: "/media-center", dropdown: true },
        { label: "Contact us", href: "/contact" },
      ];

  const handleLanguageToggle = () => {
    let newPath = pathname;

    if (pathname.startsWith("/ar")) {
      newPath = pathname.replace(/^\/ar/, "/en");
    } else if (pathname.startsWith("/en")) {
      newPath = pathname.replace(/^\/en/, "/ar");
    } else {
      newPath = `/ar${pathname === "/" ? "" : pathname}`;
    }

    router.push(newPath);
    setMobileOpen(false);
  };

  return (
    <>
      <header
        dir={isArabic ? "rtl" : "ltr"}
        className={`fixed left-0 top-0 z-50 w-full [font-family:var(--font-poppins)] transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-xl shadow-[0_10px_35px_rgba(15,23,42,0.10)]"
            : "bg-transparent"
        }`}
      >
        <div
          className={`border-b transition-all duration-300 ${
            scrolled ? "border-slate-200/80" : "border-white/10"
          }`}
        >
          <div
            className={`mx-auto flex max-w-[1600px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-10 xl:px-14 transition-all duration-300 ${
              scrolled ? "py-3" : "py-4"
            }`}
          >
            {/* Logo */}
            <Link
              href={currentLocale}
              className="relative z-[60] shrink-0"
              onClick={() => setMobileOpen(false)}
            >
              <div
                className={`relative transition-all duration-300 ${
                 scrolled
  ? "h-[60px] w-[180px] sm:h-[65px] sm:w-[200px] lg:h-[78px] lg:w-[230px]"
  : "h-[70px] w-[210px] sm:h-[80px] sm:w-[240px] lg:h-[98px] lg:w-[285px]"
                }`}
              >
                <Image
                  src="/lggo.png"
                  alt="Logo"
                  fill
                  priority
                  className={`object-contain ${
                    isArabic ? "object-right" : "object-left"
                  }`}
                />
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav
              className={`hidden min-w-0 xl:flex items-center justify-center gap-5 2xl:gap-7 transition-colors duration-300 ${
                scrolled ? "text-[#0f172a]" : "text-white"
              }`}
            >
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={`${currentLocale}${item.href}`}
                  className={`group flex shrink-0 items-center gap-1 whitespace-nowrap text-[13px] xl:text-[14px] 2xl:text-[15px] font-medium tracking-[0.2px] transition ${
                    scrolled
                      ? "hover:text-[#344fab]"
                      : "hover:text-[#D4A437]"
                  }`}
                >
                  <span className="leading-none">{item.label}</span>
                  {item.dropdown && <ChevronDown className="h-4 w-4 shrink-0" />}
                </Link>
              ))}
            </nav>

            {/* Right Side */}
            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <button
                aria-label="Search"
                className={`hidden sm:flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl border transition duration-300 ${
                  scrolled
                    ? "border-slate-300 text-[#0f172a] hover:bg-slate-100"
                    : "border-white/60 text-white hover:bg-white/10"
                }`}
              >
                <Search className="h-5 w-5" />
              </button>

              <button
                aria-label="Toggle Language"
                onClick={handleLanguageToggle}
                className={`flex h-10 min-w-[56px] sm:h-11 sm:min-w-[68px] items-center justify-center rounded-xl border px-3 sm:px-4 text-sm sm:text-base transition duration-300 ${
                  scrolled
                    ? "border-slate-300 text-[#0f172a] hover:bg-slate-100"
                    : "border-white/60 text-white hover:bg-white/10"
                }`}
              >
                {isArabic ? "EN" : "ع"}
              </button>

              <button
                onClick={() => setMobileOpen(true)}
                className={`flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl border transition duration-300 xl:hidden ${
                  scrolled
                    ? "border-slate-300 text-[#0f172a] hover:bg-slate-100"
                    : "border-white/60 text-white hover:bg-white/10"
                }`}
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-[70] xl:hidden transition-all duration-300 ${
          mobileOpen
            ? "pointer-events-auto bg-black/55 opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <button
          aria-label="Close menu overlay"
          className="absolute inset-0 h-full w-full cursor-default"
          onClick={() => setMobileOpen(false)}
        />

        <div
          dir={isArabic ? "rtl" : "ltr"}
          className={`absolute top-0 h-full w-[88%] max-w-[380px] overflow-y-auto bg-[#0f1f52] p-5 text-white shadow-2xl transition-transform duration-300 sm:w-[78%] sm:p-6 ${
            isArabic ? "left-0" : "right-0"
          } ${
            mobileOpen
              ? "translate-x-0"
              : isArabic
              ? "-translate-x-full"
              : "translate-x-full"
          }`}
        >
          {/* Top Row */}
          <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <p className="text-lg font-semibold">
                {isArabic ? "القائمة" : "Menu"}
              </p>
              <p className="mt-1 text-xs text-white/60">
                {isArabic ? "استكشف الصفحات" : "Explore pages"}
              </p>
            </div>

            <button
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 transition hover:bg-white/10"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Mobile Actions */}
          <div className="mb-6 grid grid-cols-2 gap-3">
            <button
              aria-label="Search"
              className="flex h-11 items-center justify-center gap-2 rounded-xl border border-white/20 text-sm font-medium transition hover:bg-white/10"
            >
              <Search className="h-4 w-4" />
              <span>{isArabic ? "بحث" : "Search"}</span>
            </button>

            <button
              onClick={handleLanguageToggle}
              className="flex h-11 items-center justify-center rounded-xl border border-white/20 text-sm font-medium transition hover:bg-white/10"
            >
              {isArabic ? "English" : "العربية"}
            </button>
          </div>

          {/* Nav Links */}
          <nav className="flex flex-col">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={`${currentLocale}${item.href}`}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between border-b border-white/10 py-4 text-[15px] font-medium transition hover:text-[#D4A437]"
              >
                <span>{item.label}</span>
                {item.dropdown ? (
                  <ChevronDown className="h-4 w-4 opacity-70" />
                ) : null}
              </Link>
            ))}
          </nav>

          {/* Bottom CTA / Logo area */}
          <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-sm font-semibold">
              {isArabic
                ? "معهد المستقبل للأعمال والتكنولوجيا"
                : "Future Business & Technology Institute"}
            </p>
            <p className="mt-2 text-xs leading-6 text-white/70">
              {isArabic
                ? "تعليم حديث، مهارات عملية، واستعداد مهني للمستقبل."
                : "Modern learning, practical skills, and career readiness for the future."}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}