import { faCheck, faCopy } from '@fortawesome/free-solid-svg-icons';
import { Highlight, themes } from 'prism-react-renderer';
import * as React from 'react';

import { Button, cn, Icon } from '@/index';

import { useTheme } from '../lib/theme';

export function CopyButton({
  value,
  label = 'Copy code',
  className,
}: {
  value: string;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-xs"
      className={cn('text-muted-foreground', className)}
      aria-label={copied ? 'Copied' : label}
      onClick={async () => {
        await navigator.clipboard.writeText(value);
        setCopied(true);
      }}
    >
      <Icon icon={copied ? faCheck : faCopy} />
    </Button>
  );
}

export function CodeBlock({
  code,
  language = 'tsx',
  className,
  title,
}: {
  code: string;
  language?: string;
  className?: string;
  /** Small caption above the code, e.g. a file name. */
  title?: string;
}) {
  const { dark } = useTheme();
  const trimmed = code.trim();

  return (
    <div className={cn('relative overflow-hidden rounded-lg border bg-muted/40', className)}>
      {title && <div className="border-b px-4 py-2 font-mono text-xs text-muted-foreground">{title}</div>}
      <CopyButton value={trimmed} className="absolute top-1.5 right-1.5" />
      <Highlight code={trimmed} language={language} theme={dark ? themes.vsDark : themes.github}>
        {({ tokens, getLineProps, getTokenProps }) => (
          <pre className="overflow-x-auto p-4 pr-12 font-mono text-[13px] leading-relaxed">
            <code>
              {tokens.map((line, i) => (
                // Prism lines never reorder, so the index is a stable key.
                <div key={i} className={getLineProps({ line }).className}>
                  {line.map((token, j) => (
                    <span key={j} {...getTokenProps({ token })} />
                  ))}
                </div>
              ))}
            </code>
          </pre>
        )}
      </Highlight>
    </div>
  );
}
