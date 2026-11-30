import { faArrowDown, faArrowUp, faArrowsUpDown, faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { useEffect, useMemo, useState } from 'react';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, XAxis } from 'recharts';

import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  Checkbox,
  FilePicker,
  FilePickerDropzone,
  FilePickerItem,
  FilePickerList,
  type FileRejection,
  Icon,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  toast,
} from '@/index';

import { Section } from './section';

// ---------------------------------------------------------------- charts

const SIGNATURES = [
  { month: 'Jun', sent: 186, signed: 80 },
  { month: 'Jul', sent: 305, signed: 200 },
  { month: 'Aug', sent: 237, signed: 120 },
  { month: 'Sep', sent: 273, signed: 190 },
  { month: 'Oct', sent: 209, signed: 130 },
  { month: 'Nov', sent: 314, signed: 240 },
];

const signaturesConfig = {
  sent: { label: 'Sent', color: 'var(--chart-1)' },
  signed: { label: 'Signed', color: 'var(--chart-2)' },
} satisfies ChartConfig;

const STATUS = [
  { status: 'signed', count: 275 },
  { status: 'pending', count: 120 },
  { status: 'draft', count: 64 },
  { status: 'declined', count: 18 },
];

const statusConfig = {
  count: { label: 'Documents' },
  signed: { label: 'Signed', color: 'var(--chart-1)' },
  pending: { label: 'Pending', color: 'var(--chart-2)' },
  draft: { label: 'Draft', color: 'var(--chart-3)' },
  declined: { label: 'Declined', color: 'var(--chart-4)' },
} satisfies ChartConfig;

function ChartsDemo() {
  return (
    <div className="grid w-full gap-4 md:grid-cols-3">
      <Card>
        <CardHeader>
          <CardTitle>Signature requests</CardTitle>
          <CardDescription>June – November</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={signaturesConfig}>
            <BarChart accessibilityLayer data={SIGNATURES}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
              <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dashed" />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar dataKey="sent" fill="var(--color-sent)" radius={4} />
              <Bar dataKey="signed" fill="var(--color-signed)" radius={4} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Completion trend</CardTitle>
          <CardDescription>Signed documents per month</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={signaturesConfig}>
            <AreaChart accessibilityLayer data={SIGNATURES} margin={{ left: 12, right: 12 }}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
              <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />
              <Area
                dataKey="signed"
                type="natural"
                fill="var(--color-signed)"
                fillOpacity={0.3}
                stroke="var(--color-signed)"
              />
            </AreaChart>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>By status</CardTitle>
          <CardDescription>All documents</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={statusConfig} className="mx-auto aspect-square max-h-[220px]">
            <PieChart>
              <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel nameKey="status" />} />
              <Pie data={STATUS} dataKey="count" nameKey="status" innerRadius={50}>
                {STATUS.map((entry) => (
                  <Cell key={entry.status} fill={`var(--color-${entry.status})`} />
                ))}
              </Pie>
              <ChartLegend content={<ChartLegendContent nameKey="status" />} />
            </PieChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}

// ---------------------------------------------------------------- file picker

const REASONS: Record<FileRejection['reason'], string> = {
  type: 'is not a PDF or image',
  size: 'is larger than 5 MB',
  count: 'exceeds the 5-file limit',
};

function FilePickerDemo() {
  const [files, setFiles] = useState<File[]>([]);
  const [progress, setProgress] = useState<Map<File, number>>(new Map());

  // Simulated upload: every new file climbs to 100% over ~2 s.
  useEffect(() => {
    const timer = window.setInterval(() => {
      setProgress((current) => {
        const next = new Map(current);
        let changed = false;
        for (const file of files) {
          const value = next.get(file) ?? 0;
          if (value < 100) {
            next.set(file, Math.min(100, value + 10));
            changed = true;
          }
        }
        return changed ? next : current;
      });
    }, 200);
    return () => window.clearInterval(timer);
  }, [files]);

  return (
    <div className="grid w-full gap-4 md:grid-cols-2">
      <FilePicker
        multiple
        accept="application/pdf,image/*"
        maxSize={5 * 1024 * 1024}
        maxFiles={5}
        value={files}
        onValueChange={setFiles}
        onReject={(rejections) =>
          rejections.forEach(({ file, reason }) => toast.error(`${file.name} ${REASONS[reason]}`))
        }
      >
        <FilePickerDropzone description="PDF or images, up to 5 MB each, max 5 files" />
        <FilePickerList>
          {(file) => (
            <FilePickerItem
              file={file}
              progress={progress.get(file) ?? 0}
              error={file.name.includes('fail') ? 'Upload failed. Try again.' : undefined}
            />
          )}
        </FilePickerList>
      </FilePicker>
      <FilePicker accept=".pdf" disabled>
        <FilePickerDropzone title="Disabled dropzone" description="Single PDF" />
      </FilePicker>
    </div>
  );
}

// ---------------------------------------------------------------- data table

type Doc = { id: number; name: string; owner: string; status: 'Signed' | 'Pending' | 'Draft'; size: number };
type SortKey = 'name' | 'owner' | 'status' | 'size';

const OWNERS = ['Vu Le', 'KoPhaiVu', 'Gia Bao', 'Pepe'];
const STATUSES: Doc['status'][] = ['Signed', 'Pending', 'Draft'];
const DOCS: Doc[] = Array.from({ length: 23 }, (_, i) => ({
  id: i + 1,
  name: `${['Contract', 'Invoice', 'NDA', 'Offer', 'Lease'][i % 5]}-${String(1000 + i * 7)}.pdf`,
  owner: OWNERS[(i * 3) % OWNERS.length],
  status: STATUSES[i % 3],
  size: 120 + ((i * 97) % 900),
}));
const PAGE_SIZE = 6;
const STATUS_VARIANT = { Signed: 'success', Pending: 'warning', Draft: 'secondary' } as const;

function DataTableDemo() {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<{ key: SortKey; dir: 'asc' | 'desc' }>({ key: 'name', dir: 'asc' });
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Set<number>>(new Set());

  const rows = useMemo(() => {
    const filtered = DOCS.filter((doc) =>
      `${doc.name} ${doc.owner} ${doc.status}`.toLowerCase().includes(query.toLowerCase()),
    );
    return filtered.sort((a, b) => {
      const order = a[sort.key] < b[sort.key] ? -1 : a[sort.key] > b[sort.key] ? 1 : 0;
      return sort.dir === 'asc' ? order : -order;
    });
  }, [query, sort]);

  const pageCount = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const current = Math.min(page, pageCount);
  const visible = rows.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const allVisibleSelected = visible.length > 0 && visible.every((row) => selected.has(row.id));
  const someVisibleSelected = visible.some((row) => selected.has(row.id));

  const toggleSort = (key: SortKey) =>
    setSort((s) => ({ key, dir: s.key === key && s.dir === 'asc' ? 'desc' : 'asc' }));

  const sortHeader = (key: SortKey, label: string, className?: string) => (
    <TableHead
      className={className}
      aria-sort={sort.key === key ? (sort.dir === 'asc' ? 'ascending' : 'descending') : 'none'}
    >
      <Button variant="ghost" size="xs" className="-ml-2" onClick={() => toggleSort(key)}>
        {label}
        <Icon
          icon={sort.key !== key ? faArrowsUpDown : sort.dir === 'asc' ? faArrowUp : faArrowDown}
          size="xs"
          className={sort.key === key ? undefined : 'opacity-40'}
        />
      </Button>
    </TableHead>
  );

  return (
    <div className="w-full space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <InputGroup className="max-w-xs">
          <InputGroupAddon>
            <Icon icon={faMagnifyingGlass} />
          </InputGroupAddon>
          <InputGroupInput
            placeholder="Filter documents…"
            aria-label="Filter documents"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
          />
        </InputGroup>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          {selected.size} of {DOCS.length} selected
          <Button
            size="sm"
            variant="destructive"
            disabled={selected.size === 0}
            onClick={() => {
              toast(`Deleted ${selected.size} documents`);
              setSelected(new Set());
            }}
          >
            Delete
          </Button>
        </div>
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-10">
                <Checkbox
                  aria-label="Select all on this page"
                  checked={allVisibleSelected ? true : someVisibleSelected ? 'indeterminate' : false}
                  onCheckedChange={(checked) =>
                    setSelected((s) => {
                      const next = new Set(s);
                      visible.forEach((row) => (checked ? next.add(row.id) : next.delete(row.id)));
                      return next;
                    })
                  }
                />
              </TableHead>
              {sortHeader('name', 'Name')}
              {sortHeader('owner', 'Owner')}
              {sortHeader('status', 'Status')}
              {sortHeader('size', 'Size', 'text-right')}
            </TableRow>
          </TableHeader>
          <TableBody>
            {visible.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                  No documents match “{query}”.
                </TableCell>
              </TableRow>
            ) : (
              visible.map((doc) => (
                <TableRow key={doc.id} data-state={selected.has(doc.id) ? 'selected' : undefined}>
                  <TableCell>
                    <Checkbox
                      aria-label={`Select ${doc.name}`}
                      checked={selected.has(doc.id)}
                      onCheckedChange={(checked) =>
                        setSelected((s) => {
                          const next = new Set(s);
                          if (checked) next.add(doc.id);
                          else next.delete(doc.id);
                          return next;
                        })
                      }
                    />
                  </TableCell>
                  <TableCell className="font-medium">{doc.name}</TableCell>
                  <TableCell>{doc.owner}</TableCell>
                  <TableCell>
                    <Badge variant={STATUS_VARIANT[doc.status]}>{doc.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right tabular-nums">{doc.size} KB</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm text-muted-foreground">
          Page {current} of {pageCount} · {rows.length} documents
        </p>
        <Pagination className="mx-0 w-auto">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#table"
                aria-disabled={current === 1}
                className={current === 1 ? 'pointer-events-none opacity-50' : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  setPage(current - 1);
                }}
              />
            </PaginationItem>
            {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
              <PaginationItem key={n}>
                <PaginationLink
                  href={`#page-${n}`}
                  isActive={n === current}
                  onClick={(event) => {
                    event.preventDefault();
                    setPage(n);
                  }}
                >
                  {n}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext
                href="#table"
                aria-disabled={current === pageCount}
                className={current === pageCount ? 'pointer-events-none opacity-50' : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  setPage(current + 1);
                }}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
}

export function DataDemo() {
  return (
    <>
      <Section title="Chart">
        <ChartsDemo />
      </Section>
      <Section title="File picker">
        <FilePickerDemo />
      </Section>
      <Section title="Data table (Table + Pagination + Checkbox)">
        <DataTableDemo />
      </Section>
    </>
  );
}
