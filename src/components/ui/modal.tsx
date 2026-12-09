import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import {
  faCircleCheck,
  faCircleExclamation,
  faCircleInfo,
  faTriangleExclamation,
} from '@fortawesome/free-solid-svg-icons';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import {
  Dialog,
  DialogContent,
  type DialogContentProps,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Icon } from '@/components/ui/icon';
import { cn } from '@/lib/utils';

const modalIconVariants = cva(
  'mb-1 inline-flex size-10 shrink-0 items-center justify-center rounded-lg ring-1 ring-inset sm:mb-0',
  {
    variants: {
      variant: {
        default: 'bg-muted text-foreground ring-border',
        info: 'bg-info/10 text-info ring-info/20',
        success: 'bg-success/10 text-success ring-success/20',
        warning: 'bg-warning/10 text-warning ring-warning/25',
        destructive: 'bg-destructive/10 text-destructive ring-destructive/20',
      },
    },
    defaultVariants: { variant: 'default' },
  },
);

/** Restyles `DialogContent`'s corner close button as a quiet 32px ghost button. */
const CLOSE_CLASS =
  '[&>[data-slot=dialog-close]]:top-3.5 [&>[data-slot=dialog-close]]:right-3.5 [&>[data-slot=dialog-close]]:inline-flex [&>[data-slot=dialog-close]]:size-8 [&>[data-slot=dialog-close]]:items-center [&>[data-slot=dialog-close]]:justify-center [&>[data-slot=dialog-close]]:rounded-md [&>[data-slot=dialog-close]]:text-muted-foreground [&>[data-slot=dialog-close]]:opacity-100 [&>[data-slot=dialog-close]]:transition-colors [&>[data-slot=dialog-close]]:hover:bg-accent [&>[data-slot=dialog-close]]:hover:text-accent-foreground';

const DEFAULT_ICONS: Record<string, IconDefinition | undefined> = {
  info: faCircleInfo,
  success: faCircleCheck,
  warning: faTriangleExclamation,
  destructive: faCircleExclamation,
};

type ModalProps = Omit<React.ComponentProps<typeof Dialog>, 'children'> &
  Pick<DialogContentProps, 'size' | 'showCloseButton' | 'closeLabel' | 'container'> &
  VariantProps<typeof modalIconVariants> & {
    /** Icon in a tinted tile left of the title and description (stacked on narrow screens); `null` hides it. Status variants get a default icon. */
    icon?: IconDefinition | null;
    /** Element that opens the modal (rendered with `asChild`, so pass a single element such as a `<Button>`). */
    trigger?: React.ReactNode;
    /** Heading of the modal; also its accessible name. */
    title: React.ReactNode;
    /** Supporting text under the title; also its accessible description. */
    description?: React.ReactNode;
    /** Actions row (usually buttons), right-aligned on wide screens. */
    footer?: React.ReactNode;
    /** Visually hide the title and description while keeping them for screen readers. */
    hideHeader?: boolean;
    /** Class for the dialog content box. */
    className?: string;
    /** Class for the scrollable body. */
    bodyClassName?: string;
    /** Extra props for the underlying `DialogContent` (e.g. `onInteractOutside`). */
    contentProps?: Omit<DialogContentProps, 'size' | 'showCloseButton' | 'closeLabel' | 'container' | 'children'>;
    children?: React.ReactNode;
  };

/**
 * One-line modal: a `Dialog` with title, description, scrollable body and footer wired up.
 * Reach for the composable `Dialog` parts when you need a custom layout.
 */
function Modal({
  trigger,
  title,
  description,
  footer,
  hideHeader = false,
  variant,
  icon,
  size,
  showCloseButton,
  closeLabel,
  container,
  className,
  bodyClassName,
  contentProps,
  children,
  ...rootProps
}: ModalProps) {
  const resolvedIcon = icon === null ? undefined : (icon ?? DEFAULT_ICONS[variant ?? 'default']);
  const hasBody = children != null && children !== false;

  return (
    <Dialog {...rootProps}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent
        data-slot="modal"
        data-variant={variant ?? 'default'}
        size={size}
        showCloseButton={showCloseButton}
        closeLabel={closeLabel}
        container={container}
        className={cn(
          'flex max-h-[85vh] flex-col gap-0 overflow-hidden rounded-xl border-0 bg-popover p-0 text-popover-foreground ring-1 ring-foreground/10',
          showCloseButton !== false && CLOSE_CLASS,
          className,
        )}
        {...(description ? {} : { 'aria-describedby': undefined })}
        {...contentProps}
      >
        <DialogHeader
          data-slot="modal-header"
          className={cn(
            'gap-1.5 px-6 pt-6 text-left',
            hasBody ? 'pb-4' : 'pb-6',
            showCloseButton !== false && 'pr-14',
            resolvedIcon &&
              'grid justify-items-center text-center sm:grid-cols-[auto_1fr] sm:items-center sm:justify-items-start sm:gap-x-4 sm:text-left',
            resolvedIcon && showCloseButton !== false && 'px-6 sm:pr-14',
            hideHeader && 'sr-only',
          )}
        >
          {resolvedIcon && (
            <div data-slot="modal-icon" className={cn(modalIconVariants({ variant }), description && 'sm:row-span-2')}>
              <Icon icon={resolvedIcon} size="lg" />
            </div>
          )}
          <DialogTitle
            className={cn(
              'text-lg leading-snug font-semibold tracking-tight',
              resolvedIcon && 'sm:col-start-2',
              resolvedIcon && description && 'sm:self-end',
            )}
          >
            {title}
          </DialogTitle>
          {description && (
            <DialogDescription
              className={cn('leading-relaxed text-pretty', resolvedIcon && 'sm:col-start-2 sm:self-start')}
            >
              {description}
            </DialogDescription>
          )}
        </DialogHeader>
        {hasBody && (
          <div
            data-slot="modal-body"
            className={cn(
              'min-h-0 flex-1 overflow-y-auto px-6 text-sm',
              hideHeader && 'pt-6',
              footer ? 'pb-5' : 'pb-6',
              bodyClassName,
            )}
          >
            {children}
          </div>
        )}
        {footer && (
          <DialogFooter data-slot="modal-footer" className="border-t bg-muted/40 px-6 py-4">
            {footer}
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}

export { Modal };
export type { ModalProps };
