import { Button, toast } from '@/index';

/** Types
 * `Toaster` is mounted once in your app root; call `toast()` anywhere. */
export function Types() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" onClick={() => toast('Document saved')}>
        Default
      </Button>
      <Button variant="outline" onClick={() => toast.success('Contract.pdf signed')}>
        Success
      </Button>
      <Button variant="outline" onClick={() => toast.info('Gia Bao viewed your document')}>
        Info
      </Button>
      <Button variant="outline" onClick={() => toast.warning('Link expires tomorrow')}>
        Warning
      </Button>
      <Button variant="outline" onClick={() => toast.error('Upload failed')}>
        Error
      </Button>
    </div>
  );
}

/** Description and action
 * Offer undo instead of asking for confirmation. */
export function WithAction() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast('Moved to trash', {
          description: 'Contract.pdf',
          action: { label: 'Undo', onClick: () => toast.success('Restored') },
        })
      }
    >
      Delete with undo
    </Button>
  );
}

/** Promise
 * Loading, success and error states from one promise. */
export function PromiseToast() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast.promise(new Promise((resolve) => setTimeout(resolve, 1500)), {
          loading: 'Sending for signature…',
          success: 'Sent to 3 signers',
          error: 'Could not send',
        })
      }
    >
      Send
    </Button>
  );
}
