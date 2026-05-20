"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo } from "react";
import { MemoryPolaroid } from "@/components/MemoryPolaroid";
import Image from "next/image";

export function EnvelopeCard({
  title,
  message,
  special = false,
  memory,
  photoSrc,
  photoAlt,
  opened,
  onOpen
}: {
  title: string;
  message: string;
  special?: boolean;
  memory?: {
    caption: string;
    detail: string;
    imageSrc?: string;
    imageAlt?: string;
    mood?: "gold" | "moon";
  };
  photoSrc?: string;
  photoAlt?: string;
  opened: boolean;
  onOpen: () => void;
}) {
  const lines = useMemo(() => message.split("\n"), [message]);

  return (
    <motion.article
      whileHover={{ y: -4, rotate: -0.6 }}
      transition={{ type: "spring", stiffness: 170, damping: 24 }}
      className={`group relative rounded-[2rem] border p-[1px] shadow-[0_18px_40px_rgba(0,0,0,0.12)] ${
        special ? "border-[#FF94B5]/50" : "border-[#EEBCCB]/55"
      }`}
    >
      <div className="relative overflow-hidden rounded-[calc(2rem-1px)] border border-[#F2C7D4]/75 bg-[#FFF8FA] text-[#2A2118] shadow-[inset_0_1px_0_rgba(255,255,255,0.68)]">
        <div className="pointer-events-none absolute inset-0 opacity-[0.26] [background-image:linear-gradient(rgba(193,119,150,0.15)_1px,transparent_1px)] [background-size:100%_19px]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.55),transparent_34%),radial-gradient(circle_at_bottom,rgba(255,161,192,0.14),transparent_38%)]" />
        <div className="pointer-events-none absolute left-4 top-4 h-14 w-14 -rotate-12 rounded-[0.95rem] bg-[#FFD3DF] shadow-[0_12px_20px_rgba(0,0,0,0.08)]" />
        <div className="pointer-events-none absolute right-4 top-4 h-14 w-14 rotate-12 rounded-[0.95rem] bg-[#FFD3DF] shadow-[0_12px_20px_rgba(0,0,0,0.08)]" />

        <button
          type="button"
          onClick={onOpen}
          className="relative flex w-full flex-col gap-5 px-5 py-5 text-left sm:px-6 sm:py-6"
          aria-expanded={opened}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="mb-2 text-[0.62rem] uppercase tracking-[0.38em] text-[#B36B86]">
                Open when...
              </p>
              <h3 className="max-w-[14ch] font-handwriting text-[2rem] leading-[1.02] text-[#D94D7B] sm:text-[2.35rem]">
                {title}
              </h3>
            </div>
            <div className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#F0AFC6]/45 bg-[#FFD9E4]/80 shadow-[0_0_20px_rgba(255,129,167,0.16)]">
              <div className="h-5 w-5 rounded-full border border-[#D4688C]/25 bg-[#FF8EB1]/45" />
            </div>
          </div>

          <div className="relative mt-1 overflow-hidden rounded-[1.7rem] border border-[#F0B7C8]/40 bg-[#FFF1F5] px-4 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.75)]">
            <motion.div
              animate={opened ? { rotateX: 8, y: 0 } : { rotateX: 0, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto h-[8.25rem] max-w-[26rem] origin-top overflow-hidden rounded-[1.25rem] border border-[#F1C0CF] bg-[#FFF9FB] shadow-[0_16px_30px_rgba(0,0,0,0.08)]"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.7),transparent_35%)]" />
              <motion.div
                animate={opened ? { y: 0, opacity: 1 } : { y: 8, opacity: 0.96 }}
                transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-x-[7%] top-5 rounded-[1rem] border border-[#F1C8D5] bg-[#FFF2F6] px-4 py-4 text-[#2A2118] shadow-[0_12px_26px_rgba(0,0,0,0.08)]"
              >
                <div className="mb-2 flex items-center justify-between text-[0.65rem] uppercase tracking-[0.28em] text-[#B36B86]">
                  <span>Letter</span>
                  <span>{special ? "birthday" : "private"}</span>
                </div>
                <p className="whitespace-pre-line font-handwriting text-[1.23rem] leading-[1.35] text-[#7C3554] sm:text-[1.4rem]">
                  {lines.map((line, index) => (
                    <span key={`${line}-${index}`} className="block">
                      {line}
                    </span>
                  ))}
                </p>
              </motion.div>
            </motion.div>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-[#F2C9D6]/70 pt-1">
            <p className="font-handwriting text-[1rem] text-[#B35E79]">
              sealed with something soft
            </p>
            <span className="rounded-full border border-[#F0AFC6]/45 bg-[#FFE0E9] px-3 py-1 text-[0.65rem] uppercase tracking-[0.28em] text-[#A95573]">
              {opened ? "close" : "open"}
            </span>
          </div>
        </button>

        <AnimatePresence>
          {opened ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="border-t border-[#F2C9D6]/70 bg-[#FFF4F7] px-5 py-5 sm:px-6"
            >
              <div className="rounded-[1.35rem] border border-[#F2C9D6] bg-[#FFF8FA] px-4 py-4 shadow-[0_14px_26px_rgba(0,0,0,0.06)]">
                <p className="whitespace-pre-line font-handwriting text-[1.4rem] leading-[1.42] text-[#7C3554] sm:text-[1.5rem]">
                  {lines.map((line, index) => (
                    <span key={`${line}-open-${index}`} className="block">
                      {line}
                    </span>
                  ))}
                </p>
              </div>

              {photoSrc ? (
                <div className="mt-4 overflow-hidden rounded-[1.35rem] border border-[#F2C9D6] bg-[#FFF8FA] p-3 shadow-[0_14px_26px_rgba(0,0,0,0.06)]">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[1rem]">
                    <Image
                      src={photoSrc}
                      alt={photoAlt ?? title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 320px"
                    />
                  </div>
                </div>
              ) : null}

              {memory ? (
                <div className="mt-4">
                  <MemoryPolaroid
                    caption={memory.caption}
                    detail={memory.detail}
                    imageSrc={memory.imageSrc}
                    imageAlt={memory.imageAlt}
                    mood={memory.mood}
                  />
                </div>
              ) : null}

              {special ? (
                <div className="mt-4 rounded-[1.35rem] border border-[#F2C9D6] bg-[linear-gradient(135deg,#FFD2E1,#FFF2F6)] px-4 py-4 text-center shadow-[0_14px_26px_rgba(0,0,0,0.06)]">
                  <p className="font-handwriting text-[1.8rem] leading-none text-[#D94D7B]">
                    happy birthday baby
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-[0.36em] text-[#B36B86]">
                    xoxo xoxo xoxo
                  </p>
                  <div className="mt-3 flex justify-center gap-2 text-[#FF6B99]">
                    <span>♥</span>
                    <span>♥</span>
                    <span>♥</span>
                  </div>
                </div>
              ) : null}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}
