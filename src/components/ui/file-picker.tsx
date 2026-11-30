import { faCloudArrowUp, faFile, faXmark } from '@fortawesome/free-solid-svg-icons';
import * as React from 'react';

import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

type FileRejectionReason = 'type' | 'size' | 'count';
type FileRejection = { file: File; reason: FileRejectionReason };

type FilePickerContextValue = {
  files: File[];
  inputId: string;
  accept?: string;
  multiple: boolean;
  disabled: boolean;
  addFiles: (incoming: FileList | File[]) => void;
  removeFile: (file: File) => void;
  openDialog: () => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
};

const FilePickerContext = React.createContext<FilePickerContextValue | null>(null);

function useFilePicker() {
  const context = React.useContext(FilePickerContext);
  if (!context) throw new Error('useFilePicker must be used within <FilePicker>');
  return context;
}

/** `1536` → `"1.5 KB"`. */
function formatBytes(bytes: number, decimals = 1) {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  const exponent = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const value = bytes / 1024 ** exponent;
  return `${exponent === 0 ? value : value.toFixed(decimals).replace(/\.0+$/, '')} ${units[exponent]}`;
}

/** Same rules as the input `accept` attribute: `.pdf`, `image/*`, `application/pdf`. */
function matchesAccept(file: File, accept?: string) {
  if (!accept) return true;
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();
  return accept
    .split(',')
    .map((rule) => rule.trim().toLowerCase())
    .filter(Boolean)
    .some((rule) => {
      if (rule.startsWith('.')) return name.endsWith(rule);
      if (rule.endsWith('/*')) return type.startsWith(rule.slice(0, -1));
      return type === rule;
    });
}

type FilePickerProps = Omit<React.ComponentProps<'div'>, 'defaultValue' | 'onChange'> & {
  /** Selected files (controlled). */
  value?: File[];
  defaultValue?: File[];
  onValueChange?: (files: File[]) => void;
  /** Called with files that were dropped or picked but not accepted. */
  onReject?: (rejections: FileRejection[]) => void;
  /** Allowed types, as in `<input accept>`. Enforced for drops too. */
  accept?: string;
  multiple?: boolean;
  /** Maximum size per file, in bytes. */
  maxSize?: number;
  /** Maximum number of files kept (with `multiple`). */
  maxFiles?: number;
  disabled?: boolean;
  /** Name for the hidden input, for native form posts. */
  name?: string;
};

/** File selection state + a hidden `<input type="file">`. Compose with Dropzone, List and Item. */
function FilePicker({
  value: valueProp,
  defaultValue = [],
  onValueChange,
  onReject,
  accept,
  multiple = false,
  maxSize,
  maxFiles,
  disabled = false,
  name,
  className,
  children,
  ...props
}: FilePickerProps) {
  const [uncontrolled, setUncontrolled] = React.useState<File[]>(defaultValue);
  const files = valueProp ?? uncontrolled;
  const inputRef = React.useRef<HTMLInputElement>(null);
  const inputId = React.useId();

  const setFiles = React.useCallback(
    (next: File[]) => {
      if (valueProp === undefined) setUncontrolled(next);
      onValueChange?.(next);
    },
    [valueProp, onValueChange],
  );

  const addFiles = React.useCallback(
    (incoming: FileList | File[]) => {
      if (disabled) return;
      const rejections: FileRejection[] = [];
      const accepted: File[] = [];

      for (const file of Array.from(incoming)) {
        if (!matchesAccept(file, accept)) rejections.push({ file, reason: 'type' });
        else if (maxSize !== undefined && file.size > maxSize) rejections.push({ file, reason: 'size' });
        else accepted.push(file);
      }

      let next = multiple ? [...files, ...accepted] : accepted.slice(-1);
      if (!multiple && accepted.length > 1) {
        rejections.push(...accepted.slice(0, -1).map((file) => ({ file, reason: 'count' as const })));
      }
      if (multiple && maxFiles !== undefined && next.length > maxFiles) {
        rejections.push(...next.slice(maxFiles).map((file) => ({ file, reason: 'count' as const })));
        next = next.slice(0, maxFiles);
      }

      if (rejections.length) onReject?.(rejections);
      if (accepted.length) setFiles(next);
    },
    [accept, disabled, files, maxFiles, maxSize, multiple, onReject, setFiles],
  );

  const removeFile = React.useCallback((file: File) => setFiles(files.filter((f) => f !== file)), [files, setFiles]);

  const openDialog = React.useCallback(() => {
    if (!disabled) inputRef.current?.click();
  }, [disabled]);

  const context = React.useMemo(
    () => ({ files, inputId, accept, multiple, disabled, addFiles, removeFile, openDialog, inputRef }),
    [files, inputId, accept, multiple, disabled, addFiles, removeFile, openDialog],
  );

  return (
    <FilePickerContext.Provider value={context}>
      <div
        data-slot="file-picker"
        data-disabled={disabled || undefined}
        className={cn('flex flex-col gap-3', className)}
        {...props}
      >
        <input
          ref={inputRef}
          id={inputId}
          data-slot="file-picker-input"
          type="file"
          className="sr-only"
          tabIndex={-1}
          aria-hidden="true"
          name={name}
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          onChange={(event) => {
            if (event.target.files) addFiles(event.target.files);
            event.target.value = '';
          }}
        />
        {children}
      </div>
    </FilePickerContext.Provider>
  );
}

/** Click, keyboard or drag-and-drop target. Pass children to replace the default content. */
function FilePickerDropzone({
  className,
  children,
  title = 'Drag files here or click to browse',
  description,
  ...props
}: React.ComponentProps<'div'> & {
  title?: React.ReactNode;
  /** Hint under the title, e.g. "PDF up to 10 MB". */
  description?: React.ReactNode;
}) {
  const { addFiles, openDialog, disabled } = useFilePicker();
  const [dragging, setDragging] = React.useState(false);
  const depth = React.useRef(0);

  return (
    <div
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled || undefined}
      data-slot="file-picker-dropzone"
      data-dragging={dragging || undefined}
      className={cn(
        'flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-input p-8 text-center transition-colors outline-none hover:bg-accent/50 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[dragging]:border-primary data-[dragging]:bg-accent',
        className,
      )}
      onClick={openDialog}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openDialog();
        }
      }}
      onDragEnter={(event) => {
        event.preventDefault();
        depth.current += 1;
        if (!disabled) setDragging(true);
      }}
      onDragOver={(event) => event.preventDefault()}
      onDragLeave={(event) => {
        event.preventDefault();
        depth.current = Math.max(0, depth.current - 1);
        if (depth.current === 0) setDragging(false);
      }}
      onDrop={(event) => {
        event.preventDefault();
        depth.current = 0;
        setDragging(false);
        if (event.dataTransfer.files.length) addFiles(event.dataTransfer.files);
      }}
      {...props}
    >
      {children ?? (
        <>
          <span className="flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <Icon icon={faCloudArrowUp} size="lg" />
          </span>
          <span className="text-sm font-medium">{title}</span>
          {description && <span className="text-xs text-muted-foreground">{description}</span>}
        </>
      )}
    </div>
  );
}

/** Renders `children(file)` for each selected file, or a FilePickerItem per file by default. */
function FilePickerList({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<'ul'>, 'children'> & { children?: (file: File, index: number) => React.ReactNode }) {
  const { files } = useFilePicker();
  if (files.length === 0) return null;

  return (
    <ul data-slot="file-picker-list" className={cn('flex flex-col gap-2', className)} {...props}>
      {files.map((file, index) =>
        children ? (
          <React.Fragment key={`${file.name}-${file.lastModified}-${index}`}>{children(file, index)}</React.Fragment>
        ) : (
          <FilePickerItem key={`${file.name}-${file.lastModified}-${index}`} file={file} />
        ),
      )}
    </ul>
  );
}

function FilePickerItem({
  file,
  progress,
  error,
  removeLabel = 'Remove',
  onRemove,
  className,
  ...props
}: React.ComponentProps<'li'> & {
  file: File;
  /** 0–100 upload progress; shows a progress bar while below 100. */
  progress?: number;
  /** Error message, e.g. a failed upload. */
  error?: React.ReactNode;
  /** Accessible name prefix of the remove button (translate it in your app). */
  removeLabel?: string;
  /** Defaults to removing the file from the picker. */
  onRemove?: (file: File) => void;
}) {
  const { removeFile, disabled } = useFilePicker();
  const uploading = progress !== undefined && progress < 100;

  return (
    <li
      data-slot="file-picker-item"
      data-invalid={error ? true : undefined}
      className={cn(
        'flex items-center gap-3 rounded-md border p-2 pr-1 text-sm data-[invalid]:border-destructive',
        className,
      )}
      {...props}
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-sm bg-muted text-muted-foreground">
        <Icon icon={faFile} />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-baseline justify-between gap-2">
          <span className="truncate font-medium">{file.name}</span>
          <span className="shrink-0 text-xs text-muted-foreground tabular-nums">{formatBytes(file.size)}</span>
        </div>
        {uploading && <Progress value={progress} className="h-1" aria-label={`${file.name} upload progress`} />}
        {error && <span className="text-xs text-destructive">{error}</span>}
      </div>
      <Button
        type="button"
        variant="ghost"
        size="icon-xs"
        disabled={disabled}
        onClick={() => (onRemove ? onRemove(file) : removeFile(file))}
        aria-label={`${removeLabel} ${file.name}`}
      >
        <Icon icon={faXmark} />
      </Button>
    </li>
  );
}

export { FilePicker, FilePickerDropzone, FilePickerItem, FilePickerList, formatBytes, useFilePicker };
export type { FilePickerProps, FileRejection, FileRejectionReason };
