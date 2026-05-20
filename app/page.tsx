"use client";

import { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { BackgroundEffects } from "@/components/BackgroundEffects";
import { HeroSection } from "@/components/HeroSection";
import { EnvelopeCard } from "@/components/EnvelopeCard";
import { AudioPlayer } from "@/components/AudioPlayer";

type Envelope = {
  title: string;
  message: string;
  special?: boolean;
  photoSrc?: string;
  photoAlt?: string;
  memory?: {
    caption: string;
    detail: string;
    imageSrc?: string;
    imageAlt?: string;
    mood?: "gold" | "moon";
  };
};

const envelopes: Envelope[] = [
  {
    title: "Open when you miss me",
    message:
      "Just remember... somewhere out there is someone who probably smiled today because of you."
  },
  {
    title: "Open when you're overthinking",
    message: "You don't have to carry every universe in your head alone."
  },
  {
    title: "Open when you need motivation",
    message:
      "Look at how far you've already come. Seriously. I hope you give yourself more credit someday.",
    memory: {
      caption: "keep going",
      detail: "a tiny reminder",
      imageSrc: "/images/her2.png",
      imageAlt: "A cute photo for motivation",
      mood: "gold"
    }
  },
  {
    title: "Open when you can't sleep",
    message:
      "If I were there right now, I'd probably tell you one dumb story until you laughed instead of overthinking."
  },
  {
    title: "Open when you need to smile",
    message: "You're actually ridiculously adorable sometimes. It's annoying."
  },
  {
    title: "Open when it's your birthday",
    message:
      "I genuinely don't think you realize how special you are to the people who love you.\n\nYou make ordinary moments feel lighter.\nYou stay in people's minds longer than you think.\nAnd somehow... you became one of my favorite parts of life.\n\nHappy Birthday ❤️",
    special: true,
    photoSrc: "/images/her1.png",
    photoAlt: "Birthday photo",
    memory: {
      caption: "midnight wish",
      detail: "the softest kind of light",
      imageSrc: "/images/her3.png",
      imageAlt: "Second birthday photo",
      mood: "moon"
    }
  }
];

export default function Page() {
  const envelopeRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [opened, setOpened] = useState<Record<number, boolean>>({});
  const [hovered, setHovered] = useState<number | null>(null);
  const [audioIntensity, setAudioIntensity] = useState(0);

  const openedCount = useMemo(() => Object.values(opened).filter(Boolean).length, [opened]);
  const specialOpen = Boolean(opened[5]);

  const handleBegin = () => {
    envelopeRefs.current[0]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleOpen = (index: number) => {
    let shouldBoost = false;
    setOpened((current) => {
      const nextOpen = !current[index];
      if (nextOpen) shouldBoost = true;
      return { ...current, [index]: nextOpen };
    });
    if (shouldBoost) {
      setAudioIntensity((value) => Math.min(1, value + (index === 5 ? 0.45 : 0.16)));
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#170B18] text-[#2A2118]">
      <BackgroundEffects openedCount={openedCount} specialOpen={specialOpen} hoveredIndex={hovered} />

      <AudioPlayer intensity={audioIntensity} specialOpen={specialOpen} />

      <HeroSection onBegin={handleBegin} />

      <section
        className="relative mx-auto max-w-5xl px-4 pb-24 pt-3 sm:px-6 lg:px-8"
        aria-label="Open when envelopes"
      >
        <div className="rounded-[2.75rem] border border-[#F2D2DD]/70 bg-[#FFF5F3] px-3 py-3 shadow-[0_25px_90px_rgba(0,0,0,0.18)] sm:px-5 sm:py-5">
          <div className="relative overflow-hidden rounded-[2.3rem] border border-[#F0C9D5] bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.9),_transparent_28%),linear-gradient(180deg,#FFF9F8_0%,#FFE9EF_100%)] px-4 py-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] sm:px-5 sm:py-6">
            <div className="pointer-events-none absolute left-5 top-4 h-14 w-14 rotate-[-10deg] rounded-full bg-[#FF9FB7]/35 blur-[1px]" />
            <div className="pointer-events-none absolute right-7 top-6 h-20 w-20 rounded-full bg-[#F7B3C7]/25 blur-[2px]" />
            <div className="pointer-events-none absolute bottom-8 left-8 h-10 w-10 rotate-[18deg] rounded-full bg-[#FF7DA5]/20 blur-[1px]" />

            <div className="mb-8 flex items-end justify-between gap-4 border-b border-dashed border-[#E7B8C9] pb-4">
              <div>
                <p className="mb-2 text-[0.62rem] uppercase tracking-[0.42em] text-[#A86C80]">
                  A few tiny notes
                </p>
                <h2 className="font-handwriting text-4xl text-[#D95C83] sm:text-5xl">
                  Click to open your letters
                </h2>
              </div>
              <div className="hidden text-right text-sm text-[#A86C80] sm:block">
                {openedCount} opened
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {envelopes.map((envelope, index) => (
                <div
                  key={envelope.title}
                  ref={(node) => {
                    envelopeRefs.current[index] = node;
                  }}
                  onMouseEnter={() => setHovered(index)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <EnvelopeCard
                    title={envelope.title}
                    message={envelope.message}
                    special={Boolean(envelope.special)}
                    photoSrc={envelope.photoSrc}
                    photoAlt={envelope.photoAlt}
                    memory={envelope.memory}
                    opened={Boolean(opened[index])}
                    onOpen={() => handleOpen(index)}
                  />
                </div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="mx-auto mt-8 max-w-2xl rounded-[1.6rem] border border-[#F1C7D5] bg-[#FFF7F8] px-5 py-4 text-center text-sm text-[#A25D73] shadow-[0_10px_24px_rgba(0,0,0,0.08)]"
            >
              Tiny note: the music is manual, the feeling is not.
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
