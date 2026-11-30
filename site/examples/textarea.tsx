import { useState } from 'react';

import { Button, Label, Textarea } from '@/index';

/** With label
 * Grows with its content. */
export function WithLabel() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor="ta-message">Message</Label>
      <Textarea id="ta-message" placeholder="Add a note for the signers." />
    </div>
  );
}

/** Character count
 * Show the limit next to the field. */
export function CharacterCount() {
  const [text, setText] = useState('');
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor="ta-bio">Bio</Label>
      <Textarea id="ta-bio" value={text} maxLength={160} onChange={(event) => setText(event.target.value)} />
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground tabular-nums">{text.length}/160</span>
        <Button size="sm" disabled={!text}>
          Save
        </Button>
      </div>
    </div>
  );
}

/** States
 * Disabled and invalid. */
export function States() {
  return (
    <div className="grid w-full max-w-sm gap-3">
      <Textarea aria-label="Disabled" placeholder="Disabled" disabled />
      <Textarea aria-label="Invalid" defaultValue="Too short" aria-invalid />
    </div>
  );
}
