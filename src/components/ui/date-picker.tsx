import { faCalendar } from '@fortawesome/free-solid-svg-icons';
import { format as formatDate, type Locale } from 'date-fns';
import * as React from 'react';
import type { DateRange } from 'react-day-picker';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Icon } from '@/components/ui/icon';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';

type BaseProps = {
  /** Shown on the trigger when nothing is picked. */
  placeholder?: string;
  /** date-fns format string for the trigger label. */
  format?: string;
  /** date-fns locale, used for the label and the calendar. */
  locale?: Locale;
  disabled?: boolean;
  /** Days that cannot be picked, e.g. `{ before: new Date() }`. */
  disabledDays?: React.ComponentProps<typeof Calendar>['disabled'];
  id?: string;
  className?: string;
  'aria-label'?: string;
  'aria-invalid'?: boolean;
};

const TRIGGER_CLASS =
  'w-[240px] justify-start px-3 text-left font-normal data-[empty=true]:text-muted-foreground aria-invalid:border-destructive';

/** Single-date picker: a button that opens a Calendar in a Popover. */
function DatePicker({
  value: valueProp,
  defaultValue,
  onValueChange,
  placeholder = 'Pick a date',
  format = 'PPP',
  locale,
  disabled,
  disabledDays,
  id,
  className,
  ...aria
}: BaseProps & {
  value?: Date;
  defaultValue?: Date;
  onValueChange?: (date: Date | undefined) => void;
}) {
  const [open, setOpen] = React.useState(false);
  const [uncontrolled, setUncontrolled] = React.useState<Date | undefined>(defaultValue);
  const value = valueProp !== undefined ? valueProp : uncontrolled;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          id={id}
          variant="outline"
          disabled={disabled}
          data-slot="date-picker-trigger"
          data-empty={!value}
          className={cn(TRIGGER_CLASS, className)}
          {...aria}
        >
          <Icon icon={faCalendar} size="sm" className="text-muted-foreground" />
          {value ? formatDate(value, format, { locale }) : <span>{placeholder}</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent data-slot="date-picker-content" className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={value}
          defaultMonth={value}
          locale={locale}
          disabled={disabledDays}
          onSelect={(date) => {
            if (valueProp === undefined) setUncontrolled(date);
            onValueChange?.(date);
            setOpen(false);
          }}
        />
      </PopoverContent>
    </Popover>
  );
}

/** Date-range picker showing two months side by side. */
function DateRangePicker({
  value: valueProp,
  defaultValue,
  onValueChange,
  placeholder = 'Pick a date range',
  format = 'LLL d, y',
  locale,
  disabled,
  disabledDays,
  numberOfMonths = 2,
  id,
  className,
  ...aria
}: BaseProps & {
  value?: DateRange;
  defaultValue?: DateRange;
  onValueChange?: (range: DateRange | undefined) => void;
  numberOfMonths?: number;
}) {
  const [uncontrolled, setUncontrolled] = React.useState<DateRange | undefined>(defaultValue);
  const value = valueProp !== undefined ? valueProp : uncontrolled;
  const label = value?.from
    ? value.to
      ? `${formatDate(value.from, format, { locale })} – ${formatDate(value.to, format, { locale })}`
      : formatDate(value.from, format, { locale })
    : null;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          id={id}
          variant="outline"
          disabled={disabled}
          data-slot="date-range-picker-trigger"
          data-empty={!label}
          className={cn(TRIGGER_CLASS, 'w-[300px]', className)}
          {...aria}
        >
          <Icon icon={faCalendar} size="sm" className="text-muted-foreground" />
          {label ?? <span>{placeholder}</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent data-slot="date-range-picker-content" className="w-auto p-0" align="start">
        <Calendar
          mode="range"
          selected={value}
          defaultMonth={value?.from}
          numberOfMonths={numberOfMonths}
          locale={locale}
          disabled={disabledDays}
          onSelect={(range) => {
            if (valueProp === undefined) setUncontrolled(range);
            onValueChange?.(range);
          }}
        />
      </PopoverContent>
    </Popover>
  );
}

export { DatePicker, DateRangePicker };
export type { DateRange };
