'use client';

import { useId, useState } from 'react';
import { ArrowUpRight, Check, Copy, HelpCircle, Info, Mail, PenLine, Send } from 'lucide-react';
import { useSite } from '@/components/layout/Providers';
import { CONTACT_EMAIL } from '@/lib/i18n';

const CARD_ICONS = {
  editorial: PenLine,
  info: Info,
  help: HelpCircle,
} as const;

type TopicKey = 'editorial' | 'info' | 'help' | 'account';

export default function ContactPanel() {
  const { t } = useSite();
  const nameId = useId();
  const topicId = useId();
  const msgId = useId();

  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [topic, setTopic] = useState<TopicKey>('editorial');
  const [message, setMessage] = useState('');

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  const handleCompose = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `[The Libya Guide — ${t.contact.topics[topic]}]${name.trim() ? ` from ${name.trim()}` : ''}`;
    const body = `${message.trim()}\n\n---\nSender: ${name.trim() || 'Reader'}\nTopic: ${t.contact.topics[topic]}`;
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-8 pt-10 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
      <div className="max-w-3xl">
        <h1 className="font-display text-[2.15rem] font-extrabold leading-[1.04] tracking-[-0.028em] text-ink text-balance sm:text-5xl lg:text-[3.5rem]">
          {t.contact.title}
        </h1>
        <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-muted sm:mt-3 sm:text-[15px]">
          {t.contact.lede}
        </p>
      </div>

      {/* Direct email highlight bar */}
      <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-sea/20 bg-sea-soft/70 p-5 sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:rounded-3xl sm:p-7">
        <div>
          <p className="text-xs font-semibold text-sea">{t.contact.directLabel}</p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            dir="ltr"
            className="mt-1.5 inline-flex items-center gap-2 font-display text-xl font-extrabold text-ink hover:text-sea sm:text-3xl"
          >
            <Mail className="size-5 shrink-0 text-sea sm:size-6" aria-hidden />
            <span className="break-all">{CONTACT_EMAIL}</span>
          </a>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-ink/20 bg-white px-4 text-sm font-semibold text-ink shadow-xs transition-colors hover:border-sea hover:text-sea active:scale-[0.98]"
          >
            {copied ? <Check className="size-4 text-open" aria-hidden /> : <Copy className="size-4 text-sea" aria-hidden />}
            {copied ? t.contact.copied : t.contact.copyEmail}
          </button>
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Inquiry — The Libya Guide')}`}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-sea px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0c3354]"
          >
            {t.contact.openMail}
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </div>
      </div>

      {/* Three clear inquiry channels */}
      <div className="mt-8 grid gap-4 sm:gap-5 md:grid-cols-3">
        {t.contact.cards.map((card) => {
          const Icon = CARD_ICONS[card.id as keyof typeof CARD_ICONS] ?? Info;
          return (
            <article
              key={card.id}
              className="flex flex-col rounded-2xl border border-line bg-white p-5 shadow-card transition-shadow hover:shadow-lift sm:p-6"
            >
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-sea-soft text-sea">
                <Icon className="size-5" aria-hidden />
              </span>
              <h2 className="mt-4 font-display text-xl font-extrabold leading-snug text-ink sm:text-2xl">
                {card.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{card.body}</p>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(card.subject)}`}
                className="mt-auto inline-flex min-h-10 items-center gap-1.5 pt-5 text-sm font-semibold text-sea underline underline-offset-4 hover:text-[#0c3354]"
              >
                {card.cta}
                <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </article>
          );
        })}
      </div>

      {/* Compose email form helper */}
      <section
        className="mt-10 rounded-2xl border border-line bg-white p-5 shadow-card sm:mt-12 sm:rounded-3xl sm:p-9"
        aria-labelledby="compose-h"
      >
        <div className="max-w-2xl">
          <h2 id="compose-h" className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
            {t.contact.formTitle}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">{t.contact.formSub}</p>
        </div>

        <form onSubmit={handleCompose} className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5">
          <div>
            <label htmlFor={nameId} className="block text-sm font-semibold text-ink">
              {t.contact.nameLabel}
            </label>
            <input
              id={nameId}
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t.contact.namePlaceholder}
              className="mt-1.5 h-11 w-full rounded-xl border border-line bg-ground px-3.5 text-sm text-ink placeholder:text-muted focus:border-sea focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor={topicId} className="block text-sm font-semibold text-ink">
              {t.contact.topicLabel}
            </label>
            <select
              id={topicId}
              value={topic}
              onChange={(e) => setTopic(e.target.value as TopicKey)}
              className="mt-1.5 h-11 w-full rounded-xl border border-line bg-ground px-3.5 text-sm text-ink focus:border-sea focus:bg-white focus:outline-none"
            >
              {(Object.keys(t.contact.topics) as TopicKey[]).map((k) => (
                <option key={k} value={k}>
                  {t.contact.topics[k]}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor={msgId} className="block text-sm font-semibold text-ink">
              {t.contact.messageLabel}
            </label>
            <textarea
              id={msgId}
              rows={5}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t.contact.messagePlaceholder}
              className="mt-1.5 w-full rounded-xl border border-line bg-ground p-3.5 text-sm leading-relaxed text-ink placeholder:text-muted focus:border-sea focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-sea px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0c3354] active:scale-[0.98] sm:w-auto"
            >
              <Send className="size-4" aria-hidden />
              {t.contact.submit}
            </button>
            <p className="text-xs text-muted">{t.contact.note}</p>
          </div>
        </form>
      </section>
    </div>
  );
}
