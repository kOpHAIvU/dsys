import { faArrowRight, faEllipsis, faPlus, faTrashCan } from '@fortawesome/free-solid-svg-icons';

import { Button, Icon } from '@/index';

/** Variants
 * One primary action per view; secondary and outline for the rest. */
export function Variants() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button>Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="destructive-outline">Destructive outline</Button>
      <Button variant="link">Link</Button>
    </div>
  );
}

/** Sizes
 * Text sizes and square icon sizes. Icon-only buttons need an `aria-label`. */
export function Sizes() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button size="xs">Extra small</Button>
      <Button size="sm">Small</Button>
      <Button>Default</Button>
      <Button size="lg">Large</Button>
      <Button size="icon-xs" variant="outline" aria-label="More">
        <Icon icon={faEllipsis} />
      </Button>
      <Button size="icon-sm" variant="outline" aria-label="More">
        <Icon icon={faEllipsis} />
      </Button>
      <Button size="icon" variant="outline" aria-label="More">
        <Icon icon={faEllipsis} />
      </Button>
      <Button size="icon-lg" variant="outline" aria-label="More">
        <Icon icon={faEllipsis} />
      </Button>
    </div>
  );
}

/** With icons
 * Icons sit before or after the label. */
export function WithIcons() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button>
        <Icon icon={faPlus} /> New document
      </Button>
      <Button variant="outline">
        Continue <Icon icon={faArrowRight} />
      </Button>
      <Button variant="destructive">
        <Icon icon={faTrashCan} /> Delete
      </Button>
    </div>
  );
}

/** Loading and disabled
 * `loading` shows a spinner, sets `aria-busy` and disables the button. */
export function States() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button loading>Saving</Button>
      <Button variant="outline" loading>
        Uploading
      </Button>
      <Button disabled>Disabled</Button>
    </div>
  );
}

/** As a link
 * `asChild` keeps a real `<a>` (or router Link) with button styles. */
export function AsLink() {
  return (
    <Button asChild variant="outline">
      <a href="#getting-started">Read the docs</a>
    </Button>
  );
}
