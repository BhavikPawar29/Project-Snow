"use client";

import { useEffect, useRef, useState } from "react";

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function AudioPlayer({
  intensity,
  specialOpen
}: {
  intensity: number;
  specialOpen: boolean;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [volume, setVolume] = useState(0.32);
  const [mounted, setMounted] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "playing" | "error">("idle");
  const [errorText, setErrorText] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.loop = true;
    audio.preload = "auto";
    audio.src = "/music/lights-are-on-instrumental.mp3";
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const effectiveVolume = clamp(volume * (specialOpen ? 1.12 : 1) + intensity * 0.06, 0, 0.7);
    audio.volume = enabled ? effectiveVolume : 0;
  }, [enabled, intensity, specialOpen, volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (enabled) {
      setStatus("loading");
      setErrorText(null);
      const play = async () => {
        try {
          if (audio.readyState < 2) {
            audio.load();
            await new Promise<void>((resolve, reject) => {
              const onCanPlay = () => {
                cleanup();
                resolve();
              };
              const onError = () => {
                cleanup();
                reject(new Error("The audio file could not be loaded."));
              };
              const cleanup = () => {
                audio.removeEventListener("canplay", onCanPlay);
                audio.removeEventListener("error", onError);
              };
              audio.addEventListener("canplay", onCanPlay, { once: true });
              audio.addEventListener("error", onError, { once: true });
            });
          }

          audio.currentTime = 0;
          await audio.play();
          setStatus("playing");
        } catch (error: unknown) {
          setEnabled(false);
          setStatus("error");
          setErrorText(error instanceof Error ? error.message : "Playback failed");
        }
      };

      void play();
    } else {
      audio.pause();
      setStatus("idle");
    }
  }, [enabled]);

  if (!mounted) {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div className="rounded-[1.5rem] border border-white/10 bg-[#121218]/80 px-3 py-3 shadow-[0_0_30px_rgba(0,0,0,0.35)] backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setEnabled((value) => !value)}
            className="rounded-full border border-[#D8C6AA] bg-[#F4E8D6] px-4 py-3 text-xs uppercase tracking-[0.24em] text-[#5E4A35] transition-colors hover:bg-[#F8F0E2]"
          >
            {enabled ? "music on" : "music off"}
          </button>

          <div className="hidden min-[390px]:block">
            <label className="mb-1 block text-[0.62rem] uppercase tracking-[0.24em] text-[#8A7156]">
              volume
            </label>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              onChange={(event) => setVolume(Number(event.target.value))}
              className="h-1.5 w-28 cursor-pointer appearance-none rounded-full bg-[#D8C6AA] accent-[#A67C3C]"
            />
          </div>
        </div>
        <div className="mt-2 min-h-4 text-[0.62rem] uppercase tracking-[0.22em] text-[#8A7156]">
          {status === "loading" ? "loading music..." : null}
          {status === "ready" ? "ready to play" : null}
          {status === "playing" ? "music is on" : null}
          {status === "error" ? errorText ?? "music could not play" : null}
        </div>
      </div>
      <audio
        ref={audioRef}
        src="/music/lights-are-on-instrumental.mp3"
        preload="auto"
        loop
        onCanPlay={() => {
          if (enabled) setStatus("ready");
        }}
        onPlaying={() => setStatus("playing")}
        onError={() => {
          setStatus("error");
          setErrorText("The audio file could not be loaded.");
        }}
        onEnded={() => setStatus("idle")}
      />
    </div>
  );
}
