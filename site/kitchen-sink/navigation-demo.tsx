import {
  faChevronRight,
  faFileLines,
  faGear,
  faHouse,
  faInbox,
  faPenNib,
  faPlus,
} from '@fortawesome/free-solid-svg-icons';
import { useState } from 'react';
import type { DateRange } from 'react-day-picker';

import {
  Badge,
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  Calendar,
  Card,
  CardContent,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  DatePicker,
  DateRangePicker,
  Icon,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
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
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from '@/index';

import { Section } from './section';

const NAV = [
  { label: 'Home', icon: faHouse, active: true },
  { label: 'Inbox', icon: faInbox, badge: '12' },
  { label: 'Documents', icon: faFileLines },
  { label: 'Signatures', icon: faPenNib },
  { label: 'Settings', icon: faGear },
];

function SidebarDemo() {
  return (
    // The demo sidebar lives in a bordered box; `[&_[data-slot=sidebar-container]]:absolute` keeps it inside.
    <div className="relative h-80 w-full overflow-hidden rounded-lg border [&_[data-slot=sidebar-container]]:absolute">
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
                  {NAV.map((item) => (
                    <SidebarMenuItem key={item.label}>
                      <SidebarMenuButton isActive={item.active} tooltip={item.label}>
                        <Icon icon={item.icon} />
                        <span>{item.label}</span>
                      </SidebarMenuButton>
                      {item.badge && <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>}
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter>
            <p className="px-2 text-xs text-muted-foreground group-data-[collapsible=icon]:hidden">v0.2.0</p>
          </SidebarFooter>
          <SidebarRail />
        </Sidebar>
        <SidebarInset>
          <header className="flex h-12 items-center gap-2 border-b px-3">
            <SidebarTrigger />
            <span className="text-sm font-medium">Home</span>
          </header>
          <div className="p-4 text-sm text-muted-foreground">
            Collapse to icons with the trigger or the rail. On small screens the sidebar becomes a sheet.
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}

export function NavigationDemo() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [range, setRange] = useState<DateRange | undefined>();

  return (
    <>
      <Section title="Breadcrumb & pagination">
        <Breadcrumb className="w-full">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbEllipsis />
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Contracts</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Contract.pdf</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <Pagination className="mx-0 w-auto">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#" />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#">1</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" isActive>
                2
              </PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#">3</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </Section>

      <Section title="Navigation menu & menubar">
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Products</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[360px] gap-1 p-1">
                  <li>
                    <NavigationMenuLink href="#">
                      <span className="font-medium">PDF editor</span>
                      <span className="text-muted-foreground">Edit, annotate and merge.</span>
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink href="#">
                      <span className="font-medium">eSign</span>
                      <span className="text-muted-foreground">Collect legally binding signatures.</span>
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink href="#" className={navigationMenuTriggerStyle()}>
                Pricing
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
        <Menubar>
          <MenubarMenu>
            <MenubarTrigger>File</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>
                New document <MenubarShortcut>⌘N</MenubarShortcut>
              </MenubarItem>
              <MenubarSub>
                <MenubarSubTrigger>Export as</MenubarSubTrigger>
                <MenubarSubContent>
                  <MenubarItem>PDF</MenubarItem>
                  <MenubarItem>Word</MenubarItem>
                </MenubarSubContent>
              </MenubarSub>
              <MenubarSeparator />
              <MenubarItem variant="destructive">Delete</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>View</MenubarTrigger>
            <MenubarContent>
              <MenubarCheckboxItem checked>Show thumbnails</MenubarCheckboxItem>
              <MenubarCheckboxItem>Show comments</MenubarCheckboxItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      </Section>

      <Section title="Sidebar">
        <SidebarDemo />
      </Section>

      <Section title="Item & resizable">
        <ItemGroup className="w-full max-w-md rounded-md border">
          <Item>
            <ItemMedia variant="icon">
              <Icon icon={faFileLines} />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>
                Contract.pdf <Badge variant="success">Signed</Badge>
              </ItemTitle>
              <ItemDescription>Signed by 3 people on Nov 28.</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button size="sm" variant="outline">
                Open
              </Button>
            </ItemActions>
          </Item>
          <ItemSeparator />
          <Item asChild size="sm">
            <a href="#invoice">
              <ItemContent>
                <ItemTitle>Invoice-0042.pdf</ItemTitle>
              </ItemContent>
              <Icon icon={faChevronRight} size="xs" />
            </a>
          </Item>
        </ItemGroup>
        <ResizablePanelGroup direction="horizontal" className="max-w-md rounded-lg border" style={{ height: 160 }}>
          <ResizablePanel defaultSize={35}>
            <div className="flex h-full items-center justify-center text-sm">Pages</div>
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={65}>
            <ResizablePanelGroup direction="vertical">
              <ResizablePanel defaultSize={60}>
                <div className="flex h-full items-center justify-center text-sm">Viewer</div>
              </ResizablePanel>
              <ResizableHandle />
              <ResizablePanel defaultSize={40}>
                <div className="flex h-full items-center justify-center text-sm">Comments</div>
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
        </ResizablePanelGroup>
      </Section>

      <Section title="Carousel">
        <Carousel className="mx-12 w-full max-w-xs" aria-label="Templates">
          <CarouselContent>
            {['NDA', 'Invoice', 'Offer letter', 'Lease'].map((name) => (
              <CarouselItem key={name}>
                <Card>
                  <CardContent className="flex aspect-video items-center justify-center text-lg font-semibold">
                    {name}
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </Section>

      <Section title="Calendar & date pickers">
        <Calendar mode="single" selected={date} onSelect={setDate} className="rounded-md border" />
        <Calendar mode="range" captionLayout="dropdown" className="rounded-md border" />
        <div className="flex flex-col gap-3">
          <DatePicker aria-label="Due date" />
          <DatePicker aria-label="Future only" disabledDays={{ before: new Date() }} placeholder="Future dates only" />
          <DateRangePicker aria-label="Period" value={range} onValueChange={setRange} />
          <DatePicker aria-label="Disabled" disabled />
        </div>
      </Section>
    </>
  );
}
