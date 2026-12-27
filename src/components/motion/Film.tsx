"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * A short silent film that loops while it is on screen.
 * The still picture is what the server renders. The file is fetched only when the film comes into view, and
 * it does not start by itself with reduced motion or data saving on. The button always starts and stops it.
 */
export function Film({
  src,
  still,
  stillAt,
  label,
  play,
  pause,
  sizes,
  priority = false,
  className = "",
}: {
  src: string;
  still: string;
  /** Second of the film the still was taken from. It starts there, so the picture simply begins to move. */
  stillAt: number;
  label: string;
  play: string;
  pause: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);

  const start = () => {
    const v = ref.current!;
    v.muted = true;
    if (!v.currentTime) v.currentTime = stillAt;
    v.play().catch(() => {});
  };

  useEffect(() => {
    const v = ref.current!;
    const saving = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saving || window.matchMedia("(prefers-reduced-motion: reduce)").matches) stopped.current = true;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) v.pause();
        else if (!stopped.current) start();
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={`relative aspect-[4/3] overflow-hidden rounded-xl bg-bg-alt ${className}`}>
      <Image src={still} alt={label} fill sizes={sizes} className="object-cover" {...(priority ? { preload: true, loading: "eager" as const } : {})} />
      <video
        ref={ref}
        src={src}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        onPlay={() => setPlaying(true)}
        onPlaying={() => setStarted(true)}
        onPause={() => setPlaying(false)}
        className={`absolute inset-0 h-full w-full object-cover ${started ? "" : "opacity-0"}`}
      />
      <button
        type="button"
        aria-label={playing ? pause : play}
        onClick={() => {
          stopped.current = playing;
          if (playing) ref.current!.pause();
          else start();
        }}
        className="absolute right-3 bottom-3 z-10 grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-brand-deep/80 text-white hover:bg-brand-deep"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
          {playing ? <path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z" /> : <path d="M8 5v14l11-7z" />}
        </svg>
      </button>
    </div>
  );
}
