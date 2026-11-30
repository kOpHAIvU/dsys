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
