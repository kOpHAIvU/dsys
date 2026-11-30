import { faCheck, faChevronDown } from '@fortawesome/free-solid-svg-icons';
import * as React from 'react';

import { Button } from '@/components/ui/button';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Icon } from '@/components/ui/icon';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';

type ComboboxOption = {
  value: string;
  label: string;
  /** Extra words to match when searching. */
  keywords?: string[];
  disabled?: boolean;
};

type ComboboxProps = {
  options: ComboboxOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Shown on the trigger when nothing is selected. */
  placeholder?: string;
  /** Placeholder of the search input. */
  searchPlaceholder?: string;
  /** Shown when the search has no match. */
  emptyText?: React.ReactNode;
  /** Allow clicking the selected option again to clear it. */
  clearable?: boolean;
  disabled?: boolean;
  id?: string;
  name?: string;
  className?: string;
  contentClassName?: string;
  'aria-label'?: string;
  'aria-invalid'?: boolean;
};

/** Searchable single select built on Popover + Command. */
function Combobox({
  options,
  value: valueProp,
  defaultValue = '',
  onValueChange,
  placeholder = 'Select an option',
  searchPlaceholder = 'Search…',
  emptyText = 'No results.',
  clearable = true,
  disabled,
  id,
  name,
  className,
  contentClassName,
  ...aria
}: ComboboxProps) {
  const [open, setOpen] = React.useState(false);
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue);
  const value = valueProp ?? uncontrolled;
  const selected = options.find((option) => option.value === value);

  const select = (next: string) => {
    const resolved = clearable && next === value ? '' : next;
    if (valueProp === undefined) setUncontrolled(resolved);
    onValueChange?.(resolved);
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          id={id}
          type="button"
          variant="outline"
          role="combobox"
          aria-expanded={open}
          disabled={disabled}
          data-slot="combobox-trigger"
          className={cn(
            'w-[220px] justify-between px-3 font-normal aria-invalid:border-destructive',
            !selected && 'text-muted-foreground',
            className,
          )}
          {...aria}
        >
          <span className="truncate">{selected ? selected.label : placeholder}</span>
          <Icon icon={faChevronDown} size="xs" className="opacity-50" />
        </Button>
      </PopoverTrigger>
      {name && <input type="hidden" name={name} value={value} />}
      <PopoverContent
        data-slot="combobox-content"
        className={cn('w-(--radix-popover-trigger-width) p-0', contentClassName)}
      >
        <Command>
          <CommandInput placeholder={searchPlaceholder} />
          <CommandList>
            <CommandEmpty>{emptyText}</CommandEmpty>
            <CommandGroup>
              {options.map((option) => (
                <CommandItem
                  key={option.value}
                  value={option.value}
                  keywords={[option.label, ...(option.keywords ?? [])]}
                  disabled={option.disabled}
                  onSelect={select}
                >
                  {option.label}
                  <Icon
                    icon={faCheck}
                    size="sm"
                    className={cn('ml-auto', option.value === value ? 'opacity-100' : 'opacity-0')}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

export { Combobox };
export type { ComboboxOption, ComboboxProps };
