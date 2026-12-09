import { useState } from 'react';

import { Button, Input, Label, Modal, toast } from '@/index';

/** One-line modal
 * Trigger, title, description, body and footer in one component. */
export function Basic() {
  return (
    <Modal
      trigger={<Button>Rename</Button>}
      title="Rename document"
      description="The new name is visible to everyone with access."
      footer={<Button onClick={() => toast.success('Renamed')}>Save</Button>}
    >
      <div className="grid gap-2">
        <Label htmlFor="modal-name">Name</Label>
        <Input id="modal-name" defaultValue="Contract.pdf" />
      </div>
    </Modal>
  );
}

/** Status variants
 * `variant` puts a colored status icon left of the title; pass `icon` to pick your own, or `null` to hide it. */
export function Variants() {
  return (
    <div className="flex flex-wrap gap-2">
      <Modal
        variant="info"
        trigger={<Button variant="outline">Info</Button>}
        title="New version available"
        description="Reload to get the latest features."
        footer={<Button>Reload</Button>}
      />
      <Modal
        variant="success"
        trigger={<Button variant="outline">Success</Button>}
        title="Payment received"
        description="A receipt is on its way to your inbox."
        footer={<Button>Done</Button>}
      />
      <Modal
        variant="warning"
        trigger={<Button variant="outline">Warning</Button>}
        title="Unsaved changes"
        description="Leaving now discards your edits."
        footer={<Button>Keep editing</Button>}
      />
      <Modal
        variant="destructive"
        trigger={<Button variant="outline">Destructive</Button>}
        title="Delete project"
        description="This removes the project and its files for everyone."
        footer={<Button variant="destructive">Delete</Button>}
      />
    </div>
  );
}

/** Long content
 * The body scrolls; header and footer stay put. Pick a `size`. */
export function LongContent() {
  return (
    <Modal
      size="lg"
      trigger={<Button variant="outline">Terms of service</Button>}
      title="Terms of service"
      description="Last updated November 2026."
      footer={<Button>I agree</Button>}
    >
      {Array.from({ length: 20 }, (_, i) => (
        <p key={i} className="py-1.5 text-muted-foreground">
          {i + 1}. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.
        </p>
      ))}
    </Modal>
  );
}

/** Controlled
 * Drive `open` from state, e.g. after an async check. */
export function Controlled() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Open from code
      </Button>
      <Modal
        open={open}
        onOpenChange={setOpen}
        size="sm"
        title="Session expiring"
        description="You will be signed out in 2 minutes."
        footer={
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Sign out
            </Button>
            <Button onClick={() => setOpen(false)}>Stay signed in</Button>
          </>
        }
      />
    </>
  );
}

/** Hidden header, translated close
 * `hideHeader` keeps the title for screen readers only. */
export function HiddenHeader() {
  return (
    <Modal
      trigger={<Button variant="ghost">Xem ảnh</Button>}
      title="Ảnh xem trước"
      hideHeader
      closeLabel="Đóng"
      bodyClassName="p-0"
    >
      <img
        src="https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&dpr=2&q=80"
        alt="Bàn làm việc"
        className="rounded-md"
      />
    </Modal>
  );
}
