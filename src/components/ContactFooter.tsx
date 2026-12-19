import React, { useState } from 'react';
import { ArrowUpRight, ArrowUp, Send, MapPin, Mail, Copy, Check } from 'lucide-react';
import { LINKS, UI_COPY, type Lang, type MotionPreset } from '../data/portfolioData';
import { Reveal, SplitHeading, MagneticButton } from './MotionPrimitives';

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM6.814 20.452H3.86V9h2.954v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function BehanceIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M9.5 11.4c.9-.5 1.4-1.3 1.4-2.4 0-2.2-1.6-3.3-4.3-3.3H1v12.6h5.9c2.9 0 4.7-1.4 4.7-3.8 0-1.6-.8-2.7-2.1-3.1zM3.8 7.9h2.5c1.2 0 1.9.5 1.9 1.5s-.7 1.5-1.9 1.5H3.8v-3zm2.8 8.2H3.8v-3.2h2.8c1.4 0 2.1.6 2.1 1.6s-.7 1.6-2.1 1.6zM19.9 6.6h-5.3v1.6h5.3V6.6zm-2.5 2.6c-2.9 0-4.9 2.1-4.9 4.9 0 3 2 4.8 5 4.8 2.2 0 3.7-1 4.4-2.7h-2.5c-.3.6-.9 1-1.9 1-1.3 0-2.2-.7-2.4-2.2h7c.1-3.6-1.7-5.8-4.7-5.8zm-2.3 3.9c.2-1.2 1-1.9 2.3-1.9 1.2 0 2 .7 2.1 1.9h-4.4z" />
    </svg>
  );
}

function KafiilIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <text
        x="12"
        y="17"
        textAnchor="middle"
        fill="currentColor"
        fontSize="16"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
      >
        K
      </text>
    </svg>
  );
}

function KhamsatIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <text
        x="12"
        y="17.5"
        textAnchor="middle"
        fill="currentColor"
        fontSize="17"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
      >
        5
      </text>
    </svg>
  );
}

interface ContactFooterProps {
  lang: Lang;
  preset: MotionPreset;
}

export function ContactFooter({ lang, preset }: ContactFooterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'err' | 'req' | 'bad'>('idle');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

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

        <SplitHeading
          key={`contact-h2-${lang}-${preset}`}
          prefix={UI_COPY.contact.hPrefix[lang]}
          accent={UI_COPY.contact.hAccent[lang]}
          preset={preset}
          className="max-w-[22ch] font-display text-balance text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-tight tracking-tight text-[var(--ink)]"
        />

        <Reveal preset={preset} delay={0.12}>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${LINKS.email}`}
              className="inline-flex items-center gap-2.5 font-display text-lg font-semibold text-[var(--accent)] underline decoration-[var(--accent)]/40 underline-offset-8 transition-colors hover:decoration-[var(--accent)] sm:text-xl md:text-2xl"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                <Mail className="h-4.5 w-4.5" />
              </span>
              <span className="break-all">{LINKS.email}</span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={lang === 'ar' ? 'نسخ الإيميل' : 'Copy email'}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--ink-soft)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span className="text-[var(--accent)]">{lang === 'ar' ? 'تم النسخ' : 'Copied'}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{lang === 'ar' ? 'نسخ' : 'Copy'}</span>
                </>
              )}
            </button>
          </div>
        </Reveal>

        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
          <Reveal preset={preset} delay={0.16} className="flex h-full flex-col">
            <div className="grid flex-1 gap-4 sm:grid-cols-2">
                <a
                  href={LINKS.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[var(--shadow-soft)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]/70"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] transition-colors duration-200 group-hover:bg-[var(--accent)] group-hover:text-[var(--ground)]">
                      <LinkedInIcon className="h-5 w-5" />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--ink-muted)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)] rtl:group-hover:-translate-x-0.5" />
                  </div>
                  <div className="mt-5">
                    <p className="font-display text-base font-semibold text-[var(--ink)]">LinkedIn</p>
                    <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                      {lang === 'ar' ? 'تواصل مهني وسيرتي الذاتية' : 'Professional profile'}
                    </p>
                    <p className="mt-2.5 truncate text-xs font-medium text-[var(--accent)]">
                      in/gannagehad
                    </p>
                  </div>
                </a>

                <a
                  href={LINKS.behance}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[var(--shadow-soft)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]/70"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] transition-colors duration-200 group-hover:bg-[var(--accent)] group-hover:text-[var(--ground)]">
                      <BehanceIcon className="h-5 w-5" />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--ink-muted)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)] rtl:group-hover:-translate-x-0.5" />
                  </div>
                  <div className="mt-5">
                    <p className="font-display text-base font-semibold text-[var(--ink)]">Behance</p>
                    <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                      {lang === 'ar' ? 'دراسات الحالة والأعمال' : 'Case studies & portfolio'}
                    </p>
                    <p className="mt-2.5 truncate text-xs font-medium text-[var(--accent)]">
                      behance.net/gannagehad
                    </p>
                  </div>
                </a>

                <div className="pt-2 sm:col-span-2">
                  <p className="text-xs font-medium tracking-wide text-[var(--ink-muted)]">
                    {lang === 'ar' ? 'منصات العمل الحر' : 'Freelance platforms'}
                  </p>
                </div>

                <a
                  href={LINKS.kafiil}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[var(--shadow-soft)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]/70"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] transition-colors duration-200 group-hover:bg-[var(--accent)] group-hover:text-[var(--ground)]">
                      <KafiilIcon className="h-5 w-5" />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--ink-muted)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)] rtl:group-hover:-translate-x-0.5" />
                  </div>
                  <div className="mt-5">
                    <p className="font-display text-base font-semibold text-[var(--ink)]">
                      {lang === 'ar' ? 'كفيل · Kafiil' : 'Kafiil'}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                      {lang === 'ar' ? 'خدمات ومشاريع تصميم مستقلة' : 'Freelance design services'}
                    </p>
                    <p className="mt-2.5 truncate text-xs font-medium text-[var(--accent)]">
                      kafiil.com/u/ganna_gehad
                    </p>
                  </div>
                </a>

                <a
                  href={LINKS.khamsat}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[var(--shadow-soft)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]/70"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] transition-colors duration-200 group-hover:bg-[var(--accent)] group-hover:text-[var(--ground)]">
                      <KhamsatIcon className="h-5 w-5" />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--ink-muted)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)] rtl:group-hover:-translate-x-0.5" />
                  </div>
                  <div className="mt-5">
                    <p className="font-display text-base font-semibold text-[var(--ink)]">
                      {lang === 'ar' ? 'خمسات · Khamsat' : 'Khamsat'}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                      {lang === 'ar' ? 'خدمات UI/UX مصغّرة' : 'UI/UX freelance gigs'}
                    </p>
                    <p className="mt-2.5 truncate text-xs font-medium text-[var(--accent)]">
                      khamsat.com/user/gannagehad
                    </p>
                  </div>
                </a>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--line)] bg-[var(--recessed)]/55 px-5 py-4 sm:col-span-2">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--accent)] shadow-[var(--shadow-soft)]">
                      <MapPin className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="text-[11px] font-medium text-[var(--ink-muted)]">
                        {UI_COPY.contact.location[lang]}
                      </p>
                      <p className="font-display text-sm font-semibold text-[var(--ink)]">
                        {UI_COPY.contact.locVal[lang]}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-[var(--accent)]">
                    {lang === 'ar' ? 'متاحة للعمل عن بُعد' : 'Open to remote work'}
                  </span>
                </div>
            </div>
          </Reveal>

          <Reveal preset={preset} delay={0.2} className="h-full">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex h-full flex-col rounded-[28px] border border-[var(--line)] bg-[var(--surface)] p-7 shadow-[var(--shadow-soft)] md:p-9"
            >
              <h3 className="font-display text-2xl font-semibold text-[var(--ink)]">
                {UI_COPY.contact.formTitle[lang]}
              </h3>
              <p className="mt-1.5 text-sm text-[var(--ink-muted)]">{UI_COPY.contact.formNote[lang]}</p>

              <div className="mt-6 flex flex-1 flex-col gap-4">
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

                <label className="flex flex-1 flex-col">
                  <span className="mb-1.5 block text-xs font-medium text-[var(--ink-soft)]">
                    {UI_COPY.contact.msg[lang]}
                  </span>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="min-h-[120px] w-full flex-1 resize-none rounded-xl border border-[var(--line)] bg-[var(--ground)] px-4 py-3 text-sm text-[var(--ink)] outline-none transition-colors focus:border-[var(--accent)]"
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
        <div className="mx-auto max-w-[1200px] px-5 pt-14 pb-28 sm:pb-32 md:px-8">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <h4 className="font-display text-sm font-semibold text-[var(--ink)]">{UI_COPY.footer.reach[lang]}</h4>
              <div className="mt-4 flex flex-col items-start gap-2.5 text-sm text-[var(--ink-soft)]">
                <a
                  href={`mailto:${LINKS.email}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[var(--accent)]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <span>{LINKS.email}</span>
                </a>
                <a
                  href={LINKS.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[var(--accent)]"
                >
                  <LinkedInIcon className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                  <span>linkedin.com/in/gannagehad</span>
                </a>
                <a
                  href={LINKS.behance}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[var(--accent)]"
                >
                  <BehanceIcon className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <span>behance.net/gannagehad</span>
                </a>
                <a
                  href={LINKS.kafiil}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[var(--accent)]"
                >
                  <KafiilIcon className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <span>{lang === 'ar' ? 'كفيل (Kafiil)' : 'kafiil.com/u/ganna_gehad'}</span>
                </a>
                <a
                  href={LINKS.khamsat}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[var(--accent)]"
                >
                  <KhamsatIcon className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <span>{lang === 'ar' ? 'خمسات (Khamsat)' : 'khamsat.com/user/gannagehad'}</span>
                </a>
                <span className="inline-flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <span>{UI_COPY.contact.locVal[lang]}</span>
                </span>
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
