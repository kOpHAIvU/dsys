import {
  faCircleCheck,
  faCircleExclamation,
  faCircleInfo,
  faTriangleExclamation,
} from '@fortawesome/free-solid-svg-icons';
import * as React from 'react';
import { toast, Toaster as Sonner, type ToasterProps } from 'sonner';

import { Icon } from '@/components/ui/icon';
import { Spinner } from '@/components/ui/spinner';

/**
 * App-wide toast host (sonner) themed with the design tokens and Font Awesome icons.
 * Render once near the root, then call `toast('Saved')`, `toast.success(...)`, `toast.error(...)`.
 */
function Toaster({ theme = 'system', ...props }: ToasterProps) {
  return (
    <Sonner
      theme={theme}
      className="toaster group"
      icons={{
        success: <Icon icon={faCircleCheck} className="text-success" />,
        info: <Icon icon={faCircleInfo} className="text-info" />,
        warning: <Icon icon={faTriangleExclamation} className="text-warning" />,
        error: <Icon icon={faCircleExclamation} className="text-destructive" />,
        loading: <Spinner label="" />,
      }}
      style={
        {
          '--normal-bg': 'var(--popover)',
          '--normal-text': 'var(--popover-foreground)',
          '--normal-border': 'var(--border)',
          '--border-radius': 'var(--radius)',
        } as React.CSSProperties
      }
      {...props}
    />
  );
}

export { toast, Toaster };
export type { ToasterProps };
