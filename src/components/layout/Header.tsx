"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileMenu } from "./MobileMenu";
import { navItems } from "./navigation";

type Props = { locale: Locale; nav: Dictionary["nav"]; languageLabel: string };

export function Header({ locale, nav, languageLabel }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const items = navItems(locale, nav);
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    // Over the homepage hero the bar stays clear until the hero has passed.
    const onScroll = () => {
      const hero = document.querySelector("[data-hero]");
      setSolid(hero ? hero.getBoundingClientRect().bottom <= 64 : window.scrollY > 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // While the menu is open: lock the page, close on Escape or desktop width.
  useEffect(() => {
    if (!open) return;
    const outside = document.querySelectorAll<HTMLElement>("main, footer");
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const onWiden = () => desktop.matches && setOpen(false);
    document.documentElement.style.overflow = "hidden";
    outside.forEach((el) => (el.inert = true));
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onWiden);
    return () => {
      document.documentElement.style.overflow = "";
      outside.forEach((el) => (el.inert = false));
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onWiden);
    };
  }, [open]);

  return (
    <>
      <motion.div aria-hidden className="fixed left-0 top-0 z-50 h-px w-full origin-left bg-timber" style={{ scaleX: bar }} />
      <header
        className={`fixed inset-x-0 top-0 z-40 pt-[env(safe-area-inset-top,0px)] transition-colors duration-500 ${
          solid && !open ? "bg-stone text-ink" : "text-chalk"
        }`}
      >
        <div className="gutter wrap flex items-center justify-between gap-2 py-2">
          <Link href={`/${locale}`} onClick={() => setOpen(false)} aria-label={`${site.name}, ${nav.home}`} className="wordmark flex min-h-11 items-center text-[15px] tracking-[0.3em] sm:tracking-[0.42em]">
            {site.shortName}
          </Link>
          <nav className="hidden gap-9 lg:flex">
            {items.map((item) => (
              <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined} className="label link">
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-1">
            <div className="hidden sm:block">
              <LanguageSwitcher locale={locale} label={languageLabel} />
            </div>
            <button ref={toggle} type="button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)} className="label min-h-11 min-w-11 pl-2 lg:hidden">
              {open ? nav.close : nav.menu}
            </button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <MobileMenu items={items} onNavigate={() => setOpen(false)}>
            <LanguageSwitcher locale={locale} label={languageLabel} />
          </MobileMenu>
        )}
      </AnimatePresence>
    </>
  );
}
