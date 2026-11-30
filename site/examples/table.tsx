import { faArrowDown, faArrowUp } from '@fortawesome/free-solid-svg-icons';
import { useMemo, useState } from 'react';

import {
  Badge,
  Button,
  Icon,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/index';

/** Basic
 * Caption, header, body and footer. */
export function Basic() {
  const invoices = [
    { id: 'INV-001', status: 'Paid', amount: 250 },
    { id: 'INV-002', status: 'Pending', amount: 150 },
    { id: 'INV-003', status: 'Paid', amount: 350 },
  ];
  return (
    <Table className="max-w-lg">
      <TableCaption>Recent invoices.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice) => (
          <TableRow key={invoice.id}>
            <TableCell className="font-medium">{invoice.id}</TableCell>
            <TableCell>
              <Badge variant={invoice.status === 'Paid' ? 'success' : 'warning'}>{invoice.status}</Badge>
            </TableCell>
            <TableCell className="text-right tabular-nums">${invoice.amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={2}>Total</TableCell>
          <TableCell className="text-right tabular-nums">$750</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}

/** Sortable column
 * Buttons in headers plus `aria-sort`. See the kitchen sink for a full data table. */
export function Sortable() {
  const [desc, setDesc] = useState(false);
  const rows = useMemo(
    () =>
      [
        { name: 'Contract.pdf', size: 820 },
        { name: 'Invoice.pdf', size: 120 },
        { name: 'NDA.pdf', size: 430 },
      ].sort((a, b) => (desc ? b.size - a.size : a.size - b.size)),
    [desc],
  );
  return (
    <div className="w-full max-w-md rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead className="text-right" aria-sort={desc ? 'descending' : 'ascending'}>
              <Button variant="ghost" size="xs" className="-mr-2" onClick={() => setDesc((d) => !d)}>
                Size <Icon icon={desc ? faArrowDown : faArrowUp} size="xs" />
              </Button>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.name}>
              <TableCell>{row.name}</TableCell>
              <TableCell className="text-right tabular-nums">{row.size} KB</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

/** Selected rows
 * Set `data-state="selected"` on a row to highlight it. */
export function Selected() {
  const [selected, setSelected] = useState('NDA.pdf');
  return (
    <div className="w-full max-w-md rounded-md border">
      <Table aria-label="Documents">
        <TableBody>
          {['Contract.pdf', 'Invoice.pdf', 'NDA.pdf'].map((name) => (
            <TableRow
              key={name}
              data-state={selected === name ? 'selected' : undefined}
              aria-selected={selected === name}
              onClick={() => setSelected(name)}
              className="cursor-pointer"
            >
              <TableCell>{name}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
