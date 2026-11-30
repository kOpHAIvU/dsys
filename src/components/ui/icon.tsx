import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon, type FontAwesomeIconProps } from '@fortawesome/react-fontawesome';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const iconVariants = cva('shrink-0', {
  variants: {
    size: {
      xs: 'size-3',
      sm: 'size-3.5',
      md: 'size-4',
      lg: 'size-5',
      xl: 'size-6',
    },
  },
  defaultVariants: { size: 'md' },
});

type IconProps = Omit<FontAwesomeIconProps, 'size' | 'icon'> &
  VariantProps<typeof iconVariants> & {
    icon: IconDefinition;
    /** Accessible name. Without it the icon is decorative (`aria-hidden`). */
    label?: string;
  };

/**
 * Font Awesome icon sized with the design-system scale.
 * Import icons from `@fortawesome/free-solid-svg-icons` (tree-shaken per icon).
 */
function Icon({ icon, size, label, className, ...props }: IconProps) {
  return (
    <FontAwesomeIcon
      data-slot="icon"
      icon={icon}
      className={cn(iconVariants({ size }), className)}
      aria-hidden={label ? undefined : true}
      aria-label={label || undefined}
      role={label ? 'img' : undefined}
      {...props}
    />
  );
}

export { Icon, iconVariants };
export type { IconProps };
