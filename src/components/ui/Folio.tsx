import { motion, type Variants } from 'framer-motion';

interface FolioProps {
  /** e.g. "Ch. II", set in italic serif. */
  chapter: string;
  /** e.g. "Proposed Practice Areas", set in small tracked capitals. */
  label: string;
  variants?: Variants;
  className?: string;
}

/** The chapter folio that opens each section, like the running head of a printed monograph. */
export function Folio({ chapter, label, variants, className = '' }: FolioProps) {
  return (
    <motion.p className={`flex items-baseline gap-3 ${className}`} variants={variants}>
      <span aria-hidden="true" className="font-serif text-[1.125rem] leading-none text-ink italic">
        {chapter}
      </span>
      <span className="folio">{label}</span>
    </motion.p>
  );
}
