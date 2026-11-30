import {
  Button,
  Checkbox,
  Input,
  Label,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/index';

/** Edit panel
 * A form in a side panel; footer sticks to the bottom. */
export function EditPanel() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Edit profile</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Edit profile</SheetTitle>
          <SheetDescription>Changes apply to every document you send.</SheetDescription>
        </SheetHeader>
        <div className="grid gap-4 px-4">
          <div className="grid gap-2">
            <Label htmlFor="sh-name">Name</Label>
            <Input id="sh-name" defaultValue="Vu Le" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="sh-title">Job title</Label>
            <Input id="sh-title" defaultValue="Engineer" />
          </div>
        </div>
        <SheetFooter>
          <Button>Save changes</Button>
          <SheetClose asChild>
            <Button variant="outline">Cancel</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

/** Sides
 * `side`: top, right (default), bottom, left. */
export function Sides() {
  return (
    <div className="flex flex-wrap gap-2">
      {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
        <Sheet key={side}>
          <SheetTrigger asChild>
            <Button variant="outline">{side}</Button>
          </SheetTrigger>
          <SheetContent side={side}>
            <SheetHeader>
              <SheetTitle>From the {side}</SheetTitle>
              <SheetDescription>Press Esc or click outside to close.</SheetDescription>
            </SheetHeader>
          </SheetContent>
        </Sheet>
      ))}
    </div>
  );
}

/** Filters
 * Wider sheet with `className`; translated close label. */
export function Filters() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="secondary">Bộ lọc</Button>
      </SheetTrigger>
      <SheetContent side="left" className="sm:max-w-md" closeLabel="Đóng">
        <SheetHeader>
          <SheetTitle>Bộ lọc</SheetTitle>
          <SheetDescription>Thu hẹp danh sách tài liệu.</SheetDescription>
        </SheetHeader>
        <div className="grid gap-3 px-4">
          {['Đã ký', 'Đang chờ', 'Bản nháp'].map((status) => (
            <div key={status} className="flex items-center gap-2">
              <Checkbox id={`sh-${status}`} />
              <Label htmlFor={`sh-${status}`}>{status}</Label>
            </div>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}
