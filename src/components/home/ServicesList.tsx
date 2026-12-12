"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

type Item = { key: string; title: string; text: string; image: React.ReactNode };

const ease = [0.16, 1, 0.3, 1] as const;

/** Desktop: hover or focus changes the large picture. Touch: tap opens a row. */
export function ServicesList({ heading, items }: { heading: string; items: Item[] }) {
  const [active, setActive] = useState(items[0].key);
  const current = items.find((item) => item.key === active) ?? items[0];
  return (
    <div className="gutter wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
      <div className="min-w-0">
        <h2 className="label mb-10 opacity-70">{heading}</h2>
        <ul>
          {items.map((item) => {
            const on = item.key === active;
            return (
              <li key={item.key} className="border-t border-chalk/15 last:border-b">
                <h3>
                  <button type="button" aria-expanded={on} onMouseEnter={() => window.matchMedia("(hover: hover) and (min-width: 64rem)").matches && setActive(item.key)} onFocus={(e) => e.currentTarget.matches(":focus-visible") && setActive(item.key)} onClick={() => setActive(item.key)} className="w-full py-6 text-left">
                    <span className={`display block text-[clamp(1.4rem,2.7vw,2.7rem)] leading-tight transition-[opacity,translate] duration-700 ease-studio ${on ? "translate-x-3 opacity-100" : "opacity-50"}`}>
                      {item.title}
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease }} className="overflow-hidden">
                      <p className="pb-6 pl-3 text-sm text-chalk/70">{item.text}</p>
                      <div className="relative mb-6 aspect-[4/3] md:aspect-[16/9] lg:hidden">{item.image}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="hidden lg:block">
        <div className="sticky top-24 h-[74svh] overflow-hidden">
          <AnimatePresence initial={false}>
            <motion.div key={current.key} className="absolute inset-0 bg-ink" initial={{ clipPath: "inset(100% 0% 0% 0%)" }} animate={{ clipPath: "inset(0% 0% 0% 0%)" }} exit={{ opacity: 0.99 }} transition={{ duration: 0.9, ease }}>
              {current.image}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
