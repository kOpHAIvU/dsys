import * as React from 'react';

import { cn } from '@/index';

import { useRouter } from '../lib/router';

type Heading = { id: string; title: string; level: number };

/** "On this page": reads the h2/h3 with ids that the page rendered, highlights the one in view. */
export function TableOfContents() {
  const { path } = useRouter();
  const [headings, setHeadings] = React.useState<Heading[]>([]);
  const [active, setActive] = React.useState<string | null>(null);

  React.useEffect(() => {
    const main = document.getElementById('main');
    if (!main) return;

    const collect = () =>
      setHeadings(
        Array.from(main.querySelectorAll<HTMLElement>('h2[id], h3[id]')).map((el) => ({
          id: el.id,
          title: el.dataset.toc ?? el.textContent ?? '',
          level: el.tagName === 'H2' ? 2 : 3,
        })),
      );
    collect();
    const mutations = new MutationObserver(collect);
    mutations.observe(main, { childList: true, subtree: true });
    return () => mutations.disconnect();
  }, [path]);

  React.useEffect(() => {
    if (!headings.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: '-64px 0px -70% 0px' },
    );
    headings.forEach((heading) => {
      const el = document.getElementById(heading.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [headings]);

  if (headings.length < 2) return null;

  return (
    <nav aria-label="On this page" className="flex flex-col gap-1 text-sm">
      <p className="pb-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">On this page</p>
      {headings.map((heading) => (
        <a
          key={heading.id}
          href={`#${heading.id}`}
          aria-current={active === heading.id ? 'location' : undefined}
          className={cn(
            'rounded-sm py-0.5 text-muted-foreground transition-colors hover:text-foreground',
            heading.level === 3 && 'pl-3 text-[13px]',
            active === heading.id && 'font-medium text-foreground',
          )}
        >
          {heading.title}
        </a>
      ))}
    </nav>
  );
}
