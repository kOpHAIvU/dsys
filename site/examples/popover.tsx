import { faSliders } from '@fortawesome/free-solid-svg-icons';

import { Button, Icon, Input, Label, Popover, PopoverContent, PopoverTrigger, Switch } from '@/index';

/** Settings form
 * Interactive content: focus moves inside, Esc closes. */
export function Settings() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">
          <Icon icon={faSliders} /> Page size
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-72">
        <div className="grid gap-4">
          <div className="space-y-1">
            <h4 className="leading-none font-medium">Dimensions</h4>
            <p className="text-sm text-muted-foreground">Set the page size in millimetres.</p>
          </div>
          <div className="grid grid-cols-3 items-center gap-2">
            <Label htmlFor="pop-width">Width</Label>
            <Input id="pop-width" defaultValue="210" className="col-span-2 h-8" />
            <Label htmlFor="pop-height">Height</Label>
            <Input id="pop-height" defaultValue="297" className="col-span-2 h-8" />
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}

/** Placement
 * `side` and `align` position the content. */
export function Placement() {
  return (
    <div className="flex flex-wrap gap-2">
      {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
        <Popover key={side}>
          <PopoverTrigger asChild>
            <Button variant="outline" size="sm">
              {side}
            </Button>
          </PopoverTrigger>
          <PopoverContent side={side} className="w-40 text-sm">
            Opens on the {side}.
          </PopoverContent>
        </Popover>
      ))}
    </div>
  );
}

/** Quick toggles
 * Small panels of related switches. */
export function QuickToggles() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="secondary">Notifications</Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-64 space-y-3">
        {['Signed', 'Viewed', 'Declined'].map((event) => (
          <div key={event} className="flex items-center justify-between">
            <Label htmlFor={`pop-${event}`}>{event}</Label>
            <Switch id={`pop-${event}`} defaultChecked={event !== 'Viewed'} />
          </div>
        ))}
      </PopoverContent>
    </Popover>
  );
}
