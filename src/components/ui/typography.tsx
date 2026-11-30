import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';
import * as React from 'react';

import { cn } from '@/lib/utils';

const headingVariants = cva('font-semibold tracking-tight text-foreground', {
  variants: {
    size: {
      xs: 'text-sm',
      sm: 'text-base',
      md: 'text-lg',
      lg: 'text-xl',
      xl: 'text-2xl',
      '2xl': 'text-3xl font-bold',
    },
  },
  defaultVariants: { size: 'lg' },
});

const HEADING_DEFAULT_SIZE = { 1: '2xl', 2: 'xl', 3: 'lg', 4: 'md', 5: 'sm', 6: 'xs' } as const;

type HeadingProps = React.ComponentProps<'h2'> &
  VariantProps<typeof headingVariants> & {
    /** Document outline level: renders `<h1>`–`<h6>`. Also picks the default `size`. */
    level?: 1 | 2 | 3 | 4 | 5 | 6;
    asChild?: boolean;
  };

/** Section heading. `level` sets the semantic element, `size` the visual scale (independent of each other). */
function Heading({ className, level = 2, size, asChild = false, ...props }: HeadingProps) {
  const Comp = asChild ? Slot.Root : (`h${level}` as const);
  return (
    <Comp
      data-slot="heading"
      className={cn(headingVariants({ size: size ?? HEADING_DEFAULT_SIZE[level] }), className)}
      {...props}
    />
  );
}

const textVariants = cva('', {
  variants: {
    variant: {
      default: 'text-foreground',
      muted: 'text-muted-foreground',
      primary: 'text-primary',
      destructive: 'text-destructive',
      success: 'text-success',
      warning: 'text-warning',
      info: 'text-info',
    },
    size: {
      xs: 'text-xs',
      sm: 'text-sm',
      base: 'text-base',
      lg: 'text-lg',
    },
    weight: {
      normal: 'font-normal',
      medium: 'font-medium',
      semibold: 'font-semibold',
    },
  },
  defaultVariants: { variant: 'default', size: 'sm', weight: 'normal' },
});

type TextProps = React.ComponentProps<'p'> &
  VariantProps<typeof textVariants> & {
    /** Render the child element (e.g. `<span>`, `<label>`, a router `<Link>`) with text styles. */
    asChild?: boolean;
  };

/** Body text. Renders `<p>`; use `asChild` for inline or other elements. */
function Text({ className, variant, size, weight, asChild = false, ...props }: TextProps) {
  const Comp = asChild ? Slot.Root : 'p';
  return <Comp data-slot="text" className={cn(textVariants({ variant, size, weight }), className)} {...props} />;
}

export { Heading, headingVariants, Text, textVariants };
export type { HeadingProps, TextProps };
