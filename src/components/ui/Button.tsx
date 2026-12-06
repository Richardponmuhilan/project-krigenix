import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { NewTab } from './LinkMarks';

type Variant = 'solid' | 'accent' | 'outline';

interface CommonProps {
  variant?: Variant;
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

/** Sharp rectangles only. Solid is ink that turns cobalt (accent the reverse); outline is a hairline that fills with ink. */
const base =
  'group inline-flex items-center justify-center gap-2 rounded-none text-sm font-medium select-none ' +
  'transition-[background-color,border-color,color] duration-200 ease-(--ease-out) ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

const variants: Record<Variant, string> = {
  solid: 'min-h-12 bg-ink px-6 py-3.5 text-surface hover:bg-accent',
  accent: 'min-h-12 bg-accent px-6 py-3.5 text-surface hover:bg-ink',
  outline: 'min-h-11 border border-rule-strong px-4 py-2.5 text-ink hover:border-ink hover:bg-ink hover:text-surface',
};

export function Button(props: ButtonProps) {
  const { variant = 'solid', className = '', children } = props;
  const classes = `${base} ${variants[variant]} ${className}`;

  if (props.href !== undefined) {
    const { variant: _v, className: _c, children: _ch, external, ...rest } = props;
    const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
    return (
      <a {...rest} {...externalProps} className={classes}>
        {children}
        {external && <NewTab />}
      </a>
    );
  }

  const { variant: _v, className: _c, children: _ch, href: _h, external: _e, type = 'button', ...rest } = props;
  return (
    <button {...rest} type={type} className={classes}>
      {children}
    </button>
  );
}
