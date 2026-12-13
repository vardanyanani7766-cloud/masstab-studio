"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

type Item = { key: string; title: string; text: string };

const ease = [0.16, 1, 0.3, 1] as const;

/** Service names expand their text details on hover, focus, or tap. */
export function ServicesList({ heading, items }: { heading: string; items: Item[] }) {
  const [active, setActive] = useState(items[0].key);
  return (
    <div className="gutter wrap">
      <div className="min-w-0 max-w-3xl">
        <h2 className="label mb-10">{heading}</h2>
        <ul>
          {items.map((item) => {
            const on = item.key === active;
            return (
              <li key={item.key} className="border-t border-chalk/15 last:border-b">
                <h3>
                  <button type="button" aria-expanded={on} onMouseEnter={() => window.matchMedia("(hover: hover) and (min-width: 64rem)").matches && setActive(item.key)} onFocus={(e) => e.currentTarget.matches(":focus-visible") && setActive(item.key)} onClick={() => setActive(item.key)} className="w-full py-6 text-left">
                    <span className={`display block text-[clamp(1.4rem,2.7vw,2.7rem)] leading-tight transition-[opacity,translate] duration-700 ease-studio ${on ? "translate-x-3" : ""}`}>
                      {item.title}
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease }} className="overflow-hidden">
                      <p className="pb-6 pl-3 text-sm text-chalk">{item.text}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
