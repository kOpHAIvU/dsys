import { faCopy } from '@fortawesome/free-solid-svg-icons';

import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Icon,
  Input,
  Label,
  toast,
} from '@/index';

/** Share dialog
 * Composable parts for custom layouts. For the common case, see Modal. */
export function Share() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Share</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Share “Contract.pdf”</DialogTitle>
          <DialogDescription>Anyone with the link can view this document.</DialogDescription>
        </DialogHeader>
        <div className="flex gap-2">
          <Input readOnly aria-label="Share link" value="https://example.com/d/42?shared=abc" />
          <Button size="icon" variant="outline" aria-label="Copy link" onClick={() => toast('Link copied')}>
            <Icon icon={faCopy} />
          </Button>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Done</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/** Sizes
 * `size` on `DialogContent`: sm, md (default), lg, xl, full. */
export function Sizes() {
  return (
    <div className="flex flex-wrap gap-2">
      {(['sm', 'md', 'lg', 'xl', 'full'] as const).map((size) => (
        <Dialog key={size}>
          <DialogTrigger asChild>
            <Button variant="outline">{size}</Button>
          </DialogTrigger>
          <DialogContent size={size}>
            <DialogHeader>
              <DialogTitle>Size {size}</DialogTitle>
              <DialogDescription>The content box adapts to the size.</DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
}

/** Form with translated close label
 * `closeLabel` names the corner button for screen readers. */
export function Form() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Đổi tên</Button>
      </DialogTrigger>
      <DialogContent size="sm" closeLabel="Đóng">
        <form
          className="grid gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            toast.success('Đã lưu');
          }}
        >
          <DialogHeader>
            <DialogTitle>Đổi tên tài liệu</DialogTitle>
            <DialogDescription>Tên mới hiển thị với mọi người.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-2">
            <Label htmlFor="dlg-name">Tên</Label>
            <Input id="dlg-name" defaultValue="Hợp đồng.pdf" />
          </div>
          <DialogFooter>
            <Button type="submit">Lưu</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
