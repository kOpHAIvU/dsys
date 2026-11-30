import * as React from 'react';

import { Shell } from './layout/shell';
import { RouterProvider, useRouter } from './lib/router';
import { ThemeProvider } from './lib/theme';
import { ChangelogPage } from './pages/changelog';
import { ComponentPage } from './pages/component-page';
import { GettingStartedPage } from './pages/getting-started';
import { HomePage } from './pages/home';
import { NotFound } from './pages/not-found';
import { TokensPage } from './pages/tokens';

const IconsPage = React.lazy(() => import('./pages/icons').then((m) => ({ default: m.IconsPage })));
const KitchenSink = React.lazy(() => import('./kitchen-sink/kitchen-sink').then((m) => ({ default: m.KitchenSink })));

const TITLE = '@vulh/dsys';

function Routes() {
  const { path } = useRouter();
  const component = path.match(/^\/components\/([\w-]+)$/)?.[1];

  let page: React.ReactNode;
  let title = 'Docs';
  let wide = false;

  if (component) {
    page = <ComponentPage name={component} />;
    title = component;
  } else if (path === '/') {
    page = <HomePage />;
    title = 'Introduction';
  } else if (path === '/getting-started') {
    page = <GettingStartedPage />;
    title = 'Getting started';
  } else if (path === '/tokens') {
    page = <TokensPage />;
    title = 'Tokens';
  } else if (path === '/icons') {
    page = <IconsPage />;
    title = 'Icons';
    wide = true;
  } else if (path === '/kitchen-sink') {
    page = <KitchenSink />;
    title = 'Kitchen sink';
    wide = true;
  } else if (path === '/changelog') {
    page = <ChangelogPage />;
    title = 'Changelog';
  } else {
    page = <NotFound />;
    title = 'Not found';
  }

  React.useEffect(() => {
    document.title = `${title} · ${TITLE}`;
  }, [title]);

  return (
    <Shell wide={wide}>
      <React.Suspense fallback={<p className="text-sm text-muted-foreground">Loading…</p>}>{page}</React.Suspense>
    </Shell>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <RouterProvider>
        <Routes />
      </RouterProvider>
    </ThemeProvider>
  );
}
