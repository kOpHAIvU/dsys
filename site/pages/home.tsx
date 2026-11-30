import { faArrowRight, faCube, faKeyboard, faMoon, faPalette } from '@fortawesome/free-solid-svg-icons';

import { Badge, Button, Card, CardDescription, CardHeader, CardTitle, Icon } from '@/index';

import { CodeBlock } from '../components/code-block';
import { Heading } from '../components/doc-parts';
import { CATEGORIES, COMPONENT_LIST } from '../data/components';
import { Link } from '../lib/router';

const FEATURES = [
  {
    icon: faCube,
    title: 'Two ways to ship',
    text: 'Import from the npm package, or copy the source with the shadcn CLI and own it.',
  },
  {
    icon: faKeyboard,
    title: 'Accessible',
    text: 'Radix primitives, keyboard support, focus rings and translatable labels.',
  },
  { icon: faPalette, title: 'Token based', text: 'Every color is a CSS variable. Re-brand by editing one file.' },
  {
    icon: faMoon,
    title: 'Dark mode',
    text: 'Light and dark values for every token. Add the dark class and you are done.',
  },
];

export function HomePage() {
  return (
    <div className="space-y-12">
      <section className="space-y-5 pt-4">
        <Badge variant="secondary">{COMPONENT_LIST.length} components</Badge>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">@vulh/dsys</h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          React components in the shadcn/ui style, built on Radix UI, styled with Tailwind CSS v4 and Font Awesome
          icons. Use them from npm or copy them into your app.
        </p>
        <div className="flex flex-wrap gap-2">
          <Button asChild>
            <Link href="/getting-started">
              Get started <Icon icon={faArrowRight} />
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/components/button">Browse components</Link>
          </Button>
        </div>
        <CodeBlock code="npm i @vulh/dsys" language="bash" className="max-w-md" />
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        {FEATURES.map((feature) => (
          <div key={feature.title} className="flex gap-3 rounded-lg border p-4">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground">
              <Icon icon={feature.icon} />
            </span>
            <div>
              <p className="font-medium">{feature.title}</p>
              <p className="text-sm text-muted-foreground">{feature.text}</p>
            </div>
          </div>
        ))}
      </section>

      <section>
        <Heading id="components">Components</Heading>
        <div className="space-y-8">
          {CATEGORIES.map((category) => {
            const items = COMPONENT_LIST.filter((component) => component.category === category);
            if (!items.length) return null;
            return (
              <div key={category} className="space-y-3">
                <h3 className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">
                  {category} <span className="font-normal">({items.length})</span>
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {items.map((component) => (
                    <Link
                      key={component.name}
                      href={`/components/${component.name}`}
                      className="rounded-lg outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                      <Card className="h-full gap-1 py-4 transition-colors hover:bg-accent/50">
                        <CardHeader className="px-4">
                          <CardTitle className="text-base">{component.title}</CardTitle>
                          <CardDescription className="line-clamp-2">{component.description}</CardDescription>
                        </CardHeader>
                      </Card>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
