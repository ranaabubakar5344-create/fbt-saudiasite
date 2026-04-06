"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function WhatIsFBIT({
  isArabic = false,
}: {
  isArabic?: boolean;
}) {
  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-[#f6f8fc] py-16 sm:py-20 lg:py-32"
    >
      {/* soft background shapes */}
      <div className="pointer-events-none absolute inset-0">
        
        <div className="absolute left-[-120px] top-10 h-[220px] w-[220px] rounded-full bg-[#344fab]/10 blur-[100px] sm:h-[260px] sm:w-[260px] sm:blur-[120px]" />
        <div className="absolute right-[-80px] top-20 h-[200px] w-[200px] rounded-full bg-[#344fab]/8 blur-[95px] sm:h-[240px] sm:w-[240px] sm:blur-[110px]" />
        <div className="absolute bottom-[-100px] left-[20%] h-[220px] w-[220px] rounded-full bg-[#d4a437]/10 blur-[100px] sm:h-[280px] sm:w-[280px] sm:blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className={isArabic ? "text-right" : "text-left"}
          >
            <div
              className={`mb-5 flex items-center gap-3 sm:mb-6 sm:gap-4 ${
                isArabic ? "justify-end" : "justify-start"
              }`}
            >
              {!isArabic && (
                <span className="h-[2px] w-10 rounded-full bg-[#344fab] sm:w-16" />
              )}
              <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#344fab]/80 sm:text-[11px] sm:tracking-[0.34em]">
                {isArabic ? "عن المعهد" : "About FBIT"}
              </span>
              {isArabic && (
                <span className="h-[2px] w-10 rounded-full bg-[#344fab] sm:w-16" />
              )}
            </div>

            <h2 className="max-w-[650px] text-[38px] font-semibold leading-[0.95] text-[#0f172a] sm:text-5xl lg:text-[64px]">
              {isArabic ? (
                <>
                  منصة تعليمية
                  <br />
                  <span className="text-[#344fab]">حديثة للمستقبل</span>
                </>
              ) : (
                <>
                  A modern learning
                  <br />
                  <span className="text-[#344fab]">destination for future skills</span>
                </>
              )}
            </h2>

            <p className="mt-6 max-w-[620px] text-[15px] leading-7 text-[#475569] sm:mt-8 sm:text-base sm:leading-8 lg:text-lg">
              {isArabic
                ? "معهد المستقبل للأعمال والتكنولوجيا يقدم بيئة تعليمية حديثة تركز على الدورات القصيرة، وبرامج الدبلوم، والتدريب المهني المصمم لبناء المهارات العملية وتعزيز الجاهزية المهنية."
                : "Future Business & Technology Institute delivers a modern educational environment focused on short courses, diploma programmes, and professional training designed to build practical skills and career readiness."}
            </p>

            <div className="mt-8 grid gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4">
              {[
                isArabic ? "دورات قصيرة عملية" : "Practical short courses",
                isArabic ? "برامج دبلوم مهنية" : "Career-focused diplomas",
                isArabic ? "تعلم مرن وحديث" : "Flexible modern learning",
                isArabic ? "تأهيل لسوق العمل" : "Workforce readiness",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-[#dbe4ff] bg-white px-4 py-4 shadow-[0_10px_30px_rgba(52,79,171,0.06)] sm:px-5"
                >
                  <div
                    className={`flex items-center gap-3 ${
                      isArabic ? "flex-row-reverse" : ""
                    }`}
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-[#d4a437]" />
                    <span className="text-sm font-medium leading-6 text-[#0f172a] sm:text-[15px]">
                      {item}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div
              className={`mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-4 ${
                isArabic ? "sm:justify-end" : "sm:justify-start"
              }`}
            >
              <button className="w-full rounded-full bg-[#344fab] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(52,79,171,0.22)] transition hover:scale-[1.02] hover:bg-[#2c4397] sm:w-auto sm:px-7">
                {isArabic ? "استكشف البرامج" : "Explore Programmes"}
              </button>

              <button className="w-full rounded-full border border-[#cfd8f6] bg-white px-6 py-3 text-sm font-semibold text-[#344fab] transition hover:border-[#344fab] hover:bg-[#344fab]/5 sm:w-auto sm:px-7">
                {isArabic ? "اعرف المزيد" : "Learn More"}
              </button>
            </div>
          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="relative mt-4 lg:mt-0"
          >
            <div className="relative">
              <div className="relative overflow-hidden rounded-[24px] bg-[#344fab] p-2.5 shadow-[0_24px_60px_rgba(52,79,171,0.18)] sm:rounded-[30px] sm:p-3 lg:rounded-[34px]">
                <div className="relative h-[360px] overflow-hidden rounded-[20px] sm:h-[460px] sm:rounded-[24px] lg:h-[500px] lg:rounded-[28px]">
                  <Image
                    src="/slide.jpg"
                    alt="FBIT students"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.02)_0%,rgba(15,23,42,0.10)_50%,rgba(15,23,42,0.38)_100%)]" />
                </div>
              </div>

              {/* top floating badge */}
              <div
                className={`absolute top-[-16px] z-20 ${
                  isArabic ? "left-3 sm:left-6 lg:left-8" : "right-3 sm:right-6 lg:right-8"
                } max-w-[calc(100%-24px)] rounded-full border border-[#dbe4ff] bg-white px-4 py-2.5 shadow-[0_12px_30px_rgba(15,23,42,0.08)] sm:top-[-20px] sm:px-5 sm:py-3`}
              >
                <div
                  className={`flex items-center gap-3 ${
                    isArabic ? "flex-row-reverse" : ""
                  }`}
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-[#d4a437]" />
                  <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#344fab] sm:text-[11px] sm:tracking-[0.28em]">
                    {isArabic ? "تعليم احترافي" : "Professional Learning"}
                  </span>
                </div>
              </div>

              {/* bottom floating card */}
              <div
                className={`relative z-20 mt-4 w-full max-w-[260px] rounded-[24px] bg-white p-5 shadow-[0_20px_60px_rgba(15,23,42,0.14)] sm:absolute sm:bottom-6 sm:mt-0 sm:max-w-[280px] sm:p-6 lg:bottom-8 ${
                  isArabic
                    ? "mr-auto sm:right-[-14px] lg:right-[-24px]"
                    : "ml-auto sm:left-[-14px] lg:left-[-24px]"
                }`}
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#64748b] sm:text-[11px] sm:tracking-[0.3em]">
                  {isArabic ? "لماذا FBIT" : "Why FBIT"}
                </p>

                <h3 className="mt-3 text-[26px] font-semibold leading-[1.02] text-[#0f172a] sm:text-[30px]">
                  {isArabic ? (
                    <>
                      مهارات
                      <br />
                      وثقة
                      <br />
                      ونمو مهني
                    </>
                  ) : (
                    <>
                      Skills,
                      <br />
                      confidence,
                      <br />
                      and growth
                    </>
                  )}
                </h3>

                <div className="mt-5 h-[3px] w-20 rounded-full bg-[#d4a437]" />
              </div>
            </div>

            {/* stats row */}
            <div className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-3 sm:gap-4">
              <div className="rounded-[20px] border border-[#dbe4ff] bg-white p-4 shadow-[0_10px_30px_rgba(52,79,171,0.06)] sm:rounded-[24px] sm:p-5">
                <h4 className="text-2xl font-semibold text-[#344fab] sm:text-3xl">
                  20+
                </h4>
                <p className="mt-2 text-sm leading-6 text-[#64748b]">
                  {isArabic ? "دورات وفرص تدريب" : "Courses & training options"}
                </p>
              </div>

              <div className="rounded-[20px] border border-[#dbe4ff] bg-white p-4 shadow-[0_10px_30px_rgba(52,79,171,0.06)] sm:rounded-[24px] sm:p-5">
                <h4 className="text-2xl font-semibold text-[#344fab] sm:text-3xl">
                  10+
                </h4>
                <p className="mt-2 text-sm leading-6 text-[#64748b]">
                  {isArabic ? "مسارات دبلوم" : "Diploma pathways"}
                </p>
              </div>

              <div className="rounded-[20px] border border-[#dbe4ff] bg-white p-4 shadow-[0_10px_30px_rgba(52,79,171,0.06)] sm:rounded-[24px] sm:p-5">
                <h4 className="text-2xl font-semibold text-[#344fab] sm:text-3xl">
                  100%
                </h4>
                <p className="mt-2 text-sm leading-6 text-[#64748b]">
                  {isArabic ? "تعلم عملي" : "Practical learning focus"}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}