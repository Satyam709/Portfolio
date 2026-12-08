"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FiArrowUpRight, FiCheck, FiCopy, FiGithub, FiLinkedin } from "react-icons/fi";
import { profile } from "@/data/portfolio";
import { CONTAINER, EASE, Magnetic, SectionLabel, WordReveal } from "./motion";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; msg: string };

function Field({ name, label, type = "text", textarea = false }: { name: string; label: string; type?: string; textarea?: boolean }) {
  const cls =
    "peer w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 pb-2.5 pt-6 text-fg outline-none transition-colors placeholder-transparent focus:border-signal/60 focus:bg-white/[0.05]";
  return (
    <label className="relative block">
      {textarea ? (
        <textarea name={name} required placeholder={label} rows={5} className={`${cls} resize-none`} />
      ) : (
        <input name={name} type={type} required placeholder={label} className={cls} autoComplete={name} />
      )}
      <span className="pointer-events-none absolute left-4 top-2 text-xs text-muted transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs peer-focus:text-signal">
        {label}
      </span>
    </label>
  );
}

export default function Contact() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [copied, setCopied] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setStatus({ kind: "sent" });
      form.reset();
    } catch (err) {
      setStatus({ kind: "error", msg: err instanceof Error && err.message ? err.message : `Couldn't send. Email ${profile.email} directly.` });
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden pb-10 pt-24 sm:pt-32">
      <div aria-hidden className="glow pointer-events-none absolute left-1/2 top-[15%] h-[70vmax] w-[70vmax] -translate-x-1/2 bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-accent)_22%,transparent),transparent)]" />
      <div className={`relative ${CONTAINER}`}>
        <SectionLabel>contact</SectionLabel>
        <WordReveal text="Let's build something" className="font-display text-[clamp(3rem,10vw,8.5rem)] font-bold leading-[0.95] tracking-tighter" />
        <WordReveal as="p" text="that works." delay={0.25} className="text-brand w-fit pr-[0.05em] font-display text-[clamp(3rem,10vw,8.5rem)] font-bold leading-[0.95] tracking-tighter" />

        <div className="mt-14 grid grid-cols-[minmax(0,1fr)] gap-14 sm:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <div className="min-w-0">
            <p className="max-w-md text-lg leading-relaxed text-muted">
              Open to internships, open-source work and interesting problems. Write to me here, or reach me directly.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a href={`mailto:${profile.email}`} className="group inline-flex min-w-0 max-w-full items-center gap-2 font-display text-lg font-semibold [overflow-wrap:anywhere] min-[380px]:text-xl sm:text-2xl">
                <span className="bg-gradient-to-r from-signal to-signal bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 group-hover:bg-[length:100%_2px]">
                  {profile.email}
                </span>
              </a>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard
                    ?.writeText(profile.email)
                    .then(() => {
                      setCopied(true);
                      setTimeout(() => setCopied(false), 1800);
                    })
                    .catch(() => {});
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-1.5 text-xs text-muted transition-colors hover:text-fg"
                aria-live="polite"
              >
                {copied ? <><FiCheck className="text-signal" /> Copied</> : <><FiCopy /> Copy email</>}
              </button>
            </div>

            <ul className="mt-10 divide-y divide-white/[0.07] border-y border-white/[0.07]">
              {[
                { label: "GitHub", href: profile.github, Icon: FiGithub, handle: "Satyam709" },
                { label: "LinkedIn", href: profile.linkedin, Icon: FiLinkedin, handle: "satyam-chauhan" },
                { label: "Resume", href: profile.resume, Icon: FiArrowUpRight, handle: "Google Drive" },
              ].map(({ label, href, Icon, handle }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener" className="group flex items-center justify-between py-4 transition-colors hover:text-signal">
                    <span className="flex items-center gap-3 text-lg font-medium"><Icon /> {label}</span>
                    <span className="truncate pl-4 font-mono text-sm text-dim transition-transform duration-500 group-hover:-translate-x-2">{handle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form onSubmit={onSubmit} className="relative min-w-0 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field name="name" label="Your name" />
              <Field name="email" label="Your email" type="email" />
            </div>
            <Field name="message" label="What are you working on?" textarea />
            <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Magnetic>
                <button
                  type="submit"
                  disabled={status.kind === "sending"}
                  className="group relative overflow-hidden rounded-xl bg-accent px-8 py-4 font-medium text-on-accent disabled:opacity-70"
                >
                  <span className="absolute inset-0 -translate-x-full bg-[image:var(--sweep)] transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-0" />
                  <span className="relative transition-colors duration-500 group-hover:text-bg">
                    {status.kind === "sending" ? "Sending…" : "Send message"}
                  </span>
                </button>
              </Magnetic>
              <AnimatePresence mode="wait">
                {status.kind === "sent" && (
                  <motion.p key="ok" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ ease: EASE }} className="flex items-center gap-2 text-sm text-signal" role="status">
                    <FiCheck /> Message sent. I&apos;ll reply by email.
                  </motion.p>
                )}
                {status.kind === "error" && (
                  <motion.p key="err" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="max-w-xs text-sm text-danger" role="alert">
                    {status.msg}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </form>
        </div>

        <footer className="mt-24 flex flex-col justify-between gap-4 border-t border-white/[0.07] pt-8 text-sm text-dim sm:mt-32 md:flex-row">
          <p>© {new Date().getFullYear()} Satyam Chauhan</p>
          <p className="font-mono">
            <span className="text-accent-soft">{"//"}</span> {profile.quote}
          </p>
        </footer>
      </div>
    </section>
  );
}
