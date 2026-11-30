import {
  faAlignCenter,
  faAlignLeft,
  faAlignRight,
  faBold,
  faGrip,
  faItalic,
  faList,
  faUnderline,
} from '@fortawesome/free-solid-svg-icons';
import { useState } from 'react';

import { Icon, ToggleGroup, ToggleGroupItem } from '@/index';

/** Single choice
 * Like a radio group; one item on. */
export function Single() {
  return (
    <ToggleGroup type="single" variant="outline" defaultValue="left" aria-label="Text alignment">
      <ToggleGroupItem value="left" aria-label="Align left">
        <Icon icon={faAlignLeft} />
      </ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="Align center">
        <Icon icon={faAlignCenter} />
      </ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="Align right">
        <Icon icon={faAlignRight} />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}

/** Multiple
 * Several items can be on. */
export function Multiple() {
  return (
    <ToggleGroup type="multiple" defaultValue={['bold']} aria-label="Formatting">
      <ToggleGroupItem value="bold" aria-label="Bold">
        <Icon icon={faBold} />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Italic">
        <Icon icon={faItalic} />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Underline">
        <Icon icon={faUnderline} />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}

/** View switcher with text
 * Controlled; keep a value selected by ignoring empty changes. */
export function ViewSwitcher() {
  const [view, setView] = useState('grid');
  return (
    <ToggleGroup
      type="single"
      variant="outline"
      size="sm"
      value={view}
      onValueChange={(next) => next && setView(next)}
      aria-label="View"
    >
      <ToggleGroupItem value="grid" className="px-3">
        <Icon icon={faGrip} /> Grid
      </ToggleGroupItem>
      <ToggleGroupItem value="list" className="px-3">
        <Icon icon={faList} /> List
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
