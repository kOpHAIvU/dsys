import { addDays } from 'date-fns';
import { vi } from 'date-fns/locale';
import { useState } from 'react';
import type { DateRange } from 'react-day-picker';

import { Calendar } from '@/index';

/** Single date
 * Controlled with `selected` / `onSelect`. */
export function Single() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  return <Calendar mode="single" selected={date} onSelect={setDate} className="rounded-lg border" />;
}

/** Range over two months
 * `mode="range"` with `numberOfMonths={2}`. */
export function Range() {
  const [range, setRange] = useState<DateRange | undefined>({ from: new Date(), to: addDays(new Date(), 6) });
  return (
    <Calendar
      mode="range"
      selected={range}
      onSelect={setRange}
      numberOfMonths={2}
      defaultMonth={range?.from}
      className="rounded-lg border"
    />
  );
}

/** Dropdown caption and disabled days
 * Month/year dropdowns; weekends and past days disabled. */
export function Dropdowns() {
  const [date, setDate] = useState<Date | undefined>();
  return (
    <Calendar
      mode="single"
      selected={date}
      onSelect={setDate}
      captionLayout="dropdown"
      disabled={[{ before: new Date() }, { dayOfWeek: [0, 6] }]}
      className="rounded-lg border"
    />
  );
}

/** Localized
 * Pass a date-fns locale; weeks start on Monday in Vietnamese. */
export function Localized() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  return <Calendar mode="single" locale={vi} selected={date} onSelect={setDate} className="rounded-lg border" />;
}
