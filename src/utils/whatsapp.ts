export type EnquiryMode = 'whatsapp' | 'discovery';

export interface EnquiryPayload {
  mode: EnquiryMode;
  focus: string;
  name?: string;
  role?: string;
  note?: string;
}

export const GENERAL_ENQUIRY = 'General Enquiry';

/** Strips everything but digits, so "+91 98765-43210" becomes "919876543210". */
export function sanitizePhoneNumber(phoneNumber: string): string {
  return phoneNumber.replace(/\D/g, '');
}

export function buildWhatsAppUrl(phoneNumber: string, message: string): string {
  return `https://wa.me/${sanitizePhoneNumber(phoneNumber)}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(email: string, subject: string, body: string): string {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Trims and folds any line breaks or repeated spaces into single spaces. */
function clean(value: string | undefined): string {
  return (value ?? '').replace(/\s+/g, ' ').trim();
}

export function composeEnquiryMessage({ mode, focus, name, role, note }: EnquiryPayload): string {
  const cleanName = clean(name);
  const cleanRole = clean(role);
  const cleanNote = clean(note).replace(/[.!?]+$/, '');
  const topic =
    !focus || focus === GENERAL_ENQUIRY ? 'working with KriGenix on my personal brand' : focus;

  const lines = [
    cleanName ? `Hello KriGenix, this is ${cleanName}.` : 'Hello KriGenix,',
    cleanRole ? `I work as: ${cleanRole}.` : '',
    mode === 'discovery'
      ? `I'd like to request a discovery call about ${topic}.`
      : `I'd like to enquire about ${topic}.`,
    cleanNote ? `What I'm looking to build: ${cleanNote}.` : '',
    mode === 'discovery'
      ? 'Could you let me know which times suit you for a call?'
      : 'I came across your website and look forward to hearing from you.',
  ];

  return lines.filter(Boolean).join('\n');
}
