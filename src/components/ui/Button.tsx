import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { NewTab } from './LinkMarks';

type Variant = 'solid' | 'outline';
type Size = 'md' | 'lg';

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & {
    href?: undefined;
    external?: undefined;
  };

type ButtonAsLink = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps> & {
    href: string;
    /** Opens in a new tab with rel="noopener noreferrer". */
    external?: boolean;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const base =
  'group relative inline-flex overflow-hidden rounded-none text-sm font-medium select-none ' +
  'transition-transform duration-150 ease-(--ease-out) active:scale-[0.995] ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

const variants: Record<Variant, string> = {
  solid: 'bg-ink text-surface',
  outline: 'border border-ink text-ink',
};

const sizes: Record<Size, string> = {
  md: 'min-h-11 px-4 py-2.5',
  lg: 'min-h-12 px-6 py-3.5',
};

/** Shared timing for the sweep layers: 320ms, transform only, instant under reduced motion. */
const sweep = 'transition-transform duration-[320ms] ease-(--ease-out) motion-reduce:transition-none';
const label = 'relative inline-flex items-center justify-center gap-2';

/**
 * Sharp rectangles only. On hover or keyboard focus:
 * - solid: a cobalt curtain sweeps in from the left behind paper-coloured text;
 * - outline: a solid ink panel carrying a paper copy of the label wipes across, so the text is
 *   never paper-on-paper part-way through.
 */
function Face({ variant, children }: { variant: Variant; children: ReactNode }) {
  if (variant === 'solid') {
    return (
      <>
        <span
          aria-hidden="true"
          className={`absolute inset-0 origin-left scale-x-0 bg-accent ${sweep} group-hover:scale-x-100 group-focus-visible:scale-x-100`}
        />
        <span className={`${label} w-full`}>{children}</span>
      </>
    );
  }
  return (
    <>
      <span className={`${label} w-full`}>{children}</span>
      {/* The window slides right while its contents slide back, so the ink face stays registered on the button. */}
      <span
        aria-hidden="true"
        className={`absolute inset-0 -translate-x-full overflow-hidden ${sweep} group-hover:translate-x-0 group-focus-visible:translate-x-0`}
      >
        <span
          className={`absolute inset-0 flex translate-x-full items-center justify-center gap-2 bg-ink text-surface ${sweep} group-hover:translate-x-0 group-focus-visible:translate-x-0`}
        >
          {children}
        </span>
      </span>
    </>
  );
}

export function Button(props: ButtonProps) {
  const { variant = 'solid', size = 'lg', className = '', children } = props;
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (props.href !== undefined) {
    const { variant: _v, size: _s, className: _c, children: _ch, external, ...rest } = props;
    const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
    return (
      <a {...rest} {...externalProps} className={classes}>
        <Face variant={variant}>{children}</Face>
        {external && <NewTab />}
      </a>
    );
  }

  const { variant: _v, size: _s, className: _c, children: _ch, href: _h, external: _e, type = 'button', ...rest } =
    props;
  return (
    <button {...rest} type={type} className={classes}>
      <Face variant={variant}>{children}</Face>
    </button>
  );
}
