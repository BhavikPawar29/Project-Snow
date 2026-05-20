"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function MemoryPolaroid({
  caption,
  detail,
  imageSrc,
  imageAlt,
  mood = "gold"
}: {
  caption: string;
  detail: string;
  imageSrc?: string;
  imageAlt?: string;
  mood?: "gold" | "moon";
}) {
  const palette =
    mood === "gold"
      ? "from-[#E4C88A] via-[#9A7A49] to-[#2A2219]"
      : "from-[#D9DFEE] via-[#788199] to-[#181B22]";

  return (
    <motion.figure
      initial={{ opacity: 0, y: 10, rotate: -0.8 }}
      animate={{ opacity: 1, y: 0, rotate: -0.2 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="mx-auto w-full max-w-[16rem]"
    >
      <div className="rounded-[1.25rem] border border-black/10 bg-[#F2E8D8] p-3 shadow-[0_14px_26px_rgba(0,0,0,0.16)]">
        <div className="overflow-hidden rounded-[1rem] bg-[#17161A]">
          <div className={`relative aspect-[4/5] bg-gradient-to-br ${palette}`}>
            {imageSrc ? (
              <Image
                src={imageSrc}
                alt={imageAlt ?? caption}
                fill
                className="object-cover"
                sizes="256px"
                priority={false}
              />
            ) : null}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.25),transparent_28%),radial-gradient(circle_at_bottom,rgba(255,255,255,0.05),transparent_30%)]" />
          </div>
        </div>
        <figcaption className="px-1 pb-1 pt-3">
          <p className="font-handwriting text-[1.45rem] leading-none text-[#2A2219]">{caption}</p>
          <p className="mt-1 text-[0.65rem] uppercase tracking-[0.28em] text-[#7A6550]">{detail}</p>
        </figcaption>
      </div>
    </motion.figure>
  );
}
