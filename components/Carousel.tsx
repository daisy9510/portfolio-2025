"use client";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type SlideObj =
  | { type: "image"; src: string; alt?: string }
  | { type: "video"; src: string; alt?: string };

// 也接受 string[]；若結尾是 .mp4 會自動視為 video
type Props = {
  items: (string | SlideObj)[];
  intervalMs?: number;
};

export default function Carousel({ items, intervalMs = 3000 }: Props) {
  const slides = useMemo<SlideObj[]>(
    () =>
      items.map((it) => {
        if (typeof it === "string") {
          return it.toLowerCase().endsWith(".mp4")
            ? { type: "video", src: it }
            : { type: "image", src: it };
        }
        return it;
      }),
    [items]
  );

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<number | null>(null);

  const next = () => setIndex((i) => (i + 1) % slides.length);
  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    timerRef.current = window.setInterval(next, intervalMs);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [paused, intervalMs, slides.length]);

  return (
    <section className="container">
      <div
        className="relative overflow-hidden rounded-2xl"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="aspect-[16/10] w-full">
          <AnimatePresence initial={false} mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="absolute inset-0"
            >
              {slides[index].type === "video" ? (
                <video
                  src={slides[index].src}
                  className="absolute inset-0 h-full w-full object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                />
              ) : (
                <Image
                  src={slides[index].src}
                  alt={slides[index].alt ?? `slide-${index}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 1200px"
                  priority
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {slides.length > 1 && (
          <>
            <div className="absolute inset-y-0 left-0 flex items-center p-2">
              <button
                onClick={prev}
                aria-label="Previous"
                className="rounded-full border p-2 bg-white/80"
              >
                ←
              </button>
            </div>
            <div className="absolute inset-y-0 right-0 flex items-center p-2">
              <button
                onClick={next}
                aria-label="Next"
                className="rounded-full border p-2 bg-white/80"
              >
                →
              </button>
            </div>

            <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className={`h-2 w-2 rounded-full ${
                    i === index ? "bg-black" : "bg-black/30"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}