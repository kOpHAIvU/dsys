import { faChevronDown, faLink } from '@fortawesome/free-solid-svg-icons';
import * as React from 'react';

import {
  Badge,
  Button,
  cn,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Icon,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/index';

import type { Example } from '../lib/examples';
import { CodeBlock } from './code-block';

export function PageHeader({
  title,
  description,
  children,
}: {
  title: string;
  description?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <header className="mb-10 space-y-3">
      <h1 className="text-3xl font-medium tracking-tight">{title}</h1>
      {description && <p className="text-lg text-muted-foreground">{description}</p>}
      {children}
    </header>
  );
}

/** h2/h3 with an id and a hover anchor link; picked up by the table of contents. */
export function Heading({
  id,
  level = 2,
  children,
  toc,
  className,
}: {
  id: string;
  level?: 2 | 3;
  children: React.ReactNode;
  /** Shorter label for the table of contents. */
  toc?: string;
  className?: string;
}) {
  const Tag = level === 2 ? 'h2' : 'h3';
  return (
    <Tag
      id={id}
      data-toc={toc}
      className={cn(
        'group flex scroll-mt-20 items-center gap-2 font-semibold tracking-tight',
        level === 2 ? 'mt-12 mb-4 border-b pb-2 text-2xl first:mt-0' : 'mt-8 mb-2 text-lg',
        className,
      )}
    >
      {children}
      <a
        href={`#${id}`}
        className="text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
        aria-label={`Link to ${typeof children === 'string' ? children : id}`}
      >
        <Icon icon={faLink} size="xs" />
      </a>
    </Tag>
  );
}

export function Prose({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'space-y-4 leading-7 [&_a]:font-medium [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 [&_code]:rounded-sm [&_code]:bg-muted [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.85em] [&_li]:ml-5 [&_ol]:list-decimal [&_ul]:list-disc [&_ul]:space-y-1',
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Inline-code-aware text: turns `code` spans into <code>. Used for a11y notes and descriptions. */
export function RichText({ text }: { text: string }) {
  return (
    <>
      {text
        .split(/(`[^`]+`)/g)
        .map((part, i) => (part.startsWith('`') ? <code key={i}>{part.slice(1, -1)}</code> : part))}
    </>
  );
}

export function ExampleBlock({ example }: { example: Example }) {
  const [open, setOpen] = React.useState(false);
  const { Component } = example;

  return (
    <section aria-labelledby={example.id} className="space-y-3">
      <Heading id={example.id} level={3}>
        {example.title}
      </Heading>
      {example.description && (
        <p className="text-sm text-muted-foreground">
          <RichText text={example.description} />
        </p>
      )}
      <Collapsible open={open} onOpenChange={setOpen} className="overflow-hidden rounded-lg border">
        <div className="flex min-h-40 flex-wrap items-center justify-center gap-4 p-6 sm:p-10">
          <Component />
        </div>
        <div className="flex items-center justify-end border-t bg-muted/30 px-2 py-1">
          <CollapsibleTrigger asChild>
            <Button variant="ghost" size="xs" aria-controls={`${example.id}-code`}>
              {open ? 'Hide code' : 'Show code'}
              <Icon icon={faChevronDown} size="xs" className={cn('transition-transform', open && 'rotate-180')} />
            </Button>
          </CollapsibleTrigger>
        </div>
        <CollapsibleContent id={`${example.id}-code`}>
          <CodeBlock code={example.code} className="rounded-none border-0 border-t" />
        </CollapsibleContent>
      </Collapsible>
    </section>
  );
}

export type PropDoc = {
  name: string;
  type: string;
  values?: string[];
  default: string | null;
  required: boolean;
  description: string;
};

export type PartDoc = { name: string; description: string; props: PropDoc[] };

function cleanType(type: string) {
  return type.replace(/\s*\|\s*null\b/g, '').replace(/^\((.*)\)$/, '$1');
}

export function PropsTable({ part }: { part: PartDoc }) {
  return (
    <div className="overflow-hidden rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="w-40">Prop</TableHead>
            <TableHead>Type</TableHead>
            <TableHead className="w-32">Default</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {part.props.map((prop) => (
            <TableRow key={prop.name} className="align-top">
              <TableCell className="font-mono text-[13px] whitespace-nowrap">
                {prop.name}
                {prop.required && (
                  <Badge variant="outline" className="ml-2 px-1 text-[10px]">
                    required
                  </Badge>
                )}
              </TableCell>
              <TableCell className="whitespace-normal">
                <code className="font-mono text-[13px] break-words text-primary">{cleanType(prop.type)}</code>
                {prop.description && (
                  <p className="mt-1 text-[13px] text-muted-foreground">
                    <RichText text={prop.description} />
                  </p>
                )}
              </TableCell>
              <TableCell className="font-mono text-[13px] text-muted-foreground">
                {prop.default !== null ? prop.default : '—'}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
