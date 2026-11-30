import { faBold, faBookmark, faItalic, faUnderline } from '@fortawesome/free-solid-svg-icons';
import { useState } from 'react';

import { Icon, Toggle } from '@/index';

/** Formatting
 * Icon-only toggles need an `aria-label`. */
export function Formatting() {
  return (
    <div className="flex gap-1">
      <Toggle aria-label="Bold">
        <Icon icon={faBold} />
      </Toggle>
      <Toggle aria-label="Italic" defaultPressed>
        <Icon icon={faItalic} />
      </Toggle>
      <Toggle aria-label="Underline" disabled>
        <Icon icon={faUnderline} />
      </Toggle>
    </div>
  );
}

/** Outline and sizes
 * `variant="outline"`; sizes sm, default, lg. */
export function OutlineSizes() {
  return (
    <div className="flex items-center gap-2">
      <Toggle variant="outline" size="sm" aria-label="Bold small">
        <Icon icon={faBold} />
      </Toggle>
      <Toggle variant="outline" aria-label="Bold">
        <Icon icon={faBold} />
      </Toggle>
      <Toggle variant="outline" size="lg" aria-label="Bold large">
        <Icon icon={faBold} />
      </Toggle>
    </div>
  );
}

/** With text, controlled
 * `pressed` / `onPressedChange`. */
export function Controlled() {
  const [saved, setSaved] = useState(false);
  return (
    <Toggle variant="outline" pressed={saved} onPressedChange={setSaved}>
      <Icon icon={faBookmark} /> {saved ? 'Saved' : 'Save'}
    </Toggle>
  );
}
