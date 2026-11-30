import { faCompass } from '@fortawesome/free-solid-svg-icons';

import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, Icon } from '@/index';

import { Link } from '../lib/router';

export function NotFound() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Icon icon={faCompass} />
        </EmptyMedia>
        <EmptyTitle>Page not found</EmptyTitle>
        <EmptyDescription>This page does not exist. Try the search (Ctrl K) or go back home.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button asChild>
          <Link href="/">Back to the docs</Link>
        </Button>
      </EmptyContent>
    </Empty>
  );
}
