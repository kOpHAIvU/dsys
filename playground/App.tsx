import {
  faArrowRight,
  faEllipsis,
  faFloppyDisk,
  faMoon,
  faPlus,
  faRightFromBracket,
  faSun,
  faTrashCan,
  faUser,
} from '@fortawesome/free-solid-svg-icons';
import { ReactNode, useEffect, useState } from 'react';

import {
  Alert,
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
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
  Heading,
  Icon,
  Input,
  Label,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Progress,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Skeleton,
  Slider,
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
  Toaster,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/index';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">{title}</h2>
      <div className="flex flex-wrap items-start gap-3">{children}</div>
    </section>
  );
}

const DOCUMENTS = [
  { name: 'Contract.pdf', owner: 'You', status: 'Signed' },
  { name: 'Invoice-0042.pdf', owner: 'Linh', status: 'Pending' },
  { name: 'Roadmap.pdf', owner: 'Minh', status: 'Draft' },
];

export function App() {
  const [dark, setDark] = useState(false);
  const [progress, setProgress] = useState(35);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  return (
    <div className="mx-auto max-w-5xl space-y-10 p-8">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">@vulh/dsys</h1>
          <p className="text-sm text-muted-foreground">shadcn/ui + Tailwind v4 + Font Awesome</p>
        </div>
        <Button variant="outline" size="icon" aria-label="Toggle theme" onClick={() => setDark((d) => !d)}>
          <Icon icon={dark ? faSun : faMoon} />
        </Button>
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
            <AvatarImage src="https://i.pravatar.cc/64?img=12" alt="User" />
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

      <Section title="Slider">
        <div className="w-full max-w-md space-y-4">
          <Slider defaultValue={[40]} aria-label="Single" />
          <Slider defaultValue={[20, 80]} aria-label="Range" />
          <Slider defaultValue={[60]} disabled aria-label="Disabled" />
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

      <Toaster richColors={false} />
    </div>
  );
}
