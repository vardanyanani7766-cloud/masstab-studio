"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { site } from "@/content/site";

type Props = {
  items: { href: string; label: string }[];
  onNavigate: () => void;
  children: React.ReactNode;
};

export function MobileMenu({ items, onNavigate, children }: Props) {
  return (
    <motion.div
      id="mobile-menu"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="gutter fixed inset-0 z-30 flex flex-col overflow-y-auto bg-white pb-[max(24px,env(safe-area-inset-bottom))] pt-24 text-chalk lg:hidden"
    >
      <nav className="my-auto flex flex-col items-start">
        {items.map((item, i) => (
          <motion.div key={item.href} initial={{ y: 30 }} animate={{ y: 0 }} transition={{ delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}>
            <Link href={item.href} onClick={onNavigate} className="display block py-3 text-4xl">
              {item.label}
            </Link>
          </motion.div>
        ))}
      </nav>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-chalk/20 pt-4">
        {children}
        <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="label flex min-h-11 items-center">
          {site.instagram.handle}
        </a>
      </div>
    </motion.div>
  );
}
