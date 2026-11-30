import {
  Label,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/index';

/** Basic
 * Custom-styled select with a placeholder. */
export function Basic() {
  return (
    <div className="grid gap-2">
      <Label htmlFor="sel-role">Role</Label>
      <Select>
        <SelectTrigger id="sel-role" className="w-48">
          <SelectValue placeholder="Select a role" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="signer">Signer</SelectItem>
          <SelectItem value="approver">Approver</SelectItem>
          <SelectItem value="viewer">Viewer</SelectItem>
          <SelectItem value="owner" disabled>
            Owner
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

/** Groups
 * Labels and separators inside long lists. */
export function Groups() {
  return (
    <Select defaultValue="a4">
      <SelectTrigger className="w-56" aria-label="Paper size">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>ISO</SelectLabel>
          <SelectItem value="a3">A3</SelectItem>
          <SelectItem value="a4">A4</SelectItem>
          <SelectItem value="a5">A5</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>North America</SelectLabel>
          <SelectItem value="letter">Letter</SelectItem>
          <SelectItem value="legal">Legal</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

/** Sizes and states
 * `size="sm"`, `disabled` and `aria-invalid` on the trigger. */
export function States() {
  return (
    <div className="flex flex-wrap gap-3">
      <Select defaultValue="en">
        <SelectTrigger size="sm" className="w-32" aria-label="Language">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="en">English</SelectItem>
          <SelectItem value="vi">Tiếng Việt</SelectItem>
        </SelectContent>
      </Select>
      <Select disabled>
        <SelectTrigger className="w-32" aria-label="Disabled">
          <SelectValue placeholder="Disabled" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="x">X</SelectItem>
        </SelectContent>
      </Select>
      <Select>
        <SelectTrigger className="w-40" aria-invalid aria-label="Required">
          <SelectValue placeholder="Required" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="y">Yes</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
