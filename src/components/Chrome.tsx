"use client";

// Page-level chrome: smooth scrolling, ambient background, custom cursor, navbar, footer.
import { AnimatePresence, MotionConfig, motion, useMotionValue, useScroll, useSpring } from "framer-motion";
import Lenis from "lenis";
import { Mail } from "lucide-react";
import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { nav, site } from "@/data/site";
import { Logo } from "./Logo";
import { Brand, ease } from "./ui";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export function Providers({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ anchors: { offset: -80 }, lerp: 0.075, wheelMultiplier: 0.9, autoRaf: true });
    window.__lenis = lenis;
    return () => {
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function Ambient() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="orb orb-a -left-[10%] -top-[15%] h-[70vh] w-[70vh] orb-blue" />
      <div className="orb orb-b -right-[12%] top-[20%] h-[75vh] w-[75vh] orb-violet" />
      <div className="orb orb-a bottom-[-25%] left-[30%] h-[65vh] w-[65vh] orb-cyan" />
      <div className="grid-fade absolute inset-0" />
    </div>
  );
}

/** Soft ring that trails the pointer. Desktop / fine pointers only; the native cursor stays visible. */
export function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 350, damping: 30, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 350, damping: 30, mass: 0.4 });
  const enabled = useSyncExternalStore(
    () => () => {},
    () =>
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setActive(!!(e.target as Element).closest?.("a, button, [data-cursor]"));
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [enabled, x, y]);

  if (!enabled) return null;
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[90] -ml-4 -mt-4 h-8 w-8 rounded-full border border-cyan/60 mix-blend-screen"
      style={{ x: sx, y: sy }}
      animate={{ scale: active ? 1.9 : 1, backgroundColor: active ? "rgba(61,139,255,0.18)" : "rgba(61,139,255,0)" }}
      transition={{ duration: 0.25 }}
    />
  );
}

/** Thin gradient bar showing how far down the page the visitor is. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-blue via-violet to-cyan"
    />
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    nav.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease }}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled || open ? "border-b border-white/[0.07] bg-bg/75 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <div className="container-x flex h-[4.5rem] items-center justify-between gap-6">
        <a href="#home" className="flex items-center gap-3" aria-label="Harshit Pandey — home">
          <Logo />
          <span className="font-display text-sm font-semibold tracking-[0.2em] max-[380px]:hidden">HARSHIT PANDEY</span>
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  aria-current={active === n.id ? "true" : undefined}
                  className={`relative block rounded-full px-4 py-2 text-sm transition-colors ${
                    active === n.id ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {active === n.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full border border-white/10 bg-white/[0.06]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{n.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a href="#contact" className="btn-primary hidden !px-5 !py-2.5 sm:inline-flex">
            Let&apos;s Work Together
          </a>
          <button
            type="button"
            className="relative flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3.5 w-5">
              <motion.span
                className="absolute left-0 top-0 h-0.5 w-5 rounded bg-ink"
                animate={open ? { y: 6, rotate: 45 } : { y: 0, rotate: 0 }}
              />
              <motion.span
                className="absolute left-0 top-1.5 h-0.5 w-5 rounded bg-ink"
                animate={open ? { opacity: 0, x: -6 } : { opacity: 1, x: 0 }}
              />
              <motion.span
                className="absolute left-0 top-3 h-0.5 w-5 rounded bg-ink"
                animate={open ? { y: -6, rotate: -45 } : { y: 0, rotate: 0 }}
              />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease }}
            className="overflow-hidden lg:hidden"
          >
            <ul className="container-x flex flex-col gap-1 pb-6 pt-2">
              {nav.map((n, i) => (
                <motion.li
                  key={n.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i + 0.1, duration: 0.4, ease }}
                >
                  <a
                    href={`#${n.id}`}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-lg ${
                      active === n.id ? "bg-white/[0.06] text-ink" : "text-muted"
                    }`}
                  >
                    {n.label}
                    <span className="text-xs text-faint">0{i + 1}</span>
                  </a>
                </motion.li>
              ))}
              <li className="pt-3">
                <a href="#contact" onClick={() => setOpen(false)} className="btn-primary w-full">
                  Let&apos;s Work Together
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

export function Socials({ size = "h-11 w-11" }: { size?: string }) {
  const items = [
    { href: site.linkedin, label: "LinkedIn", icon: <Brand name="linkedin" className="h-[18px] w-[18px]" /> },
    { href: site.github, label: "GitHub", icon: <Brand name="github" className="h-[18px] w-[18px]" /> },
    { href: `mailto:${site.email}`, label: "Email", icon: <Mail className="h-[18px] w-[18px]" aria-hidden /> },
  ];
  return (
    <ul className="flex items-center gap-3">
      {items.map((s) => (
        <li key={s.label}>
          <a
            href={s.href}
            aria-label={s.label}
            {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className={`flex ${size} items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan/50 hover:text-ink`}
          >
            {s.icon}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.07] bg-surface/40">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Logo />
            <span className="font-display text-sm font-semibold tracking-[0.2em]">HARSHIT PANDEY</span>
          </div>
          <p className="mt-4 text-sm text-muted">{site.title}</p>
          <p className="mt-4 max-w-md font-display text-lg text-ink/90">
            &ldquo;Building meaningful digital experiences and smarter business solutions.&rdquo;
          </p>
        </div>
        <div className="md:justify-self-end">
          <nav aria-label="Footer">
            <ul className="grid grid-cols-3 gap-x-8 gap-y-3 text-sm text-muted">
              {nav.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="transition-colors hover:text-ink">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-7">
            <Socials />
          </div>
        </div>
      </div>
      <div className="border-t border-white/[0.06]">
        <p className="container-x py-6 text-xs text-faint">
          © {new Date().getFullYear()} Harshit Pandey. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
