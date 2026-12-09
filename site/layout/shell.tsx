import { faBars, faCodeBranch, faDesktop, faMoon, faSun } from '@fortawesome/free-solid-svg-icons';
import * as React from 'react';

import {
  Badge,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  Icon,
  ScrollArea,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Toaster,
} from '@/index';

import pkg from '../../package.json';
import { Link, useRouter } from '../lib/router';
import { type Theme, useTheme } from '../lib/theme';
import { Search } from './search';
import { SidebarNav } from './sidebar-nav';
import { TableOfContents } from './toc';

const REPO = 'https://github.com/kOpHAIvU/dsys';

function ThemeMenu() {
  const { theme, setTheme, dark } = useTheme();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon-sm" aria-label="Theme">
          <Icon icon={dark ? faMoon : faSun} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuRadioGroup value={theme} onValueChange={(value) => setTheme(value as Theme)}>
          <DropdownMenuRadioItem value="light">
            <Icon icon={faSun} /> Light
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="dark">
            <Icon icon={faMoon} /> Dark
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="system">
            <Icon icon={faDesktop} /> System
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function MobileNav() {
  const [open, setOpen] = React.useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon-sm" className="lg:hidden" aria-label="Open navigation">
          <Icon icon={faBars} />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-72 p-0">
        <SheetHeader className="border-b">
          <SheetTitle>@vulh/dsys</SheetTitle>
          <SheetDescription className="sr-only">Documentation navigation</SheetDescription>
        </SheetHeader>
        <ScrollArea className="min-h-0 flex-1">
          <SidebarNav className="p-4" onNavigate={() => setOpen(false)} />
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}

export function Shell({ children, wide = false }: { children: React.ReactNode; wide?: boolean }) {
  const { path } = useRouter();
  const { dark } = useTheme();

  return (
    <div className="min-h-svh">
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-background px-3 py-2 focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-screen-2xl items-center gap-3 px-4">
          <MobileNav />
          <Link href="/" className="flex items-center gap-2 font-semibold">
            @vulh/dsys
            <Badge variant="secondary" className="font-mono">
              v{pkg.version}
            </Badge>
          </Link>
          <div className="ml-auto flex items-center gap-1">
            <Search />
            <ThemeMenu />
            <Button variant="ghost" size="icon-sm" asChild>
              <a href={REPO} target="_blank" rel="noreferrer" aria-label="Source on GitHub">
                <Icon icon={faCodeBranch} />
              </a>
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-screen-2xl">
        <aside className="sticky top-14 hidden h-[calc(100svh-3.5rem)] w-60 shrink-0 border-r lg:block">
          <ScrollArea className="h-full">
            <SidebarNav className="p-4" />
          </ScrollArea>
        </aside>

        <main id="main" key={path} className="min-w-0 flex-1 px-4 py-8 sm:px-8 lg:px-12">
          <div className={wide ? 'mx-auto max-w-6xl' : 'mx-auto max-w-3xl'}>{children}</div>
        </main>

        {!wide && (
          <aside className="sticky top-14 hidden h-[calc(100svh-3.5rem)] w-56 shrink-0 overflow-y-auto py-8 pr-4 xl:block">
            <TableOfContents />
          </aside>
        )}
      </div>
      <Toaster theme={dark ? 'dark' : 'light'} />
    </div>
  );
}
