"use client";

import {
  ArrowDown,
  ArrowUpRight,
  Award,
  BookOpenCheck,
  GraduationCap,
  Headphones,
  Image as ImageIcon,
  MessageCircle,
  PenLine,
  Users,
} from "lucide-react";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const trustItems = [
  { icon: Award, label: "অভিজ্ঞ শিক্ষক" },
  { icon: BookOpenCheck, label: "নিয়মিত মক টেস্ট" },
  { icon: Users, label: "ছোট ব্যাচে যত্ন" },
  { icon: MessageCircle, label: "ফ্রি কাউন্সেলিং" },
];

export default function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#F7FAFD]">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-36 top-10 h-80 w-80 rounded-full bg-[#DCEBFA] opacity-70 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#FFE8CF] opacity-60 blur-3xl" />
        <div className="absolute inset-0 opacity-[0.035]" style={{ backgroundImage: "radial-gradient(#102A43 1px, transparent 1px)", backgroundSize: "22px 22px" }} />
      </div>

      <div className="mx-auto grid min-h-[680px] max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.04fr_0.96fr] lg:gap-8 lg:py-20">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          className="relative z-10"
        >
          <motion.div variants={fadeUp} transition={{ duration: 0.55 }} className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D8E6F2] bg-white/85 px-4 py-2 text-sm font-semibold text-[#1D5D8F] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#F28C28]" />
            শ্রীমঙ্গলে IELTS প্রস্তুতির নির্ভরযোগ্য ঠিকানা
          </motion.div>

          {/* Headline options:
              Option 1: IELTS-এ আপনার স্বপ্নের স্কোর, প্রস্তুতি শুরু হোক সঠিক গাইডলাইনে।
              Option 2: IELTS জয়ের আত্মবিশ্বাস গড়ুন, এক ধাপ করে এগিয়ে যান লক্ষ্যের পথে।
              Option 3: বিদেশে উচ্চশিক্ষা বা ক্যারিয়ারের স্বপ্ন? IELTS প্রস্তুতি হোক আজ থেকেই।
          */}
          <motion.h1 variants={fadeUp} transition={{ duration: 0.6 }} className="max-w-3xl text-[2.45rem] font-extrabold leading-[1.22] tracking-tight text-[#102A43] sm:text-5xl lg:text-[3.55rem]">
            IELTS-এ আপনার স্বপ্নের স্কোর,
            <span className="relative mt-1 block text-[#1D5D8F]">
              প্রস্তুতি শুরু হোক
              <span className="relative inline-block text-[#F28C28]"> সঠিক গাইডলাইনে।
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 310 12" fill="none" aria-hidden="true">
                  <path d="M3 8.5C76 2 209 1 307 7" stroke="#F28C28" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
            </span>
          </motion.h1>

          <motion.p variants={fadeUp} transition={{ duration: 0.6 }} className="mt-7 max-w-xl text-base leading-8 text-[#52677D] sm:text-lg">
            Reading, Listening, Writing ও Speaking—চারটি স্কিলেই গড়ে তুলুন আত্মবিশ্বাস। অভিজ্ঞ শিক্ষকের গাইডলাইন, পরিকল্পিত অনুশীলন ও নিয়মিত ফিডব্যাকে এগিয়ে যান আপনার IELTS লক্ষ্যের দিকে।
          </motion.p>

          <motion.div variants={fadeUp} transition={{ duration: 0.6 }} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#free-counseling" className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-2xl bg-[#F28C28] px-7 py-4 font-bold text-white shadow-[0_12px_28px_rgba(242,140,40,0.25)] transition duration-300 hover:-translate-y-1 hover:bg-[#E57C17]">
              ফ্রি কাউন্সেলিং
              <ArrowUpRight size={19} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
            <a href={siteConfig.contact.whatsapp} target="_blank" rel="noreferrer" className="inline-flex min-h-14 items-center justify-center gap-3 rounded-2xl border border-[#C9D9E8] bg-white px-7 py-4 font-bold text-[#102A43] shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#1D5D8F] hover:bg-[#F1F7FC]">
              <MessageCircle size={19} className="text-[#20A464]" />
              WhatsApp এ যোগাযোগ
            </a>
          </motion.div>

          <motion.div variants={fadeUp} transition={{ duration: 0.6 }} className="mt-11 grid grid-cols-2 gap-x-5 gap-y-4 border-t border-[#DCE5ED] pt-7 sm:grid-cols-4">
            {trustItems.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2.5 text-sm font-semibold text-[#40566C]">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#1D5D8F] shadow-sm ring-1 ring-[#E4ECF3]">
                  <Icon size={18} />
                </span>
                <span className="leading-5">{label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-[560px] lg:ml-auto"
        >
          <div className="absolute -right-3 top-10 h-24 w-24 rounded-full border-[18px] border-[#F28C28]/15 sm:-right-7" />
          <div className="absolute -bottom-5 -left-5 h-28 w-28 rounded-full bg-[#DCEBFA] blur-2xl" />

          <div className="relative overflow-hidden rounded-[2rem] border border-white bg-gradient-to-br from-[#163F67] via-[#1D5D8F] to-[#102A43] p-3 shadow-[0_30px_80px_rgba(16,42,67,0.22)]">
            <div className="relative flex min-h-[390px] flex-col justify-between overflow-hidden rounded-[1.5rem] border border-white/15 bg-[radial-gradient(circle_at_75%_20%,rgba(255,255,255,0.18),transparent_28%),linear-gradient(145deg,#1b5685_0%,#123654_58%,#0c263e_100%)] p-7 sm:min-h-[470px] sm:p-9">
              <div className="absolute -right-16 top-20 h-64 w-64 rounded-full border border-white/10" />
              <div className="absolute -right-4 top-32 h-44 w-44 rounded-full border border-white/10" />
              <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#F28C28]/10 blur-2xl" />

              <div className="relative z-10 flex items-center justify-between">
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-white/90">EXPLOTAR IELTS ACADEMY</span>
                <GraduationCap className="text-[#FFD29D]" size={27} />
              </div>

              <div className="relative z-10 flex flex-1 flex-col items-center justify-center py-8 text-center">
                <div className="mb-5 flex h-24 w-24 items-center justify-center rounded-[2rem] border border-white/20 bg-white/10 text-[#FFD29D] shadow-2xl backdrop-blur-sm sm:h-28 sm:w-28">
                  <ImageIcon size={48} strokeWidth={1.2} />
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#FFD29D]">Your IELTS Journey</p>
                <h2 className="mt-3 max-w-sm text-3xl font-extrabold leading-tight text-white sm:text-4xl">Learn with purpose.<br />Achieve with confidence.</h2>
                <p className="mt-4 max-w-xs text-sm leading-6 text-white/70">আপনার একাডেমির classroom বা student-learning image এখানে যুক্ত করুন।</p>
              </div>

              <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-5 text-white/75">
                <div className="flex items-center gap-2 text-sm"><BookOpenCheck size={17} className="text-[#FFD29D]" /> IELTS Preparation</div>
                <div className="flex items-center gap-3">
                  <Headphones size={17} />
                  <PenLine size={17} />
                </div>
              </div>
            </div>
          </div>

          <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="absolute -left-3 top-[23%] rounded-2xl border border-[#E5EDF4] bg-white p-4 shadow-[0_16px_40px_rgba(16,42,67,0.14)] sm:-left-12">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF1DF] text-[#E47D1C]"><Award size={23} /></span>
              <div><p className="text-2xl font-extrabold leading-none text-[#102A43]">4 Skills</p><p className="mt-1 text-xs font-medium text-[#718096]">একসাথে প্রস্তুতি</p></div>
            </div>
          </motion.div>

          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }} className="absolute -bottom-5 right-2 rounded-2xl border border-[#E5EDF4] bg-white p-4 shadow-[0_16px_40px_rgba(16,42,67,0.14)] sm:-right-8">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF3FA] text-[#1D5D8F]"><Users size={22} /></span>
              <div><p className="text-sm font-extrabold text-[#102A43]">Small Batch</p><p className="mt-1 text-xs font-medium text-[#718096]">প্রতিটি শিক্ষার্থীতে যত্ন</p></div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <a href="#free-counseling" aria-label="ফ্রি কাউন্সেলিং ফর্মে যান" className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs font-semibold text-[#718096] transition hover:text-[#1D5D8F] lg:flex">
        আরও জানুন <ArrowDown size={14} />
      </a>
    </section>
  );
}
