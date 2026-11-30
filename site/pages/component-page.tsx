import { faArrowLeft, faArrowRight, faArrowUpRightFromSquare, faCode } from '@fortawesome/free-solid-svg-icons';

import {
  Badge,
  Button,
  Icon,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/index';

import { CodeBlock } from '../components/code-block';
import { ExampleBlock, Heading, PageHeader, type PartDoc, PropsTable, Prose, RichText } from '../components/doc-parts';
import { Playground } from '../components/playground';
import { COMPONENT_LIST, getComponent } from '../data/components';
import { PLAYGROUNDS } from '../data/playgrounds';
import PROPS from '../generated/props.json';
import { getExamples } from '../lib/examples';
import { Link } from '../lib/router';
import { NotFound } from './not-found';

const REPO = 'https://github.com/kOpHAIvU/dsys';

type ComponentProps = { exports: string[]; parts: PartDoc[] };
const props = PROPS as Record<string, ComponentProps>;

const isComponentName = (name: string) => /^[A-Z]/.test(name);

export function ComponentPage({ name }: { name: string }) {
  const entry = getComponent(name);
  if (!entry) return <NotFound />;

  const api = props[name] ?? { exports: [], parts: [] };
  const examples = getExamples(name);
  const playground = PLAYGROUNDS[name];
  const index = COMPONENT_LIST.findIndex((component) => component.name === name);
  const previous = COMPONENT_LIST[index - 1];
  const next = COMPONENT_LIST[index + 1];

  const documented = api.parts.filter((part) => part.props.length > 0);
  const otherParts = api.exports.filter(
    (exported) => isComponentName(exported) && !documented.some((part) => part.name === exported),
  );
  const helpers = api.exports.filter((exported) => !isComponentName(exported));
  const runtimeExports = api.exports.filter(
    (exported) => !/Props$|^[A-Z]\w*(Option|Rejection|Reason|Config|Api|Range)$/.test(exported),
  );
  const extraDeps = entry.dependencies.filter((dep) => !dep.startsWith('@fortawesome') && !dep.startsWith('radix-ui'));

  return (
    <article>
      <PageHeader title={entry.title} description={entry.description}>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">{entry.category}</Badge>
          {entry.upstream && (
            <Button variant="outline" size="xs" asChild>
              <a href={entry.upstream.href} target="_blank" rel="noreferrer">
                {entry.upstream.label}
                <Icon icon={faArrowUpRightFromSquare} size="xs" />
              </a>
            </Button>
          )}
          <Button variant="outline" size="xs" asChild>
            <a href={`${REPO}/blob/main/src/components/ui/${name}.tsx`} target="_blank" rel="noreferrer">
              <Icon icon={faCode} size="xs" /> Source
            </a>
          </Button>
        </div>
      </PageHeader>

      <Heading id="installation">Installation</Heading>
      <Tabs defaultValue="npm">
        <TabsList>
          <TabsTrigger value="npm">npm</TabsTrigger>
          <TabsTrigger value="shadcn">shadcn registry</TabsTrigger>
        </TabsList>
        <TabsContent value="npm" className="space-y-3">
          <CodeBlock code="npm i @vulh/dsys" language="bash" />
          <p className="text-sm text-muted-foreground">
            Every component ships in the package
            {extraDeps.length > 0 && (
              <>
                , including its dependencies (<RichText text={extraDeps.map((dep) => `\`${dep}\``).join(', ')} />)
              </>
            )}
            . See{' '}
            <Link href="/getting-started" className="text-primary underline underline-offset-4">
              Getting started
            </Link>{' '}
            for the CSS setup.
          </p>
        </TabsContent>
        <TabsContent value="shadcn" className="space-y-3">
          <CodeBlock code={`npx shadcn@latest add @vulh/${name}`} language="bash" />
          <p className="text-sm text-muted-foreground">
            Copies the source into your app. Map the <code className="font-mono">@vulh</code> registry in{' '}
            <code className="font-mono">components.json</code> first (see Getting started).
          </p>
        </TabsContent>
      </Tabs>

      <Heading id="usage">Usage</Heading>
      <CodeBlock code={`import { ${runtimeExports.join(', ')} } from '@vulh/dsys';`} />

      {playground && (
        <>
          <Heading id="playground">Playground</Heading>
          <p className="mb-4 text-sm text-muted-foreground">Change the controls; the code below updates with them.</p>
          <Playground def={playground} />
        </>
      )}

      {examples.length > 0 && (
        <>
          <Heading id="examples">Examples</Heading>
          <div className="space-y-10">
            {examples.map((example) => (
              <ExampleBlock key={example.id} example={example} />
            ))}
          </div>
        </>
      )}

      <Heading id="api">API reference</Heading>
      <p className="mb-6 text-sm text-muted-foreground">
        Props this library adds. Each part also accepts the props of the element or{' '}
        {entry.upstream ? (
          <a
            href={entry.upstream.href}
            target="_blank"
            rel="noreferrer"
            className="text-primary underline underline-offset-4"
          >
            {entry.upstream.label}
          </a>
        ) : (
          'HTML element'
        )}{' '}
        part it renders, plus <code className="font-mono">className</code>.
      </p>
      <div className="space-y-8">
        {documented.map((part) => (
          <section key={part.name} className="space-y-3">
            <Heading id={`api-${part.name.toLowerCase()}`} level={3}>
              <code className="font-mono">{part.name}</code>
            </Heading>
            {part.description && (
              <p className="text-sm text-muted-foreground">
                <RichText text={part.description} />
              </p>
            )}
            <PropsTable part={part} />
          </section>
        ))}
        {otherParts.length > 0 && (
          <section className="space-y-2">
            <h3 className="text-lg font-semibold">Other parts</h3>
            <p className="text-sm text-muted-foreground">
              No props of their own; they pass everything to the element they render.
            </p>
            <div className="flex flex-wrap gap-1.5">
              {otherParts.map((part) => (
                <Badge key={part} variant="outline" className="font-mono">
                  {part}
                </Badge>
              ))}
            </div>
          </section>
        )}
        {helpers.length > 0 && (
          <section className="space-y-2">
            <h3 className="text-lg font-semibold">Helpers</h3>
            <div className="flex flex-wrap gap-1.5">
              {helpers.map((helper) => (
                <Badge key={helper} variant="secondary" className="font-mono">
                  {helper}
                </Badge>
              ))}
            </div>
          </section>
        )}
      </div>

      {(entry.keyboard || entry.a11y) && (
        <>
          <Heading id="accessibility">Accessibility</Heading>
          {entry.keyboard && (
            <div className="mb-6 overflow-hidden rounded-lg border">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="w-48">Key</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {entry.keyboard.map(([keys, action]) => (
                    <TableRow key={keys}>
                      <TableCell className="font-mono text-[13px]">{keys}</TableCell>
                      <TableCell className="whitespace-normal">
                        <RichText text={action} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
          {entry.a11y && (
            <Prose>
              <ul>
                {entry.a11y.map((note) => (
                  <li key={note}>
                    <RichText text={note} />
                  </li>
                ))}
              </ul>
            </Prose>
          )}
        </>
      )}

      <nav aria-label="Pagination" className="mt-16 flex justify-between gap-4 border-t pt-6">
        {previous ? (
          <Button variant="outline" asChild>
            <Link href={`/components/${previous.name}`}>
              <Icon icon={faArrowLeft} size="sm" /> {previous.title}
            </Link>
          </Button>
        ) : (
          <span />
        )}
        {next && (
          <Button variant="outline" asChild>
            <Link href={`/components/${next.name}`}>
              {next.title} <Icon icon={faArrowRight} size="sm" />
            </Link>
          </Button>
        )}
      </nav>
    </article>
  );
}
