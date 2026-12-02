"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, ChevronLeft, ChevronRight, Link2, Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { bookingFlow, projects, shotSrc, type Project } from "@/data/projects";
import { Flow } from "./Flow";
import { Reveal, SectionHeading, ease } from "./ui";

const intro = [
  "I've collaborated on website development projects for businesses and professionals across different industries, including healthcare, medical services, Ayurveda, construction, and immigration.",
  "My focus is not just on creating attractive websites. I develop business-oriented digital experiences that help clients showcase their services, build credibility, improve customer accessibility, and create opportunities to connect with potential customers.",
];

function BrowserBar({ url }: { url: string }) {
  return (
    <div className="flex items-center gap-1.5 border-b border-white/10 bg-raised px-4 py-2.5">
      <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
      <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
      <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
      <span className="ml-3 truncate rounded-full bg-white/[0.06] px-3 py-0.5 text-[0.7rem] text-muted">
        {url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
      </span>
    </div>
  );
}

function Actions({ p, onOpen, primary = "View Case Study" }: { p: Project; onOpen: () => void; primary?: string }) {
  return (
    <div className="flex flex-wrap gap-3">
      <button type="button" onClick={onOpen} className="btn-primary !px-5 !py-2.5">
        {primary}
      </button>
      <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-5 !py-2.5">
        View Live Website <ArrowUpRight className="h-4 w-4" aria-hidden />
      </a>
    </div>
  );
}

function Preview({ p, onOpen, sizes }: { p: Project; onOpen: () => void; sizes: string }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Open the ${p.name} case study`}
      className="group/prev relative block w-full overflow-hidden text-left"
    >
      <BrowserBar url={p.url} />
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={shotSrc(p, p.shots[0])}
          alt={`Homepage of the ${p.name} website`}
          fill
          sizes={sizes}
          className="object-cover object-top transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-bg/55 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover/prev:opacity-100 group-focus-visible/prev:opacity-100">
          <span className="glass flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold">
            <Maximize2 className="h-4 w-4 text-cyan" aria-hidden /> Preview project
          </span>
        </div>
      </div>
    </button>
  );
}

function Card({ p, onOpen }: { p: Project; onOpen: () => void }) {
  return (
    <Reveal
      as="article"
      className={`card glow-border group flex overflow-hidden transition-[translate,box-shadow] duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_30px_70px_-35px_rgba(61,139,255,0.55)] ${
        p.wide ? "flex-col md:col-span-2 lg:col-span-3 lg:flex-row" : "flex-col"
      }`}
    >
      <div className={p.wide ? "lg:w-[52%] lg:shrink-0" : ""}>
        <Preview p={p} onOpen={onOpen} sizes={p.wide ? "(min-width: 1024px) 620px, 92vw" : "(min-width: 1024px) 400px, (min-width: 768px) 46vw, 92vw"} />
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-center justify-between gap-4">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-cyan">{p.category}</p>
          <span className="font-display text-sm text-faint">{p.number}</span>
        </div>
        <h3 className="mt-3 text-xl font-semibold">{p.name}</h3>
        <p className="mt-3 text-[0.93rem] leading-relaxed text-muted">{p.summary}</p>
        <p className="mt-4 text-sm text-ink/80">
          <span className="text-faint">My contribution — </span>
          {p.contribution.slice(0, 2).join(", ")}.
        </p>
        {p.related && (
          <p className="mt-4 flex items-start gap-2 rounded-xl border border-violet/25 bg-violet/[0.08] px-3 py-2 text-xs leading-snug text-ink/80">
            <Link2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet" aria-hidden />
            {p.related}
          </p>
        )}
        <ul className="mt-5 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-7">
          <Actions p={p} onOpen={onOpen} />
        </div>
      </div>
    </Reveal>
  );
}

function Featured({ p, onOpen }: { p: Project; onOpen: () => void }) {
  return (
    <Reveal as="article" className="card glow-border is-on group relative overflow-hidden" >
      <div aria-hidden className="absolute -left-32 top-1/3 h-80 w-80 rounded-full bg-blue/15 blur-3xl" />
      <div className="relative grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-gradient-to-r from-blue to-violet px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em]">
              Featured project · {p.number}
            </span>
            <span className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-cyan">{p.category}</span>
          </div>
          <h3 className="mt-5 text-3xl font-semibold sm:text-4xl">{p.name}</h3>
          <div className="mt-5 space-y-3 text-[0.97rem] leading-relaxed text-muted">
            {p.overview.map((o) => (
              <p key={o}>{o}</p>
            ))}
          </div>

          <div className="mt-7 overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/50">
            <Preview p={p} onOpen={onOpen} sizes="(min-width: 1024px) 600px, 92vw" />
          </div>

          <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
            {p.value.map((v) => (
              <li key={v} className="flex gap-2.5 text-sm text-ink/85">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden />
                {v}
              </li>
            ))}
          </ul>
          <ul className="mt-6 flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <li key={t} className="tag">
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Actions p={p} onOpen={onOpen} primary="Explore Project" />
          </div>
        </div>

        <div className="border-t border-white/[0.07] bg-white/[0.02] p-6 sm:p-10 lg:border-l lg:border-t-0">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-cyan">Booking Automation</p>
          <h4 className="mt-3 text-xl font-semibold leading-snug sm:text-2xl">
            From Patient Enquiry to Appointment Coordination
          </h4>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
            <p>
              I worked on booking automation to simplify appointment-related processes and reduce repetitive manual
              coordination.
            </p>
            <p>
              The automation was designed to organize booking enquiries, improve communication, and support a smoother
              appointment management experience.
            </p>
          </div>
          <div className="mt-7">
            <Flow steps={bookingFlow} highlight={3} />
          </div>
        </div>
      </div>
    </Reveal>
  );
}

/* ───────────────────────── Case study modal + lightbox ───────────────────────── */

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan">{title}</h4>
      <ul className="mt-4 space-y-2.5">
        {items.map((v) => (
          <li key={v} className="flex gap-2.5 text-[0.93rem] leading-relaxed text-muted">
            <Check className="mt-1 h-4 w-4 shrink-0 text-cyan" aria-hidden />
            {v}
          </li>
        ))}
      </ul>
    </div>
  );
}

function CaseStudy({ p, onClose, onNav }: { p: Project; onClose: () => void; onNav: (dir: 1 | -1) => void }) {
  const [light, setLight] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const desktop = p.shots.filter((s) => !s.mobile);
  const mobile = p.shots.find((s) => s.mobile);

  const step = useCallback(
    (d: number) => setLight((i) => (i === null ? i : (i + d + p.shots.length) % p.shots.length)),
    [p.shots.length]
  );

  useEffect(() => {
    closeRef.current?.focus();
  }, [p.slug]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (light !== null) setLight(null);
        else onClose();
      }
      if (light !== null && e.key === "ArrowRight") step(1);
      if (light !== null && e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [light, onClose, step]);

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="absolute inset-0 bg-bg/80 backdrop-blur-md" onClick={onClose} aria-hidden />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cs-title"
        initial={{ y: 60, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.5, ease }}
        className="relative flex max-h-[94svh] w-full max-w-5xl flex-col overflow-hidden rounded-t-3xl border border-white/10 bg-surface shadow-2xl shadow-black/70 sm:rounded-3xl"
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.07] px-5 py-3.5 sm:px-8">
          <p className="truncate text-xs font-semibold uppercase tracking-[0.18em] text-faint">
            Case study {p.number} / {String(projects.length).padStart(2, "0")}
          </p>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => onNav(-1)} aria-label="Previous project" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-muted hover:text-ink">
              <ChevronLeft className="h-4 w-4" aria-hidden />
            </button>
            <button type="button" onClick={() => onNav(1)} aria-label="Next project" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-muted hover:text-ink">
              <ChevronRight className="h-4 w-4" aria-hidden />
            </button>
            <button ref={closeRef} type="button" onClick={onClose} aria-label="Close case study" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.08] hover:bg-white/15">
              <X className="h-4 w-4" aria-hidden />
            </button>
          </div>
        </div>

        <div data-lenis-prevent className="overflow-y-auto overscroll-contain">
          <motion.div key={p.slug} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease }}>
            <button type="button" onClick={() => setLight(0)} aria-label="Open homepage screenshot full size" className="group relative block w-full">
              <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-[16/9]">
                <Image src={shotSrc(p, p.shots[0])} alt={`Homepage of the ${p.name} website`} fill sizes="(min-width: 1024px) 1024px, 100vw" className="object-cover object-top" />
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/10 to-transparent" />
              </div>
            </button>

            <div className="px-5 pb-10 sm:px-10">
              <div className="-mt-10 relative flex flex-wrap items-end justify-between gap-5">
                <div>
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-cyan">{p.category}</p>
                  <h3 id="cs-title" className="mt-2 text-3xl font-semibold sm:text-4xl">
                    {p.name}
                  </h3>
                </div>
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  View Live Website <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
              </div>

              {p.related && (
                <p className="mt-6 flex items-start gap-2 rounded-xl border border-violet/25 bg-violet/[0.08] px-4 py-3 text-sm text-ink/85">
                  <Link2 className="mt-0.5 h-4 w-4 shrink-0 text-violet" aria-hidden />
                  {p.related}
                </p>
              )}

              <div className="mt-9 grid gap-10 lg:grid-cols-[1.25fr_0.75fr]">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan">Project overview</h4>
                  <div className="mt-4 space-y-3 leading-relaxed text-muted">
                    {p.overview.map((o) => (
                      <p key={o}>{o}</p>
                    ))}
                  </div>
                </div>
                <dl className="space-y-5 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-6 text-sm">
                  <div>
                    <dt className="text-xs uppercase tracking-[0.16em] text-faint">Industry</dt>
                    <dd className="mt-1 text-ink">{p.industry}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-[0.16em] text-faint">Business objective</dt>
                    <dd className="mt-1 leading-relaxed text-ink/90">{p.objective}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-[0.16em] text-faint">Technologies</dt>
                    <dd className="mt-2 flex flex-wrap gap-2">
                      {p.tech.map((t) => (
                        <span key={t} className="tag">
                          {t}
                        </span>
                      ))}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-10 grid gap-9 border-t border-white/[0.07] pt-9 md:grid-cols-3">
                <List title="My contribution" items={p.contribution} />
                <List title="Website features" items={p.features} />
                <List title="Business value" items={p.value} />
              </div>

              {p.featured && (
                <div className="mt-10 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-6 sm:p-8">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan">
                    Booking automation — from patient enquiry to appointment coordination
                  </h4>
                  <div className="mt-6">
                    <Flow steps={bookingFlow} direction="horizontal" highlight={3} />
                  </div>
                </div>
              )}

              <div className="mt-10 border-t border-white/[0.07] pt-9">
                <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan">Gallery</h4>
                <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_auto]">
                  <ul className="grid grid-cols-2 gap-4">
                    {desktop.map((s) => {
                      const idx = p.shots.indexOf(s);
                      return (
                        <li key={s.file}>
                          <button type="button" onClick={() => setLight(idx)} className="group block w-full overflow-hidden rounded-xl border border-white/10 text-left" aria-label={`Open ${s.label} screenshot`}>
                            <span className="relative block aspect-[16/10] overflow-hidden">
                              <Image src={shotSrc(p, s)} alt={`${p.name} — ${s.label}`} fill sizes="(min-width: 1024px) 380px, 46vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                            </span>
                            <span className="block px-3 py-2 text-xs text-muted">{s.label} · Desktop</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                  {mobile && (
                    <button type="button" onClick={() => setLight(p.shots.indexOf(mobile))} aria-label="Open mobile screenshot" className="group mx-auto w-[190px] self-start overflow-hidden rounded-[1.8rem] border-4 border-raised bg-raised shadow-xl shadow-black/50">
                      <span className="relative block aspect-[390/844] overflow-hidden rounded-[1.5rem]">
                        <Image src={shotSrc(p, mobile)} alt={`${p.name} — mobile view`} fill sizes="190px" className="object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                      </span>
                      <span className="block py-2 text-center text-xs text-muted">Mobile</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <AnimatePresence>
        {light !== null && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-4 sm:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLight(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${p.name} screenshot: ${p.shots[light].label}`}
          >
            <motion.div
              key={light}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative max-h-full w-full ${p.shots[light].mobile ? "aspect-[390/844] max-w-[390px]" : "aspect-[16/10] max-w-6xl"}`}
              style={{ maxHeight: "86svh" }}
            >
              <Image src={shotSrc(p, p.shots[light])} alt={`${p.name} — ${p.shots[light].label}`} fill sizes="100vw" className="rounded-xl object-contain" />
            </motion.div>
            <p className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-4 py-1.5 text-xs">
              {p.shots[light].label} · {light + 1} / {p.shots.length}
            </p>
            <button type="button" aria-label="Close" onClick={() => setLight(null)} className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20">
              <X className="h-5 w-5" aria-hidden />
            </button>
            <button type="button" aria-label="Previous image" onClick={(e) => (e.stopPropagation(), step(-1))} className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 hover:bg-white/20">
              <ChevronLeft className="h-5 w-5" aria-hidden />
            </button>
            <button type="button" aria-label="Next image" onClick={(e) => (e.stopPropagation(), step(1))} className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 hover:bg-white/20">
              <ChevronRight className="h-5 w-5" aria-hidden />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function Projects() {
  const [open, setOpen] = useState<string | null>(null);
  const current = projects.find((p) => p.slug === open) ?? null;
  const featured = projects.find((p) => p.featured)!;

  useEffect(() => {
    // Other sections can open a case study with: window.dispatchEvent(new CustomEvent("open-project", { detail: slug }))
    const onOpen = (e: Event) => setOpen((e as CustomEvent<string>).detail);
    window.addEventListener("open-project", onOpen);
    return () => window.removeEventListener("open-project", onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    window.__lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.__lenis?.start();
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const nav = (dir: 1 | -1) => {
    const i = projects.findIndex((p) => p.slug === open);
    setOpen(projects[(i + dir + projects.length) % projects.length].slug);
  };

  return (
    <section id="projects" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Freelance Client Projects" lines={["Selected Work —", "Websites Built for Real Businesses."]} intro={intro} />

        <div className="mt-14">
          <Featured p={featured} onOpen={() => setOpen(featured.slug)} />
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects
            .filter((p) => !p.featured)
            .map((p) => (
              <Card key={p.slug} p={p} onOpen={() => setOpen(p.slug)} />
            ))}
        </div>
      </div>

      <AnimatePresence>{current && <CaseStudy p={current} onClose={() => setOpen(null)} onNav={nav} />}</AnimatePresence>
    </section>
  );
}
