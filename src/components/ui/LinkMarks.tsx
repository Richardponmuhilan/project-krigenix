/** A decorative arrow after link text. Screen readers skip it; the link text says where it goes. */
export function Arrow({ glyph }: { glyph: '↗' | '→' | '↓' }) {
  return <span aria-hidden="true">{glyph}</span>;
}

/** Tells screen-reader users that a target="_blank" link opens a new tab. */
export function NewTab() {
  return <span className="sr-only"> (opens in new tab)</span>;
}

const glide =
  'absolute inset-0 flex items-center justify-center transition-transform duration-[320ms] ease-(--ease-out) ' +
  'motion-reduce:transition-none';

const glides = {
  // ↗ leaves top-right; its twin arrives from bottom-left.
  out: {
    glyph: '↗',
    leave:
      'group-hover:translate-x-full group-hover:-translate-y-full group-focus-visible:translate-x-full group-focus-visible:-translate-y-full',
    enter:
      '-translate-x-full translate-y-full group-hover:translate-x-0 group-hover:translate-y-0 group-focus-visible:translate-x-0 group-focus-visible:translate-y-0',
  },
  // ↑ leaves through the top; its twin rises from below.
  up: {
    glyph: '↑',
    leave: 'group-hover:-translate-y-full group-focus-visible:-translate-y-full',
    enter: 'translate-y-full group-hover:translate-y-0 group-focus-visible:translate-y-0',
  },
} as const;

/**
 * An arrow in a masked slot: on hover or keyboard focus of the parent `group`, it glides out in its own
 * direction while a twin glides in behind it. Under reduced motion the swap is instant, so it reads as still.
 */
export function GlideArrow({ direction = 'out', className = '' }: { direction?: keyof typeof glides; className?: string }) {
  const { glyph, leave, enter } = glides[direction];
  return (
    <span aria-hidden="true" className={`relative inline-block size-[1.1em] shrink-0 overflow-hidden ${className}`}>
      <span className={`${glide} ${leave}`}>{glyph}</span>
      <span className={`${glide} ${enter}`}>{glyph}</span>
    </span>
  );
}

/** A 16px monochrome WhatsApp outline: speech bubble and handset, drawn in the current colour. */
export function WhatsAppGlyph({ className = 'size-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
    >
      <path d="M3.6 20.4 4.9 16A8.6 8.6 0 1 1 8 19.1Z" />
      <path d="M9.2 8.1c.2-.4.5-.4.8-.4h.4c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.7l-.5.6c-.1.2-.1.4 0 .6.6 1 1.4 1.8 2.4 2.4.2.1.4.1.6 0l.6-.5c.2-.2.5-.2.7-.1l1.6.7c.3.1.4.3.4.5v.4c0 .3 0 .6-.4.8-.5.3-1.2.5-1.9.4-1.5-.3-2.9-1.1-4-2.2s-1.9-2.5-2.2-4c-.1-.7.1-1.4.4-1.9Z" />
    </svg>
  );
}
