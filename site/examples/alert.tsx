import { faRocket } from '@fortawesome/free-solid-svg-icons';

import { Alert, AlertDescription, AlertTitle, Button } from '@/index';

/** Status variants
 * Info, success, warning and destructive get a matching icon automatically. */
export function Variants() {
  return (
    <div className="grid w-full max-w-lg gap-3">
      <Alert>
        <AlertTitle>Heads up!</AlertTitle>
        <AlertDescription>You can add components with the shadcn CLI.</AlertDescription>
      </Alert>
      <Alert variant="info">
        <AlertTitle>New version available</AlertTitle>
        <AlertDescription>Version 0.2.0 adds 36 components.</AlertDescription>
      </Alert>
      <Alert variant="success">
        <AlertTitle>Document signed</AlertTitle>
        <AlertDescription>All 3 signers have completed Contract.pdf.</AlertDescription>
      </Alert>
      <Alert variant="warning">
        <AlertTitle>Link expires soon</AlertTitle>
        <AlertDescription>The share link stops working in 2 days.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <AlertTitle>Upload failed</AlertTitle>
        <AlertDescription>The file is larger than 25 MB.</AlertDescription>
      </Alert>
    </div>
  );
}

/** Custom icon
 * Pass any Font Awesome icon, or `icon={null}` to hide it. */
export function CustomIcon() {
  return (
    <div className="grid w-full max-w-lg gap-3">
      <Alert icon={faRocket}>
        <AlertTitle>Launch week</AlertTitle>
        <AlertDescription>New features ship every day this week.</AlertDescription>
      </Alert>
      <Alert variant="info" icon={null}>
        <AlertTitle>No icon</AlertTitle>
        <AlertDescription>Text-only callout.</AlertDescription>
      </Alert>
    </div>
  );
}

/** With action
 * Put a button in the description for the next step. */
export function WithAction() {
  return (
    <Alert variant="warning" className="max-w-lg">
      <AlertTitle>Your trial ends in 3 days</AlertTitle>
      <AlertDescription>
        <p>Upgrade to keep unlimited signature requests.</p>
        <Button size="sm" className="mt-2">
          Upgrade now
        </Button>
      </AlertDescription>
    </Alert>
  );
}
