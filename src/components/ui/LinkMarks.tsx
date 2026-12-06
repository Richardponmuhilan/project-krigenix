/** A decorative arrow after link text. Screen readers skip it; the link text says where it goes. */
export function Arrow({ glyph }: { glyph: '↗' | '→' | '↓' }) {
  return <span aria-hidden="true">{glyph}</span>;
}

/** Tells screen-reader users that a target="_blank" link opens a new tab. */
export function NewTab() {
  return <span className="sr-only"> (opens in new tab)</span>;
}
