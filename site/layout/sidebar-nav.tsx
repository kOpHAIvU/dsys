import { cn } from '@/index';

import { Link, useRouter } from '../lib/router';
import { NAV } from './nav';

export function SidebarNav({ onNavigate, className }: { onNavigate?: () => void; className?: string }) {
  const { path } = useRouter();

  return (
    <nav aria-label="Documentation" className={cn('flex flex-col gap-6 text-sm', className)}>
      {NAV.map((group) => (
        <div key={group.title} className="flex flex-col gap-1">
          <h2 className="px-2 pb-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            {group.title}
          </h2>
          {group.items.map((item) => {
            const active = path === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'rounded-md px-2 py-1.5 text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50',
                  active && 'bg-accent font-medium text-accent-foreground',
                )}
              >
                {item.title}
              </Link>
            );
          })}
        </div>
      ))}
    </nav>
  );
}
