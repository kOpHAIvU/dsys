import { faCheck, faClock } from '@fortawesome/free-solid-svg-icons';

import { Badge, Icon } from '@/index';

/** Variants
 * Neutral styles plus one per status. */
export function Variants() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="info">Info</Badge>
      <Badge variant="destructive">Destructive</Badge>
    </div>
  );
}

/** With icon
 * Icons size down automatically inside a badge. */
export function WithIcon() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge variant="success">
        <Icon icon={faCheck} /> Signed
      </Badge>
      <Badge variant="warning">
        <Icon icon={faClock} /> Waiting for 2
      </Badge>
    </div>
  );
}

/** As a link
 * `asChild` renders your own element with badge styles. */
export function AsLink() {
  return (
    <Badge variant="outline" asChild>
      <a href="#changelog">v0.2.0 release notes</a>
    </Badge>
  );
}
