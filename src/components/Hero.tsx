"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import Image from "next/image";
import { site } from "@/data/site";
import { Socials } from "./Chrome";
import { ease } from "./ui";

const lines = ["Building Digital Experiences.", "Automating Business Growth."];
const tags = [
  "Website Development",
  "CRM & Business Automation",
  "Technology Solutions",
];
const floats = [
  {
    label: "Web Development",
    cls: "-left-3 top-[14%] sm:-left-10",
    anim: "floaty",
  },
  {
    label: "CRM Automation",
    cls: "-right-2 top-[44%] sm:-right-9",
    anim: "floaty-slow",
  },
  {
    label: "Business Solutions",
    cls: "-left-2 bottom-[12%] sm:-left-12",
    anim: "floaty",
  },
];

const item = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease, delay },
});

export function Hero() {
  // Gentle parallax: the portrait drifts and the intro fades as the visitor scrolls away.
  const { scrollY } = useScroll();
  const spring = { stiffness: 110, damping: 26, mass: 0.4 };
  const portraitY = useSpring(
    useTransform(scrollY, [0, 900], [0, 110]),
    spring,
  );
  const textY = useSpring(useTransform(scrollY, [0, 900], [0, -40]), spring);
  const fade = useTransform(scrollY, [0, 700], [1, 0.15]);

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-x-clip pb-24 pt-32 lg:pt-28"
    >
      <div className="container-x grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <motion.div style={{ y: textY, opacity: fade }}>
          <motion.p {...item(0.15)} className="eyebrow">
            Hello, I&apos;m Harshit Pandey
          </motion.p>

          <h1 className="mt-6 text-[2.5rem] font-semibold leading-[1.06] tracking-tight sm:text-5xl xl:text-[3.7rem]">
            {lines.map((line, li) => (
              <span key={line} className="block overflow-hidden pb-[0.12em]">
                <motion.span
                  className={`block ${li === 1 ? "gradient-text" : ""}`}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, ease, delay: 0.3 + li * 0.14 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            {...item(0.7)}
            className="mt-7 max-w-xl space-y-4 text-base leading-relaxed text-muted sm:text-lg"
          >
            <p>
              I&apos;m a Technology Associate and Freelance Web Developer from
              India, passionate about building modern websites, streamlining
              business operations, and creating technology-driven solutions.
            </p>
            <p className="text-[0.95rem] sm:text-base">
              From developing websites for businesses across different
              industries to managing CRM systems and automation workflows for an
              international company, I enjoy turning real-world business
              challenges into practical digital solutions.
            </p>
          </motion.div>

          <motion.ul {...item(0.85)} className="mt-7 flex flex-wrap gap-2.5">
            {tags.map((t) => (
              <li key={t} className="tag !text-ink/85">
                <span className="mr-2 h-1.5 w-1.5 rounded-full bg-gradient-to-r from-blue to-cyan" />
                {t}
              </li>
            ))}
          </motion.ul>

          <motion.div
            {...item(1)}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a href="#projects" className="btn-primary group">
              Explore My Work
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden
              />
            </a>
            <a href="#contact" className="btn-ghost group">
              Let&apos;s Discuss a Project
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden
              />
            </a>
          </motion.div>

          <motion.div
            {...item(1.15)}
            className="mt-9 flex flex-wrap items-center gap-5"
          >
            <Socials />
            <span className="flex items-center gap-2 text-sm text-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Available now for freelance &amp; full-time work
            </span>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.1, ease, delay: 0.45 }}
          className="relative mx-auto w-full max-w-[400px] lg:max-w-[430px]"
        >
          <div
            aria-hidden
            className="absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-blue/30 via-violet/25 to-cyan/10 blur-3xl"
          />
          <motion.div style={{ y: portraitY }}>
            <div className="floaty relative">
              <div className="relative rounded-[2.2rem] bg-gradient-to-br from-blue/80 via-violet/60 to-cyan/50 p-px shadow-[0_40px_90px_-40px_rgba(61,139,255,0.7)]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[calc(2.2rem-1px)] bg-surface">
                  <Image
                    src={site.portrait}
                    alt="Portrait of Harshit Pandey"
                    fill
                    priority
                    sizes="(min-width: 1024px) 430px, 90vw"
                    className="object-cover object-top"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-bg/85 via-transparent to-transparent"
                  />
                  <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl glass px-4 py-3">
                    <div>
                      <p className="font-display text-sm font-semibold">
                        Harshit Pandey
                      </p>
                      <p className="text-xs text-muted">
                        Technology Associate · Web Developer
                      </p>
                    </div>
                    <span className="flex items-center gap-1 text-xs text-muted">
                      <MapPin className="h-3.5 w-3.5 text-cyan" aria-hidden />{" "}
                      India
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {floats.map((f, i) => (
            <motion.div
              key={f.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease, delay: 1.1 + i * 0.15 }}
              className={`absolute ${f.cls}`}
            >
              <span
                className={`${f.anim} glass flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium shadow-lg shadow-black/40`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
                {f.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] uppercase tracking-[0.3em] text-faint sm:flex"
      >
        <span className="flex h-9 w-5 justify-center rounded-full border border-white/20 pt-1.5">
          <span className="scroll-dot h-1.5 w-1 rounded-full bg-cyan" />
        </span>
        Scroll
      </motion.a>
    </section>
  );
}
