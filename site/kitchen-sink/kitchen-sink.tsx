import {
  faArrowRight,
  faEllipsis,
  faFloppyDisk,
  faInbox,
  faPlus,
  faRightFromBracket,
  faTrashCan,
  faUser,
} from '@fortawesome/free-solid-svg-icons';
import { useState } from 'react';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Alert,
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  AspectRatio,
  AlertDescription,
  AlertTitle,
  Avatar,
  AvatarFallback,
  AvatarImage,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  Heading,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  Icon,
  Input,
  Kbd,
  KbdGroup,
  Label,
  Modal,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Progress,
  ScrollArea,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Skeleton,
  Spinner,
  Switch,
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
  Text,
  Textarea,
  toast,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/index';

import { DataDemo } from './data-demo';
import { FormsDemo } from './forms-demo';
import { NavigationDemo } from './navigation-demo';
import { Section } from './section';

const DOCUMENTS = [
  { name: 'Contract.pdf', owner: 'You', status: 'Signed' },
  { name: 'Invoice-0042.pdf', owner: 'Gia Bao', status: 'Pending' },
  { name: 'Roadmap.pdf', owner: 'Pepe', status: 'Draft' },
];

/** Every component on one page: quick visual regression check in light and dark. */
export function KitchenSink() {
  const [progress, setProgress] = useState(35);
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-3xl font-medium tracking-tight">Kitchen sink</h1>
        <p className="mt-2 text-muted-foreground">Every component on one page. Toggle the theme to check dark mode.</p>
      </header>

      <Section title="Button">
        <Button>
          <Icon icon={faPlus} /> Create
        </Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">
          <Icon icon={faTrashCan} /> Delete
        </Button>
        <Button variant="link">
          Link <Icon icon={faArrowRight} />
        </Button>
        <Button loading>Saving</Button>
        <Button size="sm">Small</Button>
        <Button size="lg">Large</Button>
      </Section>

      <Section title="Badge">
        <Badge>Default</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="outline">Outline</Badge>
        <Badge variant="success">Success</Badge>
        <Badge variant="warning">Warning</Badge>
        <Badge variant="info">Info</Badge>
        <Badge variant="destructive">Destructive</Badge>
      </Section>

      <Section title="Alert">
        <div className="grid w-full gap-3 md:grid-cols-2">
          <Alert variant="info">
            <AlertTitle>Heads up</AlertTitle>
            <AlertDescription>New annotations were synced from a collaborator.</AlertDescription>
          </Alert>
          <Alert variant="success">
            <AlertTitle>Uploaded</AlertTitle>
            <AlertDescription>Contract.pdf is ready.</AlertDescription>
          </Alert>
          <Alert variant="warning">
            <AlertTitle>Storage almost full</AlertTitle>
            <AlertDescription>You have used 90% of 1 GB.</AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <AlertTitle>Upload failed</AlertTitle>
            <AlertDescription>Files must be PDF and under 20 MB.</AlertDescription>
          </Alert>
        </div>
      </Section>

      <Section title="Form controls">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Sign in</CardTitle>
            <CardDescription>Use your email and password.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="you@example.com" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" aria-invalid placeholder="••••••••" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="note">Note</Label>
              <Textarea id="note" placeholder="Optional" />
            </div>
            <div className="grid gap-2">
              <Label>Role</Label>
              <Select defaultValue="viewer">
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="owner">Owner</SelectItem>
                  <SelectItem value="editor">Editor</SelectItem>
                  <SelectItem value="viewer">Viewer</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="terms" defaultChecked />
              <Label htmlFor="terms">Accept terms</Label>
            </div>
            <div className="flex items-center gap-2">
              <Switch id="notify" />
              <Label htmlFor="notify">Email notifications</Label>
            </div>
          </CardContent>
          <CardFooter className="justify-end gap-2">
            <Button variant="outline">Cancel</Button>
            <Button onClick={() => toast.success('Signed in')}>Continue</Button>
          </CardFooter>
        </Card>
      </Section>

      <Section title="Overlays">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Open dialog</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Share “Contract.pdf”</DialogTitle>
              <DialogDescription>Anyone with the link can view this document.</DialogDescription>
            </DialogHeader>
            <Input readOnly value="https://example.com/file/42?shared=abc" />
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button onClick={() => toast('Link copied')}>Copy link</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon" aria-label="Open menu">
              <Icon icon={faEllipsis} />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-48">
            <DropdownMenuLabel>My account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <Icon icon={faUser} /> Profile
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Icon icon={faFloppyDisk} /> Save <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              <Icon icon={faRightFromBracket} /> Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">Popover</Button>
          </PopoverTrigger>
          <PopoverContent className="text-sm">Popovers hold rich, interactive content.</PopoverContent>
        </Popover>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="outline">Hover me</Button>
          </TooltipTrigger>
          <TooltipContent>Tooltips explain icons and actions.</TooltipContent>
        </Tooltip>

        <Button variant="outline" onClick={() => toast.error('Could not save annotations')}>
          Error toast
        </Button>
      </Section>

      <Section title="Modal & dialog sizes">
        <Modal
          trigger={<Button variant="outline">One-line modal</Button>}
          title="Rename document"
          description="The new name is visible to everyone with access."
          footer={<Button onClick={() => toast.success('Renamed')}>Save</Button>}
        >
          <div className="grid gap-2">
            <Label htmlFor="rename">Name</Label>
            <Input id="rename" defaultValue="Contract.pdf" />
          </div>
        </Modal>
        {(['sm', 'md', 'lg', 'xl', 'full'] as const).map((size) => (
          <Modal
            key={size}
            size={size}
            trigger={<Button variant="ghost">Size {size}</Button>}
            title={`Size: ${size}`}
            description="Long content scrolls inside the body."
          >
            {Array.from({ length: 30 }, (_, i) => (
              <p key={i} className="py-1">
                Paragraph {i + 1}
              </p>
            ))}
          </Modal>
        ))}
        <Button variant="secondary" onClick={() => setModalOpen(true)}>
          Controlled modal
        </Button>
        <Modal
          open={modalOpen}
          onOpenChange={setModalOpen}
          title="Controlled"
          hideHeader
          footer={<Button onClick={() => setModalOpen(false)}>Done</Button>}
        >
          Header hidden visually, still announced to screen readers.
        </Modal>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive">
              <Icon icon={faTrashCan} /> Delete file
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete “Contract.pdf”?</AlertDialogTitle>
              <AlertDialogDescription>This permanently removes the file and its signatures.</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction variant="destructive" onClick={() => toast('Deleted')}>
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </Section>

      <Section title="Sheet & drawer">
        {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
          <Sheet key={side}>
            <SheetTrigger asChild>
              <Button variant="outline">Sheet {side}</Button>
            </SheetTrigger>
            <SheetContent side={side}>
              <SheetHeader>
                <SheetTitle>Filters</SheetTitle>
                <SheetDescription>Narrow the document list.</SheetDescription>
              </SheetHeader>
              <div className="flex items-center gap-2 px-4">
                <Checkbox id={`signed-${side}`} />
                <Label htmlFor={`signed-${side}`}>Signed only</Label>
              </div>
              <SheetFooter>
                <Button>Apply</Button>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        ))}
        <Drawer>
          <DrawerTrigger asChild>
            <Button variant="outline">Drawer</Button>
          </DrawerTrigger>
          <DrawerContent>
            <div className="mx-auto w-full max-w-sm">
              <DrawerHeader>
                <DrawerTitle>Share document</DrawerTitle>
                <DrawerDescription>Drag down or press Esc to close.</DrawerDescription>
              </DrawerHeader>
              <DrawerFooter>
                <Button onClick={() => toast('Link copied')}>Copy link</Button>
                <DrawerClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DrawerClose>
              </DrawerFooter>
            </div>
          </DrawerContent>
        </Drawer>
      </Section>

      <Section title="Hover card & context menu">
        <HoverCard>
          <HoverCardTrigger asChild>
            <Button variant="link">@vulh</Button>
          </HoverCardTrigger>
          <HoverCardContent className="flex gap-3">
            <Avatar>
              <AvatarFallback>VL</AvatarFallback>
            </Avatar>
            <div className="space-y-1 text-sm">
              <p className="font-semibold">@vulh</p>
              <p className="text-muted-foreground">Maintainer of the dsys design system.</p>
            </div>
          </HoverCardContent>
        </HoverCard>
        <ContextMenu>
          <ContextMenuTrigger className="flex h-24 w-64 items-center justify-center rounded-md border border-dashed text-sm text-muted-foreground">
            Right click here
          </ContextMenuTrigger>
          <ContextMenuContent className="w-52">
            <ContextMenuItem>
              Copy <ContextMenuShortcut>⌘C</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem>
              Rename <ContextMenuShortcut>F2</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuSeparator />
            <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      </Section>

      <Section title="Accordion, collapsible & scroll area">
        <Accordion type="single" collapsible className="w-full max-w-md">
          <AccordionItem value="install">
            <AccordionTrigger>How do I install dsys?</AccordionTrigger>
            <AccordionContent>npm install @vulh/dsys, then import the styles.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="icons">
            <AccordionTrigger>Which icons does it use?</AccordionTrigger>
            <AccordionContent>Font Awesome, through the Icon component.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="disabled" disabled>
            <AccordionTrigger>Disabled item</AccordionTrigger>
            <AccordionContent>Hidden.</AccordionContent>
          </AccordionItem>
        </Accordion>
        <Collapsible className="w-full max-w-md space-y-2">
          <CollapsibleTrigger asChild>
            <Button variant="ghost" size="sm">
              Toggle details
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="rounded-md border p-3 text-sm">
            Collapsible content animates its height.
          </CollapsibleContent>
        </Collapsible>
        <ScrollArea className="h-40 w-48 rounded-md border">
          <div className="p-3 text-sm">
            {Array.from({ length: 25 }, (_, i) => (
              <p key={i} className="py-0.5">
                v0.{i + 1}.0
              </p>
            ))}
          </div>
        </ScrollArea>
        <div className="w-64">
          <AspectRatio ratio={16 / 9} className="rounded-md bg-muted" />
        </div>
      </Section>

      <Section title="Empty & kbd">
        <Empty className="w-full max-w-md border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Icon icon={faInbox} />
            </EmptyMedia>
            <EmptyTitle>No documents yet</EmptyTitle>
            <EmptyDescription>Upload a PDF to start signing.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button>
              <Icon icon={faPlus} /> Upload
            </Button>
          </EmptyContent>
        </Empty>
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          Search
          <KbdGroup>
            <Kbd>Ctrl</Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
        </p>
      </Section>

      <Section title="Tabs">
        <Tabs defaultValue="recent" className="w-full max-w-md">
          <TabsList>
            <TabsTrigger value="recent">Recent</TabsTrigger>
            <TabsTrigger value="shared">Shared</TabsTrigger>
          </TabsList>
          <TabsContent value="recent" className="text-sm text-muted-foreground">
            Documents you opened recently.
          </TabsContent>
          <TabsContent value="shared" className="text-sm text-muted-foreground">
            Documents others shared with you.
          </TabsContent>
        </Tabs>
      </Section>

      <Section title="Table">
        <Card className="w-full py-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>File</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {DOCUMENTS.map((doc) => (
                <TableRow key={doc.name}>
                  <TableCell className="font-medium">{doc.name}</TableCell>
                  <TableCell>{doc.owner}</TableCell>
                  <TableCell>
                    <Badge variant={doc.status === 'Signed' ? 'success' : 'secondary'}>{doc.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </Section>

      <Section title="Feedback & display">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage src="/avatars/vu-le.svg" alt="Vu Le" />
            <AvatarFallback>VL</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback />
          </Avatar>
          <Spinner />
          <Separator orientation="vertical" className="h-6" />
          <Spinner size="lg" className="text-primary" />
        </div>
        <div className="w-full max-w-md space-y-2">
          <Progress value={progress} />
          <Button size="xs" variant="outline" onClick={() => setProgress((p) => (p >= 100 ? 0 : p + 15))}>
            Advance
          </Button>
        </div>
        <div className="flex w-full max-w-md items-center gap-3">
          <Skeleton className="size-10 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </div>
      </Section>

      <Section title="Typography">
        <div className="w-full space-y-2">
          <Heading level={1}>Heading level 1</Heading>
          <Heading level={2}>Heading level 2</Heading>
          <Heading level={3}>Heading level 3</Heading>
          <Heading level={2} size="sm">
            Level 2, size sm
          </Heading>
          <Text>Default body text.</Text>
          <Text variant="muted" size="xs">
            Muted, extra small.
          </Text>
          <Text variant="destructive" weight="medium">
            Destructive, medium weight.
          </Text>
          <Text variant="success" asChild>
            <span>Inline success span via asChild.</span>
          </Text>
        </div>
      </Section>

      <FormsDemo />
      <NavigationDemo />
      <DataDemo />
    </div>
  );
}
