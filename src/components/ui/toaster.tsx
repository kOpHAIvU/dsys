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
import { cn } from '@/lib/utils';

/** Sonner's own default lifetime, used when neither the toast nor the Toaster sets `duration`. */
const DEFAULT_DURATION = 4000;

/**
 * Enter: sonner commits new toasts inside `flushSync`, so React marks them mounted before the browser paints the
 * hidden start state and its slide-in transition never runs. `@starting-style` gives the transition a start.
 * Exit: sonner fades out over 400ms but unmounts after 200ms, so toasts vanished half-visible. Finish the fade in time.
 * Hover: a deeper shadow and stronger border show the toast is paused (sonner already transitions `box-shadow`).
 * `!` because sonner's injected CSS is unlayered and beats Tailwind's layered utilities.
 */
const MOTION_CLASS = cn(
  'starting:opacity-0! data-[y-position=bottom]:starting:[transform:translateY(100%)]! data-[y-position=top]:starting:[transform:translateY(-100%)]!',
  'data-[removed=true]:[transition:transform_200ms_ease-in,opacity_180ms_ease-in,height_200ms]!',
  'hover:shadow-overlay! hover:border-foreground/20!',
);

const UPDATERS = { success: toast.success, info: toast.info, warning: toast.warning, error: toast.error } as const;

/**
 * App-wide toast host (sonner) themed with the design tokens and Font Awesome icons.
 * Render once near the root, then call `toast('Saved')`, `toast.success(...)`, `toast.error(...)`.
 * Toasts slide in, pause while hovered and get their full `duration` again when the pointer leaves.
 */
function Toaster({ theme = 'system', toastOptions, duration, id, ...props }: ToasterProps) {
  // Per toast: its real duration and whether it is currently nudged by 1ms (see `restartTimers`).
  const timers = React.useRef(new Map<string | number, { base: number; nudged: boolean }>());

  // Sonner pauses on hover but resumes with the time that was left. A toast restarts its full timer
  // when its `duration` changes, so re-issue each visible toast with its duration nudged by 1ms.
  const restartTimers = React.useCallback(() => {
    const live = new Set<string | number>();
    for (const t of toast.getToasts()) {
      if ('dismiss' in t) continue;
      if ((t.toasterId ?? undefined) !== id) continue;
      live.add(t.id);
      if (t.type === 'loading' || t.promise || t.duration === Infinity) continue;

      const entry = timers.current.get(t.id) ?? {
        base: t.duration || toastOptions?.duration || duration || DEFAULT_DURATION,
        nudged: false,
      };
      entry.nudged = !entry.nudged;
      timers.current.set(t.id, entry);

      const update = (t.type && t.type in UPDATERS ? UPDATERS[t.type as keyof typeof UPDATERS] : toast) as typeof toast;
      update(t.title as React.ReactNode, {
        id: t.id,
        dismissible: t.dismissible,
        duration: entry.base + (entry.nudged ? 1 : 0),
      });
    }
    for (const key of timers.current.keys()) if (!live.has(key)) timers.current.delete(key);
  }, [duration, id, toastOptions?.duration]);

  return (
    <div data-slot="toaster" className="contents" onMouseLeave={restartTimers}>
      <Sonner
        theme={theme}
        id={id}
        duration={duration}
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
        toastOptions={{
          ...toastOptions,
          classNames: {
            ...toastOptions?.classNames,
            toast: cn(MOTION_CLASS, toastOptions?.classNames?.toast),
            // Sonner hard-codes the description gray per its own theme (#3f3f3f / #e8e8e8), which can clash with the
            // app's theme. Use the popover text token so it always contrasts with the toast background.
            description: cn('text-popover-foreground/80!', toastOptions?.classNames?.description),
          },
        }}
        {...props}
      />
    </div>
  );
}

export { toast, Toaster };
export type { ToasterProps };
