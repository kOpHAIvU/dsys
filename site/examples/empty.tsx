import { faCloudArrowUp, faFolderOpen, faMagnifyingGlass, faPlus } from '@fortawesome/free-solid-svg-icons';

import {
  Avatar,
  AvatarFallback,
  Button,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  Icon,
} from '@/index';

/** With actions
 * Icon, title, description and the next step. */
export function WithActions() {
  return (
    <Empty className="border">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Icon icon={faFolderOpen} />
        </EmptyMedia>
        <EmptyTitle>No documents yet</EmptyTitle>
        <EmptyDescription>Upload a PDF or start from a template.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <div className="flex gap-2">
          <Button>
            <Icon icon={faCloudArrowUp} /> Upload
          </Button>
          <Button variant="outline">Browse templates</Button>
        </div>
      </EmptyContent>
    </Empty>
  );
}

/** No search results
 * Explain why it is empty and how to fix it. */
export function NoResults() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Icon icon={faMagnifyingGlass} />
        </EmptyMedia>
        <EmptyTitle>No results for “invoce”</EmptyTitle>
        <EmptyDescription>
          Check the spelling or <a href="#clear">clear the filters</a>.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
}

/** Custom media
 * Any content in `EmptyMedia`, e.g. an avatar. */
export function Team() {
  return (
    <Empty className="border border-dashed">
      <EmptyHeader>
        <EmptyMedia>
          <Avatar className="size-12">
            <AvatarFallback />
          </Avatar>
        </EmptyMedia>
        <EmptyTitle>Invite your team</EmptyTitle>
        <EmptyDescription>Collaborate on documents and share templates.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm">
          <Icon icon={faPlus} /> Invite members
        </Button>
      </EmptyContent>
    </Empty>
  );
}
