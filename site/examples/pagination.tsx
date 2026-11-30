import { useState } from 'react';

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/index';

/** Links
 * Real links for server-rendered pages. */
export function Links() {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="?page=1" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="?page=1">1</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="?page=2" isActive>
            2
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="?page=3">3</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="?page=3" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

/** Client-side state
 * Prevent the default navigation and update state instead. */
export function Stateful() {
  const pages = 5;
  const [page, setPage] = useState(1);
  const go = (next: number) => (event: React.MouseEvent) => {
    event.preventDefault();
    setPage(Math.min(pages, Math.max(1, next)));
  };
  return (
    <div className="space-y-2 text-center">
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              href="#prev"
              onClick={go(page - 1)}
              aria-disabled={page === 1}
              className={page === 1 ? 'pointer-events-none opacity-50' : undefined}
            />
          </PaginationItem>
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <PaginationItem key={n}>
              <PaginationLink href={`#page-${n}`} isActive={n === page} onClick={go(n)}>
                {n}
              </PaginationLink>
            </PaginationItem>
          ))}
          <PaginationItem>
            <PaginationNext
              href="#next"
              onClick={go(page + 1)}
              aria-disabled={page === pages}
              className={page === pages ? 'pointer-events-none opacity-50' : undefined}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
      <p className="text-sm text-muted-foreground">
        Page {page} of {pages}
      </p>
    </div>
  );
}

/** Translated
 * `aria-label`, `label` and `ariaLabel` props carry every string. */
export function Translated() {
  return (
    <Pagination aria-label="Phân trang">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="?trang=1" label="Trước" ariaLabel="Trang trước" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="?trang=2" isActive>
            2
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis label="Thêm trang" />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="?trang=3" label="Sau" ariaLabel="Trang sau" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
