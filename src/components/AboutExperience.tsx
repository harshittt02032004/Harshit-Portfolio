"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, CalendarDays, Check, ImagePlus, MapPin } from "lucide-react";
import Image from "next/image";
import { about, experience } from "@/data/content";
import { Icon, Reveal, SectionHeading, StaggerGroup, fadeUp } from "./ui";

export function About() {
  return (
    <section id="about" className="section">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading eyebrow="About Me" lines={about.heading} />
          </div>
          <div>
            <div className="space-y-5 text-base leading-relaxed text-muted sm:text-[1.05rem]">
              {about.paragraphs.map((p, i) => (
                <Reveal key={i} delay={i * 0.05}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-8 rounded-2xl border-l-2 border-cyan/70 bg-white/[0.03] px-6 py-5">
              <p className="font-display text-lg leading-snug text-ink sm:text-xl">{about.closing}</p>
            </Reveal>
          </div>
        </div>

        <StaggerGroup className="mt-16 grid gap-5 md:grid-cols-3">
          {about.cards.map((c) => (
            <motion.article
              key={c.title}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="card glow-border p-7"
            >
              <span className="icon-tile">
                <Icon name={c.icon} />
              </span>
              <h3 className="mt-6 text-sm font-semibold uppercase tracking-[0.16em]">{c.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{c.text}</p>
            </motion.article>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

function CrmShot({ src, label }: { src: string | null; label: string }) {
  if (src) {
    return (
      <figure className="overflow-hidden rounded-2xl border border-white/10">
        <div className="relative aspect-[16/10]">
          <Image src={src} alt={`GoHighLevel CRM — ${label}`} fill sizes="(min-width: 768px) 30vw, 90vw" className="object-cover object-top" />
        </div>
        <figcaption className="px-4 py-2.5 text-xs text-muted">{label}</figcaption>
      </figure>
    );
  }
  return (
    <div className="flex aspect-[16/10] flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-4 text-center">
      <ImagePlus className="h-6 w-6 text-faint" aria-hidden />
      <p className="text-sm font-medium text-ink/80">{label}</p>
      <p className="text-[0.7rem] leading-snug text-faint">Screenshot placeholder — add an image in public/crm</p>
    </div>
  );
}

export function Experience() {
  const e = experience;
  return (
    <section id="experience" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Employment"
          lines={["Professional Experience"]}
          intro="My role inside an international company — separate from the independent client work further down."
        />

        <Reveal className="card mt-14 overflow-hidden p-7 sm:p-10">
          <div aria-hidden className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-violet/20 blur-3xl" />
          <div className="relative flex flex-wrap items-start justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan">{e.role}</p>
              <h3 className="mt-2 text-2xl font-semibold sm:text-3xl">{e.company}</h3>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
                <li className="flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-faint" aria-hidden />
                  {e.period}
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-faint" aria-hidden />
                  {e.location}
                </li>
              </ul>
            </div>
            <a href={e.url} target="_blank" rel="noopener noreferrer" className="btn-ghost !py-2.5">
              canxglobal.com <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
          <p className="relative mt-6 max-w-3xl leading-relaxed text-muted">{e.description}</p>
        </Reveal>

        <ol className="relative mt-4 pl-8 sm:pl-12">
          <motion.span
            aria-hidden
            className="absolute bottom-6 left-[11px] top-0 w-px origin-top bg-gradient-to-b from-blue via-violet to-transparent sm:left-[19px]"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.6, ease: "easeOut" }}
          />
          {e.areas.map((a, i) => (
            <Reveal as="li" key={a.key} className="relative pt-10">
              <span
                aria-hidden
                className="absolute -left-8 top-[3.1rem] flex h-6 w-6 items-center justify-center rounded-full border border-blue/60 bg-bg sm:-left-12 sm:h-10 sm:w-10"
              >
                <span className="h-2 w-2 rounded-full bg-gradient-to-r from-blue to-cyan sm:hidden" />
                <span className="hidden font-display text-xs font-semibold text-cyan sm:block">
                  {String.fromCharCode(65 + i)}
                </span>
              </span>

              <div className="card glow-border p-6 sm:p-8">
                <div className={`grid gap-8 ${a.key === "web" ? "lg:grid-cols-[1fr_1.15fr] lg:items-center" : ""}`}>
                  <div>
                    <div className="flex items-center gap-4">
                      <span className="icon-tile">
                        <Icon name={a.icon} />
                      </span>
                      <h4 className="text-lg font-semibold sm:text-xl">{a.title}</h4>
                    </div>
                    <ul className={`mt-6 grid gap-3 ${a.key === "web" ? "" : "md:grid-cols-2 md:gap-x-8"}`}>
                      {a.points.map((p) => (
                        <li key={p} className="flex gap-3 text-[0.95rem] leading-relaxed text-muted">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-cyan" aria-hidden />
                          {p}
                        </li>
                      ))}
                    </ul>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {a.tags.map((t) => (
                        <li key={t} className="tag">
                          {t}
                        </li>
                      ))}
                    </ul>
                    {a.key === "web" && (
                      <a href={e.url} target="_blank" rel="noopener noreferrer" className="btn-primary mt-7">
                        View Live Website <ArrowUpRight className="h-4 w-4" aria-hidden />
                      </a>
                    )}
                  </div>

                  {a.key === "web" && (
                    <a
                      href={e.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Open the Can X Global website"
                      className="group relative block overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/50"
                    >
                      <div className="flex items-center gap-1.5 border-b border-white/10 bg-raised px-4 py-2.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                        <span className="ml-3 truncate rounded-full bg-white/[0.06] px-3 py-0.5 text-[0.7rem] text-muted">
                          canxglobal.com
                        </span>
                      </div>
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <Image
                          src="/projects/canx-global/home.webp"
                          alt="Homepage of the Can X Global Solutions website"
                          fill
                          sizes="(min-width: 1024px) 560px, 90vw"
                          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                      </div>
                    </a>
                  )}
                </div>

                {a.key === "crm" && (
                  <div className="mt-8 border-t border-white/[0.07] pt-7">
                    <a
                      href="https://www.gohighlevel.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/ghl relative flex flex-col items-start gap-5 overflow-hidden rounded-2xl border border-white/10 bg-[#0b1220] p-6 transition-colors hover:border-cyan/40 sm:flex-row sm:items-center sm:justify-between sm:p-8"
                    >
                      <span aria-hidden className="absolute -right-16 -top-20 h-56 w-56 rounded-full orb orb-blue" />
                      <span className="relative">
                        <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-faint">CRM platform</span>
                        {/* Official HighLevel wordmark — a trademark of HighLevel Inc., shown to identify the platform. */}
                        <Image
                          src="/crm/highlevel-logo.svg"
                          alt="HighLevel (GoHighLevel)"
                          width={172}
                          height={38}
                          unoptimized
                          className="mt-4 h-9 w-auto transition-transform duration-500 group-hover/ghl:scale-105"
                        />
                      </span>
                      <span className="relative max-w-sm text-sm leading-relaxed text-muted">
                        The CRM I managed day to day at Can X Global Solutions — pipelines, email and SMS templates,
                        and follow-up workflows.
                      </span>
                    </a>
                    {e.crmShots.some((s) => s.src) && (
                      <div className="mt-4 grid gap-4 sm:grid-cols-3">
                        {e.crmShots
                          .filter((s) => s.src)
                          .map((s) => (
                            <CrmShot key={s.label} {...s} />
                          ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
