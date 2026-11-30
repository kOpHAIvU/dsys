import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import {
  faCircleCheck,
  faCircleExclamation,
  faCircleInfo,
  faTriangleExclamation,
} from '@fortawesome/free-solid-svg-icons';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import { Icon } from '@/components/ui/icon';
import { cn } from '@/lib/utils';

const alertVariants = cva(
  'relative grid w-full grid-cols-[0_1fr] items-start gap-y-0.5 rounded-lg border px-4 py-3 text-sm has-[>[data-slot=icon]]:grid-cols-[calc(var(--spacing)*4)_1fr] has-[>[data-slot=icon]]:gap-x-3 [&>[data-slot=icon]]:translate-y-0.5',
  {
    variants: {
      variant: {
        default: 'bg-card text-card-foreground',
        info: 'border-info/40 bg-info/10 text-foreground [&>[data-slot=icon]]:text-info',
        success: 'border-success/40 bg-success/10 text-foreground [&>[data-slot=icon]]:text-success',
        warning: 'border-warning/50 bg-warning/10 text-foreground [&>[data-slot=icon]]:text-warning',
        destructive:
          'border-destructive/40 bg-destructive/10 text-destructive [&>[data-slot=icon]]:text-destructive *:data-[slot=alert-description]:text-destructive/90',
      },
    },
    defaultVariants: { variant: 'default' },
  },
);

const DEFAULT_ICONS: Record<string, IconDefinition | undefined> = {
  info: faCircleInfo,
  success: faCircleCheck,
  warning: faTriangleExclamation,
  destructive: faCircleExclamation,
};

type AlertProps = React.ComponentProps<'div'> &
  VariantProps<typeof alertVariants> & {
    /** Custom icon; `null` hides it. Status variants get a default icon. */
    icon?: IconDefinition | null;
  };

function Alert({ className, variant, icon, children, ...props }: AlertProps) {
  const resolvedIcon = icon === null ? undefined : (icon ?? DEFAULT_ICONS[variant ?? 'default']);

  return (
    <div data-slot="alert" role="alert" className={cn(alertVariants({ variant }), className)} {...props}>
      {resolvedIcon && <Icon icon={resolvedIcon} />}
      {children}
    </div>
  );
}

function AlertTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="alert-title"
      className={cn('col-start-2 line-clamp-1 min-h-4 font-medium tracking-tight', className)}
      {...props}
    />
  );
}

function AlertDescription({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        'col-start-2 grid justify-items-start gap-1 text-sm text-muted-foreground [&_p]:leading-relaxed',
        className,
      )}
      {...props}
    />
  );
}

export { Alert, AlertDescription, AlertTitle, alertVariants };
