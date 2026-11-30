import * as React from 'react';

import { CodeBlock } from '../components/code-block';
import { Heading } from '../components/doc-parts';

/** Tiny Markdown renderer for CHANGELOG.md: headings, lists (with wrapped lines), paragraphs, fences, inline code,
 * bold and links. Enough for the files this repo writes; not a general Markdown parser. */

const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^\w]+/g, '-')
    .replace(/^-|-$/g, '');

function inline(text: string, keyPrefix: string): React.ReactNode[] {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    const key = `${keyPrefix}-${i}`;
    if (part.startsWith('`')) return <code key={key}>{part.slice(1, -1)}</code>;
    if (part.startsWith('**')) return <strong key={key}>{part.slice(2, -2)}</strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      return (
        <a key={key} href={link[2]} target={link[2].startsWith('http') ? '_blank' : undefined} rel="noreferrer">
          {link[1]}
        </a>
      );
    }
    return part;
  });
}

export function Markdown({ source, skipTitle = false }: { source: string; skipTitle?: boolean }) {
  const lines = source.replace(/\r\n/g, '\n').split('\n');
  const out: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const key = `md-${i}`;

    if (line.startsWith('```')) {
      const language = line.slice(3).trim() || 'tsx';
      const body: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].startsWith('```')) body.push(lines[i++]);
      i += 1;
      out.push(<CodeBlock key={key} code={body.join('\n')} language={language} />);
      continue;
    }

    const heading = line.match(/^(#{1,3})\s+(.*)$/);
    if (heading) {
      const level = heading[1].length;
      if (level === 1) {
        if (!skipTitle) out.push(<h1 key={key}>{heading[2]}</h1>);
      } else {
        out.push(
          <Heading key={key} id={slug(heading[2])} level={level as 2 | 3}>
            {heading[2]}
          </Heading>,
        );
      }
      i += 1;
      continue;
    }

    if (line.startsWith('- ')) {
      const items: string[] = [];
      while (i < lines.length && (lines[i].startsWith('- ') || /^\s{2,}\S/.test(lines[i]))) {
        if (lines[i].startsWith('- ')) items.push(lines[i].slice(2));
        else items[items.length - 1] += ` ${lines[i].trim()}`;
        i += 1;
      }
      out.push(
        <ul key={key}>
          {items.map((item, j) => (
            <li key={j}>{inline(item, `${key}-${j}`)}</li>
          ))}
        </ul>,
      );
      continue;
    }

    if (line.trim() === '') {
      i += 1;
      continue;
    }

    const paragraph: string[] = [];
    while (i < lines.length && lines[i].trim() !== '' && !/^(#|- |```)/.test(lines[i])) paragraph.push(lines[i++]);
    out.push(<p key={key}>{inline(paragraph.join(' '), key)}</p>);
  }

  return <>{out}</>;
}
