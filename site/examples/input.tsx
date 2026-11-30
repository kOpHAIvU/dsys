import { Button, Input, Label } from '@/index';

/** With label
 * Every input needs a label. */
export function WithLabel() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor="in-email">Email</Label>
      <Input id="in-email" type="email" placeholder="you@company.com" />
    </div>
  );
}

/** States
 * Disabled, read-only and invalid (`aria-invalid`). */
export function States() {
  return (
    <div className="grid w-full max-w-sm gap-3">
      <Input aria-label="Disabled" placeholder="Disabled" disabled />
      <Input aria-label="Read only" value="Read only" readOnly />
      <Input aria-label="Invalid" defaultValue="not-an-email" aria-invalid />
    </div>
  );
}

/** Types
 * File, password, number and search. */
export function Types() {
  return (
    <div className="grid w-full max-w-sm gap-3">
      <Input aria-label="Upload" type="file" />
      <Input aria-label="Password" type="password" defaultValue="secret" />
      <Input aria-label="Copies" type="number" defaultValue={1} min={1} />
      <div className="flex gap-2">
        <Input aria-label="Search" type="search" placeholder="Search documents" />
        <Button variant="outline">Search</Button>
      </div>
    </div>
  );
}
