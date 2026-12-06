import { motion } from 'framer-motion';
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type Ref } from 'react';
import { siteConfig } from '../../config/site';
import { contact, enquiryFocusOptions } from '../../data/content';
import { inView, rise, stagger } from '../../utils/motion';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  composeEnquiryMessage,
  type EnquiryMode,
} from '../../utils/whatsapp';
import { Button } from '../ui/Button';
import { Folio } from '../ui/Folio';
import { Runs } from '../ui/Runs';
import { GlideArrow, NewTab, WhatsAppGlyph } from '../ui/LinkMarks';

interface ContactSectionProps {
  mode: EnquiryMode;
  onModeChange: (mode: EnquiryMode) => void;
  focus: string;
  onFocusChange: (focus: string) => void;
  builderRef: Ref<HTMLHeadingElement>;
  builderAnchorRef: Ref<HTMLDivElement>;
}

const modes: { value: EnquiryMode; label: string }[] = [
  { value: 'whatsapp', label: 'WhatsApp enquiry' },
  { value: 'discovery', label: 'Discovery call request' },
];

type CopyState = 'idle' | 'copied' | 'failed';

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to the legacy path.
  }
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.opacity = '0';
  document.body.appendChild(area);
  area.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  document.body.removeChild(area);
  return ok;
}

const fieldClass =
  'mt-1 block w-full rounded-none border-0 border-b border-ink/55 bg-transparent px-0 py-3 text-base text-ink ' +
  'placeholder:text-muted placeholder:italic transition-[border-color,box-shadow] duration-200 ' +
  // A 2px cobalt rule on focus: the 1px border plus a 1px inset shadow, so nothing below moves.
  'focus:border-accent focus:shadow-[inset_0_-1px_0_0_var(--accent)] focus:outline-none';

const labelClass = 'text-[13px] font-medium text-ink';

/**
 * The builder's primary action: a full-width ink bar split into label, caption and an arrow cell.
 * On hover or keyboard focus a cobalt curtain sweeps in behind the paper type (6.3:1 on cobalt).
 */
function WhatsAppBar({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex min-h-14 w-full items-stretch overflow-hidden rounded-none bg-ink text-surface transition-transform duration-150 ease-(--ease-out) active:scale-[0.995] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-[320ms] ease-(--ease-out) group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
      />
      <span className="relative flex flex-1 items-center gap-3 px-5 py-3 text-sm font-medium sm:px-6">
        <WhatsAppGlyph />
        {label}
      </span>
      <span
        aria-hidden="true"
        className="relative hidden items-center pr-6 text-[11px] font-medium tracking-[0.14em] text-surface/90 uppercase sm:inline-flex"
      >
        Pre-filled draft
      </span>
      <span className="relative flex w-14 shrink-0 items-center justify-center border-l border-surface/20 text-base">
        <GlideArrow />
      </span>
      <NewTab />
    </a>
  );
}

export function ContactSection({
  mode,
  onModeChange,
  focus,
  onFocusChange,
  builderRef,
  builderAnchorRef,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [note, setNote] = useState('');
  const [copyState, setCopyState] = useState<CopyState>('idle');
  const previewRef = useRef<HTMLParagraphElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const message = useMemo(
    () => composeEnquiryMessage({ mode, focus, name, role, note }),
    [mode, focus, name, role, note],
  );
  const whatsappUrl = buildWhatsAppUrl(siteConfig.whatsapp.phoneNumber, message);
  const directUrl = buildWhatsAppUrl(siteConfig.whatsapp.phoneNumber, siteConfig.whatsapp.defaultMessage);
  const mailSubject = mode === 'discovery' ? 'Discovery call request' : `Enquiry: ${focus}`;
  const mailtoUrl = buildMailtoUrl(siteConfig.email, mailSubject, message);

  useEffect(() => {
    if (copyState === 'idle') return;
    const timer = window.setTimeout(() => setCopyState('idle'), 2500);
    return () => window.clearTimeout(timer);
  }, [copyState]);

  const copy = async () => {
    const ok = await copyText(message);
    if (!ok && previewRef.current) {
      // Leave the message selected so the visitor can copy it by hand.
      const range = document.createRange();
      range.selectNodeContents(previewRef.current);
      window.getSelection()?.removeAllRanges();
      window.getSelection()?.addRange(range);
    }
    setCopyState(ok ? 'copied' : 'failed');
  };

  // Arrow keys move between the two tabs, as in any tab list.
  const onTabKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const next = (index + (event.key === 'ArrowRight' ? 1 : modes.length - 1)) % modes.length;
    onModeChange(modes[next].value);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-24 sm:py-32 lg:py-40">
      <div className="container-page grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <motion.div className="lg:col-span-5" {...inView} variants={stagger()}>
          <Folio chapter={contact.chapter} label={contact.folio} variants={rise} />
          <motion.h2
            id="contact-title"
            className="mt-6 text-[clamp(2.6rem,5vw,4.5rem)] leading-[0.98] tracking-[-0.025em]"
            variants={rise}
          >
            <Runs runs={contact.title} />
          </motion.h2>
          <motion.p className="prose-body mt-6 max-w-[42ch]" variants={rise}>
            {contact.lead}
          </motion.p>
          <motion.div variants={rise}>
            {/* Outlined, so the builder's bar carries the primary weight; it still fills with ink on hover. */}
            <Button href={directUrl} external variant="outline" className="mt-8">
              Enquire on WhatsApp <GlideArrow />
            </Button>
          </motion.div>

          <motion.dl className="mt-10 divide-y divide-rule border-y border-rule text-sm" variants={rise}>
            <div className="grid grid-cols-[6.5rem_1fr] items-baseline gap-4 py-3.5">
              <dt className="text-muted">WhatsApp</dt>
              <dd>
                <a href={directUrl} target="_blank" rel="noopener noreferrer" className="ink-link text-ink">
                  {siteConfig.whatsapp.displayNumber}
                  <NewTab />
                </a>
              </dd>
            </div>
            <div className="grid grid-cols-[6.5rem_1fr] items-baseline gap-4 py-3.5">
              <dt className="text-muted">Instagram</dt>
              <dd>
                <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" className="ink-link text-ink">
                  {siteConfig.instagramHandle}
                  <NewTab />
                </a>
              </dd>
            </div>
            <div className="grid grid-cols-[6.5rem_1fr] items-baseline gap-4 py-3.5">
              <dt className="text-muted">Email</dt>
              <dd>
                <a href={`mailto:${siteConfig.email}`} className="ink-link break-all text-ink">
                  {siteConfig.email}
                </a>
              </dd>
            </div>
          </motion.dl>
        </motion.div>

        <motion.div
          ref={builderAnchorRef}
          className="scroll-mt-24 lg:col-span-7 lg:border-l lg:border-rule lg:pl-14"
          {...inView}
          variants={rise}
        >
          <h3
            ref={builderRef}
            tabIndex={-1}
            id="enquiry-builder-title"
            className="text-[clamp(1.75rem,2.6vw,2.25rem)] leading-[1.1] tracking-[-0.015em] focus:outline-none"
          >
            Write your message
          </h3>
          <p className="prose-body mt-2">Choose what you'd like to discuss. The message is written below as you go.</p>

          <div role="tablist" aria-label="Type of enquiry" className="mt-8 flex gap-8 border-b border-rule">
            {modes.map((option, i) => {
              const selected = mode === option.value;
              return (
                <button
                  key={option.value}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`enquiry-tab-${option.value}`}
                  aria-selected={selected}
                  aria-controls="enquiry-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => onModeChange(option.value)}
                  onKeyDown={(event) => onTabKey(event, i)}
                  className={`relative min-h-11 pb-1 text-sm font-medium transition-colors duration-200 ${
                    selected ? 'text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  {option.label}
                  {selected && (
                    <motion.span
                      layoutId="enquiryTabRule"
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-px h-[2px] bg-ink"
                      transition={{ type: 'spring', stiffness: 420, damping: 38 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <form
            id="enquiry-panel"
            role="tabpanel"
            aria-labelledby={`enquiry-tab-${mode}`}
            className="mt-8 flex flex-col gap-8"
            onSubmit={(event) => event.preventDefault()}
          >
            <fieldset>
              <legend className={labelClass}>Focus area</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {enquiryFocusOptions.map((option) => (
                  <label key={option} className="cursor-pointer">
                    <input
                      type="radio"
                      name="enquiry-focus"
                      value={option}
                      checked={focus === option}
                      onChange={() => onFocusChange(option)}
                      className="peer sr-only"
                    />
                    <span className="inline-flex min-h-11 items-center rounded-none border border-ink/55 px-3.5 py-2 text-xs text-ink transition-colors duration-200 peer-checked:border-ink peer-checked:bg-ink peer-checked:text-surface peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent hover:border-ink sm:text-[13px]">
                      {option}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="enquiry-name" className={labelClass}>
                  Your name <span className="font-normal text-muted">(optional)</span>
                </label>
                <input
                  id="enquiry-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Alex Morgan"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className={fieldClass}
                />
              </div>
              <div>
                <label htmlFor="enquiry-role" className={labelClass}>
                  Your field or role <span className="font-normal text-muted">(optional)</span>
                </label>
                <input
                  id="enquiry-role"
                  type="text"
                  autoComplete="organization-title"
                  placeholder="Consultant, founder, specialist"
                  value={role}
                  onChange={(event) => setRole(event.target.value)}
                  className={fieldClass}
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="enquiry-note" className={labelClass}>
                  What are you looking to build? <span className="font-normal text-muted">(optional)</span>
                </label>
                <textarea
                  id="enquiry-note"
                  rows={2}
                  placeholder="A clearer presence that reflects the work I already do"
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  className={`${fieldClass} resize-y`}
                  data-lenis-prevent
                />
              </div>
            </div>

            <div className="border-l-2 border-ink bg-slip p-4 sm:p-5">
              <p id="enquiry-preview-label" className="folio">
                Message preview
              </p>
              <p
                ref={previewRef}
                aria-labelledby="enquiry-preview-label"
                className="mt-3 text-[13px] leading-relaxed whitespace-pre-wrap text-body"
              >
                {message}
              </p>
            </div>

            {/* The primary action spans the slip above it; the quieter alternatives sit on their own row. */}
            <div className="-mt-4 flex flex-col gap-2">
              <WhatsAppBar
                href={whatsappUrl}
                label={mode === 'discovery' ? 'Request discovery call on WhatsApp' : 'Continue on WhatsApp'}
              />
              <div className="flex flex-wrap items-center gap-x-8">
                <button type="button" onClick={copy} className="ink-link inline-flex min-h-11 items-center text-sm text-ink">
                  {copyState === 'copied' ? 'Copied' : 'Copy message'}
                </button>
                <a href={mailtoUrl} className="ink-link inline-flex min-h-11 items-center text-sm text-ink">
                  Send by email instead
                </a>
              </div>
            </div>

            <p aria-live="polite" className="-mt-4 min-h-5 text-[13px] text-muted">
              {copyState === 'copied' && 'Copied. The message is on your clipboard.'}
              {copyState === 'failed' && 'Copying was blocked. The message is selected above: press Ctrl+C or ⌘C.'}
            </p>
          </form>

          {siteConfig.whatsapp.isPlaceholder && (
            <p className="text-[13px] text-muted italic">
              Concept note: WhatsApp currently routes to a placeholder number in src/config/site.ts.
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
