import { Alert, AlertDescription, AlertTitle, Tabs, TabsContent, TabsList, TabsTrigger } from '@/index';

import { CodeBlock } from '../components/code-block';
import { Heading, PageHeader, Prose } from '../components/doc-parts';
import { Link } from '../lib/router';

export function GettingStartedPage() {
  const registryUrl = `${window.location.origin}/r/{name}.json`;

  return (
    <article>
      <PageHeader
        title="Getting started"
        description="Install the package, add the styles, and render your first component."
      />

      <Heading id="install">Install</Heading>
      <Tabs defaultValue="npm">
        <TabsList>
          <TabsTrigger value="npm">npm package</TabsTrigger>
          <TabsTrigger value="shadcn">shadcn registry</TabsTrigger>
        </TabsList>
        <TabsContent value="npm" className="space-y-4">
          <CodeBlock
            language="bash"
            code="npm i @vulh/dsys @fortawesome/fontawesome-svg-core @fortawesome/free-solid-svg-icons @fortawesome/react-fontawesome"
          />
          <Prose>
            <p>
              Peer dependencies: <code>react</code> 18 or newer and Font Awesome 6 or 7. Everything else (Radix, cmdk,
              recharts, react-day-picker…) is a regular dependency and installs with the package.
            </p>
          </Prose>
        </TabsContent>
        <TabsContent value="shadcn" className="space-y-4">
          <Prose>
            <p>
              The registry copies component source into your app, like shadcn/ui. Map the <code>@vulh</code> namespace
              in your <code>components.json</code>:
            </p>
          </Prose>
          <CodeBlock language="json" code={JSON.stringify({ registries: { '@vulh': registryUrl } }, null, 2)} />
          <CodeBlock
            language="bash"
            code={
              'npx shadcn@latest add @vulh/theme   # tokens.css + theme.css\nnpx shadcn@latest add @vulh/button @vulh/dialog'
            }
          />
          <Prose>
            <p>
              Internal dependencies (<code>@vulh/utils</code>, <code>@vulh/icon</code>…) and npm packages are installed
              automatically.
            </p>
          </Prose>
        </TabsContent>
      </Tabs>

      <Heading id="styles">Add the styles</Heading>
      <Tabs defaultValue="tailwind">
        <TabsList>
          <TabsTrigger value="tailwind">With Tailwind v4</TabsTrigger>
          <TabsTrigger value="plain">Without Tailwind</TabsTrigger>
        </TabsList>
        <TabsContent value="tailwind" className="space-y-4">
          <CodeBlock
            language="css"
            title="src/index.css"
            code={"@import 'tailwindcss';\n@import '@vulh/dsys/theme.css';"}
          />
          <Prose>
            <p>
              <code>theme.css</code> adds the tokens, the dark variant and the <code>@theme</code> mapping, and tells
              Tailwind to scan the package so only the classes you use are generated. It does not import Tailwind
              itself: your app owns the single Tailwind instance.
            </p>
          </Prose>
        </TabsContent>
        <TabsContent value="plain" className="space-y-4">
          <CodeBlock language="tsx" title="src/main.tsx" code="import '@vulh/dsys/styles.css';" />
          <Prose>
            <p>
              <code>styles.css</code> is precompiled: Tailwind preflight, every component class and the tokens. Simple,
              but larger, and it includes Tailwind&apos;s CSS reset.
            </p>
          </Prose>
        </TabsContent>
      </Tabs>

      <Heading id="usage">Use a component</Heading>
      <CodeBlock
        code={`import { faFloppyDisk } from '@fortawesome/free-solid-svg-icons';
import { Button, Icon, Toaster, toast } from '@vulh/dsys';

export function SaveButton() {
  return (
    <>
      <Button onClick={() => toast.success('Saved')}>
        <Icon icon={faFloppyDisk} /> Save
      </Button>
      <Toaster />
    </>
  );
}`}
      />

      <Heading id="dark-mode">Dark mode</Heading>
      <Prose>
        <p>
          Add the <code>dark</code> class to <code>&lt;html&gt;</code> (or any ancestor). Every token has a dark value,
          so nothing else changes.
        </p>
      </Prose>
      <CodeBlock code={"document.documentElement.classList.toggle('dark', prefersDark);"} />

      <Heading id="theming">Theming</Heading>
      <Prose>
        <p>
          Colors and radius are CSS variables. Override them after the import; see <Link href="/tokens">Tokens</Link>{' '}
          for the full list.
        </p>
      </Prose>
      <CodeBlock
        language="css"
        code={':root {\n  --primary: oklch(0.6 0.2 150); /* green brand */\n  --radius: 0.5rem;\n}'}
      />

      <Heading id="icons">Icons</Heading>
      <Prose>
        <p>
          Every icon is Font Awesome, rendered through <code>&lt;Icon icon=&#123;faX&#125; /&gt;</code>. Icons are
          decorative unless you pass <code>label</code>. Browse them on the <Link href="/icons">Icons</Link> page.
        </p>
      </Prose>

      <Heading id="i18n">Translating labels</Heading>
      <Prose>
        <p>
          Built-in English strings are props with defaults, so you can translate them: <code>closeLabel</code> on
          dialogs, <code>label</code> on pagination and carousel buttons, <code>removeLabel</code> on file items,{' '}
          <code>placeholder</code> / <code>emptyText</code> on the combobox, a date-fns <code>locale</code> on
          calendars.
        </p>
      </Prose>

      <Alert variant="info" className="mt-8">
        <AlertTitle>Next steps</AlertTitle>
        <AlertDescription>Browse the components in the sidebar, or press Ctrl K to search.</AlertDescription>
      </Alert>
    </article>
  );
}
