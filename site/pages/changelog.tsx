import changelog from '../../CHANGELOG.md?raw';
import { PageHeader, Prose } from '../components/doc-parts';
import { Markdown } from '../lib/markdown';

export function ChangelogPage() {
  return (
    <article>
      <PageHeader title="Changelog" description="What changed in each release." />
      <Prose>
        <Markdown source={changelog} skipTitle />
      </Prose>
    </article>
  );
}
