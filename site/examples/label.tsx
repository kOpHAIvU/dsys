import { Checkbox, Input, Label, Switch } from '@/index';

/** With input
 * `htmlFor` links the label; clicking it focuses the input. */
export function WithInput() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor="lb-name">Document name</Label>
      <Input id="lb-name" placeholder="Contract.pdf" />
    </div>
  );
}

/** With checkbox and switch
 * Labels sit beside toggles. */
export function WithToggles() {
  return (
    <div className="grid gap-3">
      <div className="flex items-center gap-2">
        <Checkbox id="lb-remember" />
        <Label htmlFor="lb-remember">Remember me</Label>
      </div>
      <div className="flex items-center gap-2">
        <Switch id="lb-notify" />
        <Label htmlFor="lb-notify">Email notifications</Label>
      </div>
    </div>
  );
}

/** Disabled peer
 * Labels dim when their `peer` input is disabled. */
export function Disabled() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id="lb-disabled" disabled className="peer" />
      <Label htmlFor="lb-disabled">Unavailable on the free plan</Label>
    </div>
  );
}
