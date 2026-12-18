import React, { useState } from 'react';
import { ArrowUpRight, ArrowUp, Send } from 'lucide-react';
import { LINKS, UI_COPY, type Lang, type MotionPreset } from '../data/portfolioData';
import { Reveal, SplitHeading, MagneticButton } from './MotionPrimitives';

interface ContactFooterProps {
  lang: Lang;
  preset: MotionPreset;
}

export function ContactFooter({ lang, preset }: ContactFooterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'err' | 'req' | 'bad'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const n = name.trim();
    const em = email.trim();
    const msg = message.trim();

    if (!n || !em || !msg) {
      setStatus('req');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) {
      setStatus('bad');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(LINKS.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: n,
          email: em,
          message: msg,
          _subject: `Portfolio message from ${n}`,
        }),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('ok');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('err');
    }
  };

  const mailtoHref = `mailto:${LINKS.email}?subject=${encodeURIComponent(
    `Portfolio message from ${name || 'visitor'}`
  )}&body=${encodeURIComponent(message)}`;

  return (
    <>
      <section id="contact" className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-28">
        <Reveal preset={preset}>
          <p className="mb-3 text-xs font-medium tracking-wide text-[var(--accent)]">
            {UI_COPY.contact.kicker[lang]}
          </p>
        </Reveal>

        <div className="grid items-start gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <div>
            <SplitHeading
              key={`contact-h2-${lang}-${preset}`}
              prefix={UI_COPY.contact.hPrefix[lang]}
              accent={UI_COPY.contact.hAccent[lang]}
              preset={preset}
              className="font-display text-balance text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-tight tracking-tight text-[var(--ink)]"
            />

            <Reveal preset={preset} delay={0.14}>
              <a
                href={`mailto:${LINKS.email}`}
                className="mt-8 inline-block font-display text-xl font-semibold text-[var(--accent)] underline decoration-[var(--accent)]/40 underline-offset-8 transition-colors hover:decoration-[var(--accent)] md:text-2xl"
              >
                {LINKS.email}
              </a>

              <div className="mt-10 divide-y divide-[var(--line)] border-y border-[var(--line)]">
                <a
                  href={LINKS.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between py-4 text-sm transition-colors hover:text-[var(--accent)]"
                >
                  <span className="text-[var(--ink-muted)]">LinkedIn</span>
                  <span className="flex items-center gap-2 font-medium">
                    linkedin.com/in/gannagehad
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
                <a
                  href={LINKS.behance}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between py-4 text-sm transition-colors hover:text-[var(--accent)]"
                >
                  <span className="text-[var(--ink-muted)]">Behance</span>
                  <span className="flex items-center gap-2 font-medium">
                    behance.net/gannagehad
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
                <div className="flex items-center justify-between py-4 text-sm">
                  <span className="text-[var(--ink-muted)]">{UI_COPY.contact.location[lang]}</span>
                  <span className="font-medium text-[var(--ink)]">{UI_COPY.contact.locVal[lang]}</span>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal preset={preset} delay={0.18}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-[28px] border border-[var(--line)] bg-[var(--surface)] p-7 shadow-[var(--shadow-soft)] md:p-9"
            >
              <h3 className="font-display text-2xl font-semibold text-[var(--ink)]">
                {UI_COPY.contact.formTitle[lang]}
              </h3>
              <p className="mt-1.5 text-sm text-[var(--ink-muted)]">{UI_COPY.contact.formNote[lang]}</p>

              <div className="mt-6 space-y-4">
                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium text-[var(--ink-soft)]">
                    {UI_COPY.contact.name[lang]}
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                    className="w-full rounded-xl border border-[var(--line)] bg-[var(--ground)] px-4 py-3 text-sm text-[var(--ink)] outline-none transition-colors focus:border-[var(--accent)]"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium text-[var(--ink-soft)]">
                    {UI_COPY.contact.email[lang]}
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    className="w-full rounded-xl border border-[var(--line)] bg-[var(--ground)] px-4 py-3 text-sm text-[var(--ink)] outline-none transition-colors focus:border-[var(--accent)]"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium text-[var(--ink-soft)]">
                    {UI_COPY.contact.msg[lang]}
                  </span>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full resize-none rounded-xl border border-[var(--line)] bg-[var(--ground)] px-4 py-3 text-sm text-[var(--ink)] outline-none transition-colors focus:border-[var(--accent)]"
                  />
                </label>
              </div>

              <div className="mt-6">
                <MagneticButton className="w-full">
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3 text-sm font-semibold text-[var(--ground)] transition-transform duration-200 hover:scale-[1.015] disabled:opacity-60"
                  >
                    <span>{status === 'sending' ? UI_COPY.contact.sending[lang] : UI_COPY.contact.send[lang]}</span>
                    <Send className="h-4 w-4" />
                  </button>
                </MagneticButton>
              </div>

              {status !== 'idle' && status !== 'sending' && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`mt-4 text-sm ${
                    status === 'ok' ? 'text-[var(--accent)] font-medium' : 'text-[var(--ink-soft)]'
                  }`}
                >
                  {status === 'ok' && UI_COPY.contact.ok[lang]}
                  {status === 'req' && UI_COPY.contact.req[lang]}
                  {status === 'bad' && UI_COPY.contact.badEmail[lang]}
                  {status === 'err' && (
                    <>
                      {UI_COPY.contact.err[lang]}{' '}
                      <a href={mailtoHref} className="font-semibold text-[var(--accent)] underline underline-offset-4">
                        {UI_COPY.contact.errLink[lang]}
                      </a>
                    </>
                  )}
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-[var(--line)] bg-[var(--recessed)]/50">
        <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <h4 className="font-display text-sm font-semibold text-[var(--ink)]">{UI_COPY.footer.reach[lang]}</h4>
              <div className="mt-4 flex flex-col items-start gap-2 text-sm text-[var(--ink-soft)]">
                <a href={`mailto:${LINKS.email}`} className="hover:text-[var(--accent)]">{LINKS.email}</a>
                <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className="hover:text-[var(--accent)]">
                  linkedin.com/in/gannagehad
                </a>
                <a href={LINKS.behance} target="_blank" rel="noreferrer" className="hover:text-[var(--accent)]">
                  behance.net/gannagehad
                </a>
                <span>{UI_COPY.contact.locVal[lang]}</span>
              </div>
            </div>

            <div>
              <h4 className="font-display text-sm font-semibold text-[var(--ink)]">{UI_COPY.footer.explore[lang]}</h4>
              <div className="mt-4 grid grid-cols-2 gap-2 text-sm text-[var(--ink-soft)]">
                <a href="#home" className="hover:text-[var(--accent)]">{lang === 'ar' ? 'الرئيسية' : 'Home'}</a>
                <a href="#about" className="hover:text-[var(--accent)]">{UI_COPY.nav.about[lang]}</a>
                <a href="#education" className="hover:text-[var(--accent)]">{UI_COPY.nav.education[lang]}</a>
                <a href="#skills" className="hover:text-[var(--accent)]">{UI_COPY.nav.skills[lang]}</a>
                <a href="#projects" className="hover:text-[var(--accent)]">{UI_COPY.nav.projects[lang]}</a>
                <a href="#services" className="hover:text-[var(--accent)]">{UI_COPY.nav.services[lang]}</a>
              </div>
            </div>

            <div>
              <h4 className="font-display text-sm font-semibold text-[var(--ink)]">{UI_COPY.footer.aboutTitle[lang]}</h4>
              <p className="mt-4 max-w-[36ch] text-sm leading-relaxed text-[var(--ink-soft)]">
                {UI_COPY.footer.aboutLine[lang]}
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-6 text-xs text-[var(--ink-muted)]">
            <p>{UI_COPY.footer.copy[lang]} · {UI_COPY.footer.made[lang]}</p>
            <a
              href="#home"
              className="inline-flex items-center gap-1.5 font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
            >
              <span>{UI_COPY.footer.top[lang]}</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
