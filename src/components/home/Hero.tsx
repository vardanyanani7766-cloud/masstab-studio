"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

type Props = { image: React.ReactNode; name: string; srTitle: string; line: string; city: string; scroll: string };

export function Hero({ image, name, srTitle, line, city, scroll }: Props) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const still = useReducedMotion();
  const scale = useTransform(p, [0, 1], [1, still ? 1 : 1.2]);
  const left = useTransform(p, [0, 0.7], ["0vw", still ? "0vw" : "-60vw"]);
  const right = useTransform(p, [0, 0.7], ["0vw", still ? "0vw" : "60vw"]);
  const fade = useTransform(p, [0, 0.4], [1, 0]);
  const shade = useTransform(p, [0.6, 1], [0, 0.6]);

  return (
    <section ref={ref} data-hero className="relative h-[180svh] bg-night">
      <div className="sticky top-0 h-svh overflow-hidden text-chalk">
        <motion.div className="absolute inset-0" style={{ scale }}>
          <div className="absolute left-0 top-[-2.5%] h-[105%] w-[105%]">{image}</div>
        </motion.div>
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-linear-to-b from-night/70 via-night/10 to-night/85" />
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 bg-night" style={{ opacity: shade }} />
        <h1 className="absolute inset-x-0 top-[14svh]">
          <span className="sr-only">{name}, {srTitle}</span>
          <span aria-hidden className="wordmark mark flex justify-center">
            <motion.span style={{ x: left }}>MASS</motion.span>
            <motion.span style={{ x: right }}>TAB</motion.span>
          </span>
        </h1>
        <motion.div style={{ opacity: fade }} className="gutter wrap absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 pb-[max(32px,env(safe-area-inset-bottom))]">
          <p className="display max-w-full text-[clamp(1.25rem,3vw,2.25rem)] sm:max-w-[26ch]">{line}</p>
          <div className="label flex flex-wrap items-center gap-8">
            <span>{city}</span>
            <a href="#intro" className="link uppercase">{scroll} ↓</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
