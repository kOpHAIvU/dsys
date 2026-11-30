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
import { cn } from '@/lib/utils';

type ModalProps = Omit<React.ComponentProps<typeof Dialog>, 'children'> &
  Pick<DialogContentProps, 'size' | 'showCloseButton' | 'closeLabel' | 'container'> & {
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
  return (
    <Dialog {...rootProps}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent
        data-slot="modal"
        size={size}
        showCloseButton={showCloseButton}
        closeLabel={closeLabel}
        container={container}
        className={cn('max-h-[85vh] grid-rows-[auto_minmax(0,1fr)_auto]', className)}
        {...(description ? {} : { 'aria-describedby': undefined })}
        {...contentProps}
      >
        <DialogHeader data-slot="modal-header" className={cn(hideHeader && 'sr-only')}>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        <div data-slot="modal-body" className={cn('-mx-6 min-h-0 overflow-y-auto px-6 text-sm', bodyClassName)}>
          {children}
        </div>
        {footer && <DialogFooter data-slot="modal-footer">{footer}</DialogFooter>}
      </DialogContent>
    </Dialog>
  );
}

export { Modal };
export type { ModalProps };
