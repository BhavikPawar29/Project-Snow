"use client";

import { motion } from "framer-motion";

export function HeroSection({ onBegin }: { onBegin: () => void }) {
  return (
    <section className="relative flex min-h-[92svh] items-center justify-center px-4 pt-6">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,186,214,0.22),_transparent_24%),radial-gradient(circle_at_bottom,_rgba(124,52,117,0.44),_transparent_34%),linear-gradient(180deg,#170B18_0%,#221023_60%,#170B18_100%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:84px_84px]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_28%,rgba(16,8,18,0.4)_82%)]" />
      <div className="absolute left-8 top-14 text-[7rem] text-[#FF5E92]/18 blur-[1px]">♥</div>
      <div className="absolute right-10 top-28 text-[8rem] text-[#E3166B]/18 blur-[1px]">♥</div>
      <div className="absolute left-[44%] top-[22%] text-[11rem] text-[#FF2C73]/14 blur-[1px]">♥</div>

      <div className="relative mx-auto max-w-4xl">
        <div className="rotate-[-1deg] rounded-[2.7rem] border border-[#F2AFC7]/60 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.86),_transparent_20%),linear-gradient(180deg,#FFF7FA_0%,#FFE1EB_100%)] px-4 py-4 shadow-[0_30px_90px_rgba(0,0,0,0.28)] sm:px-6 sm:py-6">
          <div className="relative overflow-hidden rounded-[2.2rem] border border-[#EBAFC1] bg-[#FFF8F9] px-6 py-12 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.72)] sm:px-10 sm:py-14">
            <div className="pointer-events-none absolute left-4 top-4 h-12 w-12 rotate-[-14deg] rounded-[1rem] bg-[#FFD5E0] shadow-[0_12px_18px_rgba(0,0,0,0.08)]" />
            <div className="pointer-events-none absolute right-4 top-4 h-12 w-12 rotate-[12deg] rounded-[1rem] bg-[#FFD5E0] shadow-[0_12px_18px_rgba(0,0,0,0.08)]" />
            <div className="pointer-events-none absolute right-10 top-10 text-[2rem] text-[#FF6B99]/50">xoxo</div>
            <div className="pointer-events-none absolute bottom-6 left-8 h-12 w-12 rounded-full bg-[#FF8EAE]/28 blur-[1px]" />
            <div className="pointer-events-none absolute bottom-7 right-8 h-10 w-10 rounded-full bg-[#FF8EAE]/22 blur-[1px]" />

            <motion.div
              initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="mb-5 text-[0.65rem] uppercase tracking-[0.5em] text-[#B36B86]">
                happy birthday baby
              </p>
              <h1 className="font-handwriting text-5xl leading-[0.92] text-[#D94D7B] sm:text-7xl">
                click to open your presents
              </h1>
              <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-[#8D5D70] sm:text-lg">
                cute little notes, one by one, like a tiny birthday page from me to you.
              </p>
            </motion.div>

            <motion.button
              type="button"
              onClick={onBegin}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.8, ease: "easeOut" }}
              className="mt-10 rounded-full border border-[#F0AFC6] bg-[#FFDCE6] px-7 py-3 text-sm font-medium tracking-[0.16em] text-[#A95073] shadow-[0_0_0_1px_rgba(255,255,255,0.28),0_0_24px_rgba(255,143,173,0.14)] transition-colors hover:bg-[#FFE8EF]"
            >
              tap in
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
