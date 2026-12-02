"use client";

// Automation, Skills, Education and "Why work with me" sections.
import { motion } from "framer-motion";
import { ArrowRight, Award, Check, GraduationCap } from "lucide-react";
import Image from "next/image";
import { automation, education, skills, why } from "@/data/content";
import { crmFlow } from "@/data/projects";
import { Flow } from "./Flow";
import { Icon, Reveal, SectionHeading, StaggerGroup, fadeUp } from "./ui";

export function Automation() {
  const openProject = (slug: string) => window.dispatchEvent(new CustomEvent("open-project", { detail: slug }));
  return (
    <section id="automation" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="CRM & Business Automation" lines={automation.heading} intro={automation.description} />

        <StaggerGroup className="mt-14 grid gap-5 md:grid-cols-2">
          {automation.features.map((f, i) => (
            <motion.article key={f.title} variants={fadeUp} whileHover={{ y: -6 }} className="card glow-border group p-7 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <span className="icon-tile transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                  <Icon name={f.icon} />
                </span>
                <span className="font-display text-sm text-faint">Feature 0{i + 1}</span>
              </div>
              <h3 className="mt-6 text-xl font-semibold">{f.title}</h3>
              {"text" in f && f.text && <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{f.text}</p>}
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {f.points.map((p) => (
                  <li key={p} className="flex gap-2.5 text-sm text-muted">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
              {"link" in f && f.link && (
                <button
                  type="button"
                  onClick={() => openProject(f.link.project)}
                  className="group/l mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan"
                >
                  {f.link.label}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover/l:translate-x-1" aria-hidden />
                </button>
              )}
            </motion.article>
          ))}
        </StaggerGroup>

        <Reveal className="card mt-6 overflow-hidden p-7 sm:p-10">
          <div aria-hidden className="absolute -bottom-32 right-0 h-72 w-72 rounded-full bg-cyan/10 blur-3xl" />
          <div className="relative flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan">CRM workflow</p>
            <Image src="/crm/highlevel-logo.svg" alt="HighLevel (GoHighLevel)" width={172} height={38} unoptimized className="h-6 w-auto opacity-90" />
          </div>
          <h3 className="relative mt-3 text-xl font-semibold sm:text-2xl">How a lead moves through the CRM</h3>
          <div className="relative mt-8">
            <Flow steps={crmFlow} direction="horizontal" highlight={2} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Skills & Technologies" lines={["The Tools and Technologies", "I Work With."]} />
        <StaggerGroup className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {skills.map((g) => (
            <motion.article
              key={g.title}
              variants={fadeUp}
              className="card glow-border p-7 lg:col-span-2"
            >
              <div className="flex items-center gap-4">
                <span className="icon-tile">
                  <Icon name={g.icon} />
                </span>
                <h3 className="text-sm font-semibold uppercase tracking-[0.16em]">{g.title}</h3>
              </div>
              <ul className="mt-6 flex flex-wrap gap-2.5">
                {g.items.map((s) => (
                  <motion.li
                    key={s}
                    whileHover={{ y: -3, scale: 1.04 }}
                    transition={{ type: "spring", stiffness: 400, damping: 18 }}
                    className="rounded-xl border border-white/[0.08] bg-white/[0.035] px-3.5 py-2 text-sm text-ink/85 transition-colors hover:border-cyan/50 hover:text-ink"
                  >
                    {s}
                  </motion.li>
                ))}
              </ul>
            </motion.article>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section id="education" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Education & Certifications" lines={["My Learning Journey."]} />
        <div className="mt-14 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="card glow-border is-on overflow-hidden p-8 sm:p-10">
            <div aria-hidden className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-blue/20 blur-3xl" />
            <span className="icon-tile relative">
              <GraduationCap className="h-5 w-5" aria-hidden />
            </span>
            <p className="relative mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-cyan">Education</p>
            <h3 className="relative mt-3 text-2xl font-semibold leading-snug">{education.degree}</h3>
            <p className="relative mt-3 text-muted">{education.school}</p>
            <p className="relative mt-6 inline-flex rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-sm font-medium">
              {education.detail}
            </p>
          </Reveal>

          <StaggerGroup className="grid gap-4 sm:grid-cols-2">
            {education.certifications.map((c, i, all) => (
              <motion.article
                key={c.title}
                variants={fadeUp}
                whileHover={{ y: -5 }}
                className={`card glow-border flex flex-col p-6 ${all.length % 2 && i === all.length - 1 ? "sm:col-span-2" : ""}`}
              >
                <Award className="h-6 w-6 text-violet" aria-hidden />
                <h3 className="mt-5 text-base font-semibold leading-snug">{c.title}</h3>
                <p className="mt-auto pt-4 text-sm text-muted">
                  {c.issuer}
                  {c.date && <span className="text-faint"> · {c.date}</span>}
                </p>
              </motion.article>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}

export function WhyMe() {
  return (
    <section id="why" className="section">
      <div className="container-x">
        <SectionHeading
          center
          eyebrow="Why Work With Me?"
          lines={["A Combination of Development,", "Automation & Business Understanding."]}
        />
        <StaggerGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {why.map((w, i) => (
            <motion.article key={w.title} variants={fadeUp} whileHover={{ y: -8 }} className="card glow-border overflow-hidden p-7">
              <span aria-hidden className="absolute -right-2 -top-4 font-display text-7xl font-bold text-white/[0.04]">
                {i + 1}
              </span>
              <span className="icon-tile">
                <Icon name={w.icon} />
              </span>
              <h3 className="mt-6 text-sm font-semibold uppercase tracking-[0.14em]">{w.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{w.text}</p>
            </motion.article>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
