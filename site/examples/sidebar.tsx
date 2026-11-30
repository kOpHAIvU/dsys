import {
  faChevronRight,
  faFileLines,
  faGear,
  faHouse,
  faInbox,
  faPenNib,
  faPlus,
} from '@fortawesome/free-solid-svg-icons';

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Icon,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from '@/index';

/** Icon-collapsible app shell
 * `collapsible="icon"` shrinks to icons with tooltips. The demo box keeps the fixed sidebar inside the page. */
export function AppShell() {
  return (
    <div className="relative h-96 w-full overflow-hidden rounded-lg border [&_[data-slot=sidebar-container]]:absolute">
      <SidebarProvider className="min-h-full" keyboardShortcut={null}>
        <Sidebar collapsible="icon">
          <SidebarHeader>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton size="lg">
                  <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
                    <Icon icon={faPenNib} />
                  </span>
                  <span className="font-semibold">dsys Sign</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Workspace</SidebarGroupLabel>
              <SidebarGroupAction aria-label="New document">
                <Icon icon={faPlus} />
              </SidebarGroupAction>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton isActive tooltip="Home">
                      <Icon icon={faHouse} />
                      <span>Home</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton tooltip="Inbox">
                      <Icon icon={faInbox} />
                      <span>Inbox</span>
                    </SidebarMenuButton>
                    <SidebarMenuBadge>12</SidebarMenuBadge>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton tooltip="Documents">
                      <Icon icon={faFileLines} />
                      <span>Documents</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Settings">
                  <Icon icon={faGear} />
                  <span>Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
          <SidebarRail />
        </Sidebar>
        <SidebarInset>
          <header className="flex h-12 items-center gap-2 border-b px-3">
            <SidebarTrigger />
            <span className="text-sm font-medium">Home</span>
          </header>
          <p className="p-4 text-sm text-muted-foreground">Toggle with the trigger or click the rail.</p>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}

/** Nested menu
 * Collapsible sub-menus with `SidebarMenuSub`. */
export function NestedMenu() {
  return (
    <div className="relative h-80 w-full overflow-hidden rounded-lg border [&_[data-slot=sidebar-container]]:absolute">
      <SidebarProvider className="min-h-full" keyboardShortcut={null}>
        <Sidebar collapsible="none" className="border-r">
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Documents</SidebarGroupLabel>
              <SidebarMenu>
                <Collapsible defaultOpen className="group/collapsible">
                  <SidebarMenuItem>
                    <CollapsibleTrigger asChild>
                      <SidebarMenuButton>
                        <Icon icon={faFileLines} />
                        <span>Contracts</span>
                        <Icon
                          icon={faChevronRight}
                          size="xs"
                          className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90"
                        />
                      </SidebarMenuButton>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <SidebarMenuSub>
                        {['Clients', 'Vendors', 'Employees'].map((folder, i) => (
                          <SidebarMenuSubItem key={folder}>
                            <SidebarMenuSubButton href={`#${folder}`} isActive={i === 0}>
                              {folder}
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        ))}
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </SidebarMenuItem>
                </Collapsible>
              </SidebarMenu>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        <SidebarInset>
          <p className="p-4 text-sm text-muted-foreground">
            <code>collapsible=&quot;none&quot;</code> renders a static sidebar.
          </p>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}

/** Floating, on the right
 * `variant="floating"` and `side="right"`. */
export function FloatingRight() {
  return (
    <div className="relative h-72 w-full overflow-hidden rounded-lg border [&_[data-slot=sidebar-container]]:absolute">
      <SidebarProvider className="min-h-full" keyboardShortcut={null}>
        <SidebarInset>
          <header className="flex h-12 items-center justify-between border-b px-3">
            <span className="text-sm font-medium">Contract.pdf</span>
            <SidebarTrigger label="Toggle details" />
          </header>
        </SidebarInset>
        <Sidebar side="right" variant="floating">
          <SidebarHeader className="text-sm font-medium">Details</SidebarHeader>
          <SidebarContent className="px-2 text-sm text-muted-foreground">
            4 pages · 2 of 3 signed · sent Nov 28
          </SidebarContent>
        </Sidebar>
      </SidebarProvider>
    </div>
  );
}
