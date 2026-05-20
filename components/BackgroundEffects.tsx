"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

type Particle = {
  left: string;
  top: string;
  delay: number;
  duration: number;
  size: number;
  opacity: number;
};

export function BackgroundEffects({
  openedCount,
  specialOpen,
  hoveredIndex
}: {
  openedCount: number;
  specialOpen: boolean;
  hoveredIndex: number | null;
}) {
  const particles = useMemo<Particle[]>(
    () =>
      Array.from({ length: specialOpen ? 40 : 26 }, (_, index) => ({
        left: `${(index * 37) % 100}%`,
        top: `${(index * 19) % 100}%`,
        delay: (index % 8) * 0.4,
        duration: 10 + (index % 5) * 3,
        size: 1 + (index % 3),
        opacity: 0.12 + (index % 4) * 0.06
      })),
    [specialOpen]
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,152,195,0.18),_transparent_28%),radial-gradient(circle_at_bottom,_rgba(112,28,97,0.48),_transparent_34%),linear-gradient(180deg,#180918_0%,#240f24_55%,#180918_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05),transparent_52%)] opacity-30" />
      <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:96px_96px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_38%,rgba(12,6,14,0.86)_86%)]" />

      <motion.div
        animate={{
          x: [0, 16, 0],
          y: [0, -8, 0],
          opacity: specialOpen ? 0.55 : 0.22,
          scale: specialOpen ? 1.06 : 1
        }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[4%] top-[10%] text-[7rem] text-[#FF5E92]/25 blur-[1px]"
      >
        ♥
      </motion.div>

      <motion.div
        animate={{
          x: [0, -14, 0],
          y: [0, 10, 0],
          opacity: specialOpen ? 0.62 : 0.28,
          scale: specialOpen ? 1.08 : 1
        }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[10%] top-[18%] text-[8rem] text-[#E3166B]/22 blur-[1px]"
      >
        ♥
      </motion.div>

      <motion.div
        animate={{
          x: [0, 10, 0],
          y: [0, -12, 0],
          opacity: specialOpen ? 0.7 : 0.3,
          scale: specialOpen ? 1.12 : 1
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[28%] top-[40%] text-[10rem] text-[#FF2C73]/28 blur-[1px]"
      >
        ♥
      </motion.div>

      <motion.div
        animate={{
          opacity: specialOpen ? 0.7 : 0.32,
          scale: specialOpen ? 1.08 : 1
        }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="absolute left-1/2 top-1/3 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,132,186,0.18),transparent_68%)] blur-3xl"
      />

      <motion.div
        animate={{
          opacity: hoveredIndex !== null ? 0.5 : 0.18,
          y: hoveredIndex !== null ? -8 : 0
        }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="absolute right-[-8rem] top-[16rem] h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.05),transparent_68%)] blur-3xl"
      />

      {particles.map((particle, index) => (
        <motion.span
          key={index}
          animate={{
            y: [-6, -28, -6],
            x: index % 2 === 0 ? [0, 10, 0] : [0, -10, 0],
            opacity: [particle.opacity * 0.4, particle.opacity, particle.opacity * 0.4],
            rotate: index % 2 === 0 ? [-6, 6, -6] : [6, -6, 6]
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute select-none text-[0.9rem] text-[#FF9CBE]"
          style={{
            left: particle.left,
            top: particle.top,
            opacity: particle.opacity
          }}
        >
          ♥
        </motion.span>
      ))}

      <div className="absolute inset-0 animate-breathe bg-[radial-gradient(circle_at_50%_20%,rgba(255,132,186,0.08),transparent_28%)]" />
      <div className="absolute inset-0 opacity-10 [background-image:linear-gradient(rgba(255,255,255,0.16)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] [background-size:150px_150px]" />
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#180918] to-transparent" />
      <div className="absolute inset-0 shadow-[inset_0_0_140px_rgba(0,0,0,0.32)]" />

      {openedCount > 0 ? (
        <motion.div
          key={openedCount}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="absolute left-1/2 top-8 -translate-x-1/2 rounded-full border border-[#F3AEC3]/70 bg-[#FFE7EE]/90 px-4 py-2 text-[0.65rem] uppercase tracking-[0.35em] text-[#AF5D7A] backdrop-blur-md"
        >
          {specialOpen ? "birthday glow xoxo" : "something opened"}
        </motion.div>
      ) : null}
    </div>
  );
}
