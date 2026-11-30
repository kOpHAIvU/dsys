import { useState } from 'react';

import { Checkbox, Label } from '@/index';

/** With label
 * Pair with `Label htmlFor`. */
export function WithLabel() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id="cb-terms" />
      <Label htmlFor="cb-terms">Accept terms and conditions</Label>
    </div>
  );
}

/** States
 * Checked, disabled and invalid. */
export function States() {
  return (
    <div className="grid gap-3">
      <div className="flex items-center gap-2">
        <Checkbox id="cb-checked" defaultChecked />
        <Label htmlFor="cb-checked">Checked</Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="cb-disabled" disabled />
        <Label htmlFor="cb-disabled">Disabled</Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="cb-invalid" aria-invalid />
        <Label htmlFor="cb-invalid">Required</Label>
      </div>
    </div>
  );
}

/** Select all (indeterminate)
 * `checked="indeterminate"` when only some children are checked. */
export function SelectAll() {
  const items = ['Contract.pdf', 'Invoice.pdf', 'NDA.pdf'];
  const [checked, setChecked] = useState<string[]>(['Invoice.pdf']);
  const all = checked.length === items.length;

  return (
    <div className="grid gap-2">
      <div className="flex items-center gap-2">
        <Checkbox
          id="cb-all"
          checked={all ? true : checked.length > 0 ? 'indeterminate' : false}
          onCheckedChange={() => setChecked(all ? [] : items)}
        />
        <Label htmlFor="cb-all">Select all</Label>
      </div>
      {items.map((item) => (
        <div key={item} className="ml-6 flex items-center gap-2">
          <Checkbox
            id={`cb-${item}`}
            checked={checked.includes(item)}
            onCheckedChange={(value) =>
              setChecked((current) => (value ? [...current, item] : current.filter((c) => c !== item)))
            }
          />
          <Label htmlFor={`cb-${item}`}>{item}</Label>
        </div>
      ))}
    </div>
  );
}
