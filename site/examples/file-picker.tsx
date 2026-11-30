import { faFilePdf } from '@fortawesome/free-solid-svg-icons';
import { useEffect, useState } from 'react';

import {
  Button,
  FilePicker,
  FilePickerDropzone,
  FilePickerItem,
  FilePickerList,
  Icon,
  toast,
  useFilePicker,
} from '@/index';

/** Multiple files with validation
 * `accept`, `maxSize` and `maxFiles` apply to drops too; rejected files come back in `onReject`. */
export function Multiple() {
  return (
    <FilePicker
      multiple
      accept="application/pdf,image/*"
      maxSize={5 * 1024 * 1024}
      maxFiles={3}
      onReject={(rejections) =>
        rejections.forEach(({ file, reason }) => toast.error(`${file.name} rejected (${reason})`))
      }
      className="w-full max-w-md"
    >
      <FilePickerDropzone description="PDF or images, up to 5 MB, max 3 files" />
      <FilePickerList />
    </FilePicker>
  );
}

/** Upload progress
 * Render items yourself to show progress or errors. */
export function Progress() {
  const [files, setFiles] = useState<File[]>([]);
  const [progress, setProgress] = useState<Record<string, number>>({});

  useEffect(() => {
    const timer = window.setInterval(() => {
      setProgress((current) => {
        const next = { ...current };
        files.forEach((file) => (next[file.name] = Math.min(100, (next[file.name] ?? 0) + 8)));
        return next;
      });
    }, 200);
    return () => window.clearInterval(timer);
  }, [files]);

  return (
    <FilePicker multiple value={files} onValueChange={setFiles} className="w-full max-w-md">
      <FilePickerDropzone title="Drop files to upload" />
      <FilePickerList>{(file) => <FilePickerItem file={file} progress={progress[file.name] ?? 0} />}</FilePickerList>
    </FilePicker>
  );
}

/** Custom trigger
 * `useFilePicker()` gives `openDialog`, `files`, `addFiles` and `removeFile` to build your own UI. */
export function CustomTrigger() {
  return (
    <FilePicker accept=".pdf" name="document">
      <PickButton />
    </FilePicker>
  );
}

function PickButton() {
  const { openDialog, files } = useFilePicker();
  return (
    <Button variant="outline" onClick={openDialog}>
      <Icon icon={faFilePdf} /> {files[0] ? files[0].name : 'Choose a PDF'}
    </Button>
  );
}
