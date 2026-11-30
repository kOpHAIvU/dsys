import { vi } from 'date-fns/locale';
import { useState } from 'react';

import { DatePicker, type DateRange, DateRangePicker, Field, FieldDescription, FieldLabel } from '@/index';

/** Single date
 * Closes after a pick. */
export function Single() {
  const [date, setDate] = useState<Date | undefined>();
  return <DatePicker aria-label="Due date" value={date} onValueChange={setDate} />;
}

/** Range
 * Two months side by side. */
export function Range() {
  const [range, setRange] = useState<DateRange | undefined>();
  return <DateRangePicker aria-label="Reporting period" value={range} onValueChange={setRange} />;
}

/** Future dates only, in a field
 * `disabledDays` blocks past days; `format` changes the label. */
export function FutureOnly() {
  return (
    <Field className="w-auto">
      <FieldLabel htmlFor="dp-expiry">Link expires</FieldLabel>
      <DatePicker id="dp-expiry" format="dd/MM/yyyy" disabledDays={{ before: new Date() }} />
      <FieldDescription>Signers cannot open the link after this date.</FieldDescription>
    </Field>
  );
}

/** Localized
 * A date-fns `locale` translates the label and the calendar. */
export function Localized() {
  return (
    <DatePicker aria-label="Ngày hết hạn" locale={vi} placeholder="Chọn ngày" defaultValue={new Date()} format="PPP" />
  );
}
