"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CircleAlert, CircleCheck, Download, LoaderCircle, Mail, MapPin, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { site, whatsappUrl } from "@/data/site";
import { Brand, Reveal, SectionHeading } from "./ui";

type Status = { state: "idle" | "sending" | "sent" } | { state: "error"; message: string; mailto: string };

const field =
  "w-full rounded-2xl border border-white/10 bg-white/[0.035] px-4 py-3.5 text-[0.95rem] text-ink placeholder:text-faint transition-colors focus:border-cyan/60 focus:bg-white/[0.06] focus:outline-none";

export function Contact() {
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(
      `${data.message}\n\n— ${data.name} (${data.email})`
    )}`;
    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        form.reset();
        setStatus({ state: "sent" });
        return;
      }
      const { error } = await res.json().catch(() => ({ error: "" }));
      setStatus({
        state: "error",
        mailto,
        message:
          res.status === 422
            ? error
            : "Your message could not be sent from this form right now. Nothing was lost — you can send it by email instead.",
      });
    } catch {
      setStatus({ state: "error", mailto, message: "Network error — your message was not sent. You can send it by email instead." });
    }
  }

  const details = [
    { icon: <Mail className="h-4 w-4" aria-hidden />, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: <Brand name="linkedin" className="h-4 w-4" />, label: "LinkedIn", value: "harshit-pandey-308807258", href: site.linkedin },
    { icon: <Brand name="github" className="h-4 w-4" />, label: "GitHub", value: site.github.replace("https://github.com/", ""), href: site.github },
    { icon: <MapPin className="h-4 w-4" aria-hidden />, label: "Location", value: site.location },
  ];

  return (
    <section id="contact" className="section">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2.2rem] border border-white/10 bg-surface/80 p-6 sm:p-12 lg:p-16">
          <div aria-hidden className="orb orb-a -left-24 -top-24 h-80 w-80 orb-blue" />
          <div aria-hidden className="orb orb-b -bottom-32 -right-20 h-96 w-96 orb-violet" />

          <div className="relative grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Contact"
                lines={["Have a Project in Mind?", "Let's Build Something That Moves Your Business Forward."]}
                intro={[
                  "Whether you're looking for a professional business website, a better digital presence, CRM management, or automated business workflows, I'd love to hear about your project.",
                  "Let's discuss how technology can help your business create new opportunities.",
                ]}
              />

              <Reveal className="mt-9">
                <dl className="space-y-3">
                  {details.map((d) => (
                    <div key={d.label} className="flex items-center gap-4">
                      <dt className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-cyan">
                        {d.icon}
                        <span className="sr-only">{d.label}</span>
                      </dt>
                      <dd className="min-w-0 text-sm">
                        <span className="block text-xs text-faint">{d.label}</span>
                        {d.href ? (
                          <a
                            href={d.href}
                            {...(d.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                            className="block break-all text-ink transition-colors hover:text-cyan"
                          >
                            {d.value}
                          </a>
                        ) : (
                          <span className="text-ink">{d.value}</span>
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-6 flex items-start gap-2.5 text-sm text-muted">
                  <span className="relative mt-1.5 flex h-2 w-2 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  {site.availability}
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a href={`mailto:${site.email}`} className="btn-primary !px-5 !py-2.5">
                    <Mail className="h-4 w-4" aria-hidden /> Email Me
                  </a>
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-5 !py-2.5">
                    <Brand name="whatsapp" className="h-4 w-4 text-emerald-400" /> WhatsApp
                  </a>
                  <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-5 !py-2.5">
                    <Brand name="linkedin" className="h-4 w-4" /> LinkedIn
                  </a>
                  <a href={site.github} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-5 !py-2.5">
                    <Brand name="github" className="h-4 w-4" /> GitHub
                  </a>
                  <a href={site.resume} download className="btn-ghost !px-5 !py-2.5">
                    <Download className="h-4 w-4" aria-hidden /> Download Résumé
                  </a>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.1}>
              <form onSubmit={onSubmit} className="glass rounded-3xl p-6 sm:p-8" aria-label="Project enquiry form">
                <h3 className="text-xl font-semibold">Tell me about your project</h3>
                <p className="mt-2 text-sm text-muted">I usually reply within a day.</p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <label className="block text-sm">
                    <span className="mb-2 block text-muted">Name</span>
                    <input name="name" required autoComplete="name" maxLength={120} className={field} placeholder="Your name" />
                  </label>
                  <label className="block text-sm">
                    <span className="mb-2 block text-muted">Email</span>
                    <input name="email" type="email" required autoComplete="email" maxLength={200} className={field} placeholder="you@company.com" />
                  </label>
                </div>
                <label className="mt-4 block text-sm">
                  <span className="mb-2 block text-muted">Subject</span>
                  <input name="subject" required maxLength={200} className={field} placeholder="Website, CRM, automation…" />
                </label>
                <label className="mt-4 block text-sm">
                  <span className="mb-2 block text-muted">Message</span>
                  <textarea name="message" required minLength={10} maxLength={5000} rows={5} className={`${field} resize-y`} placeholder="A few lines about what you need" />
                </label>
                {/* Honeypot — hidden from people, tempting to bots */}
                <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />

                <button type="submit" disabled={status.state === "sending"} className="btn-primary mt-6 w-full disabled:cursor-wait disabled:opacity-70">
                  {status.state === "sending" ? (
                    <>
                      <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden /> Sending…
                    </>
                  ) : (
                    <>
                      Send Message <Send className="h-4 w-4" aria-hidden />
                    </>
                  )}
                </button>

                <div aria-live="polite">
                  <AnimatePresence mode="wait">
                    {status.state === "sent" && (
                      <motion.p
                        key="ok"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mt-4 flex items-start gap-2.5 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200"
                      >
                        <CircleCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                        Thank you — your message has been delivered. I&apos;ll be in touch soon.
                      </motion.p>
                    )}
                    {status.state === "error" && (
                      <motion.p
                        key="err"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mt-4 flex items-start gap-2.5 rounded-2xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-sm text-amber-100"
                      >
                        <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                        <span>
                          {status.message}{" "}
                          <a href={status.mailto} className="font-semibold underline underline-offset-2">
                            Send by email
                          </a>
                        </span>
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
