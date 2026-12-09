import { faPlus, faXmark } from '@fortawesome/free-solid-svg-icons';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Alert,
  AlertDescription,
  AlertTitle,
  Avatar,
  AvatarFallback,
  AvatarImage,
  Badge,
  Button,
  cn,
  ButtonGroup,
  Calendar,
  Checkbox,
  Combobox,
  DatePicker,
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
  Field,
  FieldDescription,
  FieldLabel,
  Icon,
  Input,
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
  Kbd,
  Label,
  Modal,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Progress,
  Separator,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Skeleton,
  Slider,
  Spinner,
  Switch,
  Textarea,
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/index';

import { attrs, type Control, type PlaygroundDef, type Values } from '../components/playground';

const BUTTON_VARIANTS = [
  'default',
  'secondary',
  'outline',
  'ghost',
  'destructive',
  'destructive-outline',
  'link',
] as const;
const SIDES = ['top', 'right', 'bottom', 'left'] as const;

const c = <T extends Record<string, Control>>(controls: T) => controls;

const buttonControls = c({
  variant: { type: 'select', options: BUTTON_VARIANTS, default: 'default' },
  size: { type: 'select', options: ['xs', 'sm', 'default', 'lg'], default: 'default' },
  children: { type: 'text', default: 'Button' },
  icon: { type: 'boolean', default: false },
  loading: { type: 'boolean', default: false },
  disabled: { type: 'boolean', default: false },
});

const badgeControls = c({
  variant: {
    type: 'select',
    options: ['default', 'secondary', 'outline', 'success', 'warning', 'info', 'destructive'],
    default: 'default',
  },
  children: { type: 'text', default: 'Badge' },
});

const alertControls = c({
  variant: { type: 'select', options: ['default', 'info', 'success', 'warning', 'destructive'], default: 'default' },
  title: { type: 'text', default: 'Heads up' },
  description: { type: 'text', default: 'You can add components to your app using the CLI.' },
});

const toggleControls = c({
  variant: { type: 'select', options: ['default', 'outline'], default: 'default' },
  size: { type: 'select', options: ['sm', 'default', 'lg'], default: 'default' },
  disabled: { type: 'boolean', default: false },
});

const inputControls = c({
  type: { type: 'select', options: ['text', 'email', 'password', 'number', 'file'], default: 'text' },
  placeholder: { type: 'text', default: 'Email' },
  disabled: { type: 'boolean', default: false },
  'aria-invalid': { type: 'boolean', default: false },
});

const modalControls = c({
  variant: { type: 'select', options: ['default', 'info', 'success', 'warning', 'destructive'], default: 'default' },
  size: { type: 'select', options: ['sm', 'md', 'lg', 'xl', 'full'], default: 'md' },
  title: { type: 'text', default: 'Rename document' },
  description: { type: 'text', default: 'The new name is visible to everyone with access.' },
  showCloseButton: { type: 'boolean', default: true },
  hideHeader: { type: 'boolean', default: false },
});

const CORNER_ALERT_MS = 5000;
const CORNER_ALERT_EXIT_MS = 200;

/**
 * Button that pops the alert up in the bottom-right corner, like a toast: it hides itself after 5s, stays put
 * while hovered, gets the full 5s again when the pointer leaves, and fades out before it unmounts.
 */
function CornerAlert({ variant, title, description }: { variant: string; title: string; description: string }) {
  const [shown, setShown] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!leaving) return;
    const timer = setTimeout(() => {
      setShown(0);
      setLeaving(false);
      setHovered(false);
    }, CORNER_ALERT_EXIT_MS);
    return () => clearTimeout(timer);
  }, [leaving]);

  // A fresh timer every time it is shown or the pointer leaves, none while hovered.
  useEffect(() => {
    if (!shown || hovered || leaving) return;
    const timer = setTimeout(() => setLeaving(true), CORNER_ALERT_MS);
    return () => clearTimeout(timer);
  }, [shown, hovered, leaving]);

  return (
    <>
      <Button
        variant="outline"
        onClick={() => {
          setLeaving(false);
          setShown(Date.now());
        }}
      >
        Show alert
      </Button>
      {shown > 0 &&
        createPortal(
          <Alert
            key={shown}
            variant={variant as 'default'}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className={cn(
              'fixed right-4 bottom-4 z-50 w-[min(24rem,calc(100vw-2rem))] pr-10 shadow-md transition-[box-shadow,border-color] duration-200 hover:border-foreground/20 hover:shadow-overlay',
              leaving
                ? 'animate-out fill-mode-forwards fade-out-0 slide-out-to-bottom-2'
                : 'animate-in fade-in-0 slide-in-from-bottom-2',
            )}
          >
            <AlertTitle>{title}</AlertTitle>
            {description && <AlertDescription>{description}</AlertDescription>}
            <Button
              variant="ghost"
              size="icon-xs"
              className="absolute top-2.5 right-2.5 text-muted-foreground"
              onClick={() => setLeaving(true)}
            >
              <Icon icon={faXmark} />
              <span className="sr-only">Dismiss</span>
            </Button>
          </Alert>,
          document.body,
        )}
    </>
  );
}

function ControlledOTP({ maxLength }: { maxLength: number }) {
  const [value, setValue] = useState('');
  return (
    <InputOTP key={maxLength} maxLength={maxLength} value={value} onChange={setValue} aria-label="Code">
      <InputOTPGroup>
        {Array.from({ length: maxLength }, (_, i) => (
          <InputOTPSlot key={i} index={i} />
        ))}
      </InputOTPGroup>
    </InputOTP>
  );
}

const v = (values: Values, name: string) => values[name] as string;
const b = (values: Values, name: string) => values[name] as boolean;
const n = (values: Values, name: string) => values[name] as number;

export const PLAYGROUNDS: Record<string, PlaygroundDef> = {
  button: {
    controls: buttonControls,
    imports: ['Button', 'Icon'],
    extraImports: ["import { faPlus } from '@fortawesome/free-solid-svg-icons';"],
    render: (values) => (
      <Button
        variant={v(values, 'variant') as (typeof BUTTON_VARIANTS)[number]}
        size={v(values, 'size') as 'default'}
        loading={b(values, 'loading')}
        disabled={b(values, 'disabled')}
      >
        {b(values, 'icon') && <Icon icon={faPlus} />}
        {v(values, 'children')}
      </Button>
    ),
    code: (values) =>
      `<Button${attrs(values, buttonControls, ['children', 'icon'])}>\n  ${b(values, 'icon') ? '<Icon icon={faPlus} /> ' : ''}${v(values, 'children')}\n</Button>`,
  },
  badge: {
    controls: badgeControls,
    imports: ['Badge'],
    render: (values) => <Badge variant={v(values, 'variant') as 'default'}>{v(values, 'children')}</Badge>,
    code: (values) => `<Badge${attrs(values, badgeControls, ['children'])}>${v(values, 'children')}</Badge>`,
  },
  alert: {
    controls: alertControls,
    imports: ['Alert', 'AlertDescription', 'AlertTitle', 'Button', 'Icon'],
    render: (values) => (
      <CornerAlert variant={v(values, 'variant')} title={v(values, 'title')} description={v(values, 'description')} />
    ),
    code: (values) =>
      `const [open, setOpen] = useState(false);\n\n<Button variant="outline" onClick={() => setOpen(true)}>\n  Show alert\n</Button>\n{open && (\n  <Alert${attrs(values, alertControls, ['title', 'description'])} className="fixed right-4 bottom-4 z-50 w-96 pr-10 shadow-overlay animate-in fade-in-0 slide-in-from-bottom-2">\n    <AlertTitle>${v(values, 'title')}</AlertTitle>\n    <AlertDescription>${v(values, 'description')}</AlertDescription>\n    <Button variant="ghost" size="icon-xs" className="absolute top-2.5 right-2.5" onClick={() => setOpen(false)}>\n      <Icon icon={faXmark} />\n      <span className="sr-only">Dismiss</span>\n    </Button>\n  </Alert>\n)}`,
  },
  avatar: {
    controls: c({ image: { type: 'boolean', default: true }, fallback: { type: 'text', default: 'VL' } }),
    imports: ['Avatar', 'AvatarFallback', 'AvatarImage'],
    render: (values) => (
      <Avatar className="size-12">
        {b(values, 'image') && <AvatarImage src="/avatars/vu-le.svg" alt="Vu Le" />}
        <AvatarFallback>{v(values, 'fallback') || undefined}</AvatarFallback>
      </Avatar>
    ),
    code: (values) =>
      `<Avatar>\n${b(values, 'image') ? '  <AvatarImage src="/avatars/vu-le.svg" alt="Vu Le" />\n' : ''}  <AvatarFallback>${v(values, 'fallback')}</AvatarFallback>\n</Avatar>`,
  },
  toggle: {
    controls: toggleControls,
    imports: ['Toggle'],
    render: (values) => (
      <Toggle
        aria-label="Bold"
        variant={v(values, 'variant') as 'default'}
        size={v(values, 'size') as 'default'}
        disabled={b(values, 'disabled')}
      >
        <strong>B</strong>
      </Toggle>
    ),
    code: (values) => `<Toggle aria-label="Bold"${attrs(values, toggleControls)}>\n  <strong>B</strong>\n</Toggle>`,
  },
  'toggle-group': {
    controls: c({
      type: { type: 'select', options: ['single', 'multiple'], default: 'single' },
      variant: { type: 'select', options: ['default', 'outline'], default: 'outline' },
      size: { type: 'select', options: ['sm', 'default', 'lg'], default: 'default' },
    }),
    imports: ['ToggleGroup', 'ToggleGroupItem'],
    render: (values) => (
      <ToggleGroup
        key={v(values, 'type')}
        type={v(values, 'type') as 'single'}
        variant={v(values, 'variant') as 'default'}
        size={v(values, 'size') as 'default'}
        aria-label="Text style"
      >
        <ToggleGroupItem value="bold" aria-label="Bold">
          B
        </ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label="Italic">
          <em>I</em>
        </ToggleGroupItem>
        <ToggleGroupItem value="underline" aria-label="Underline">
          <u>U</u>
        </ToggleGroupItem>
      </ToggleGroup>
    ),
    code: (values) =>
      `<ToggleGroup type="${v(values, 'type')}" variant="${v(values, 'variant')}" size="${v(values, 'size')}" aria-label="Text style">\n  <ToggleGroupItem value="bold" aria-label="Bold">B</ToggleGroupItem>\n  <ToggleGroupItem value="italic" aria-label="Italic"><em>I</em></ToggleGroupItem>\n  <ToggleGroupItem value="underline" aria-label="Underline"><u>U</u></ToggleGroupItem>\n</ToggleGroup>`,
  },
  'button-group': {
    controls: c({ orientation: { type: 'select', options: ['horizontal', 'vertical'], default: 'horizontal' } }),
    imports: ['Button', 'ButtonGroup'],
    render: (values) => (
      <ButtonGroup orientation={v(values, 'orientation') as 'horizontal'} aria-label="Page actions">
        <Button variant="outline">Archive</Button>
        <Button variant="outline">Report</Button>
        <Button variant="outline">Snooze</Button>
      </ButtonGroup>
    ),
    code: (values) =>
      `<ButtonGroup${v(values, 'orientation') === 'vertical' ? ' orientation="vertical"' : ''} aria-label="Page actions">\n  <Button variant="outline">Archive</Button>\n  <Button variant="outline">Report</Button>\n  <Button variant="outline">Snooze</Button>\n</ButtonGroup>`,
  },
  input: {
    controls: inputControls,
    imports: ['Input'],
    render: (values) => (
      <Input
        className="max-w-xs"
        aria-label="Example input"
        type={v(values, 'type')}
        placeholder={v(values, 'placeholder')}
        disabled={b(values, 'disabled')}
        aria-invalid={b(values, 'aria-invalid')}
      />
    ),
    code: (values) => `<Input${attrs(values, { ...inputControls, placeholder: { type: 'text', default: '' } })} />`,
  },
  textarea: {
    controls: c({
      placeholder: { type: 'text', default: 'Type your message here.' },
      disabled: { type: 'boolean', default: false },
      'aria-invalid': { type: 'boolean', default: false },
    }),
    imports: ['Textarea'],
    render: (values) => (
      <Textarea
        className="max-w-sm"
        aria-label="Message"
        placeholder={v(values, 'placeholder')}
        disabled={b(values, 'disabled')}
        aria-invalid={b(values, 'aria-invalid')}
      />
    ),
    code: (values) =>
      `<Textarea placeholder="${v(values, 'placeholder')}"${b(values, 'disabled') ? ' disabled' : ''}${b(values, 'aria-invalid') ? ' aria-invalid' : ''} />`,
  },
  checkbox: {
    controls: c({
      checked: { type: 'select', options: ['false', 'true', 'indeterminate'], default: 'false' },
      disabled: { type: 'boolean', default: false },
    }),
    imports: ['Checkbox', 'Label'],
    render: (values) => {
      const checked = v(values, 'checked');
      return (
        <div className="flex items-center gap-2">
          <Checkbox
            id="pg-terms"
            checked={checked === 'indeterminate' ? 'indeterminate' : checked === 'true'}
            disabled={b(values, 'disabled')}
          />
          <Label htmlFor="pg-terms">Accept terms and conditions</Label>
        </div>
      );
    },
    code: (values) => {
      const checked = v(values, 'checked');
      const prop = checked === 'false' ? '' : checked === 'true' ? ' checked' : ' checked="indeterminate"';
      return `<div className="flex items-center gap-2">\n  <Checkbox id="terms"${prop}${b(values, 'disabled') ? ' disabled' : ''} />\n  <Label htmlFor="terms">Accept terms and conditions</Label>\n</div>`;
    },
  },
  switch: {
    controls: c({ defaultChecked: { type: 'boolean', default: false }, disabled: { type: 'boolean', default: false } }),
    imports: ['Label', 'Switch'],
    render: (values) => (
      <div className="flex items-center gap-2">
        <Switch
          key={String(values.defaultChecked)}
          id="pg-airplane"
          defaultChecked={b(values, 'defaultChecked')}
          disabled={b(values, 'disabled')}
        />
        <Label htmlFor="pg-airplane">Airplane mode</Label>
      </div>
    ),
    code: (values) =>
      `<div className="flex items-center gap-2">\n  <Switch id="airplane"${b(values, 'defaultChecked') ? ' defaultChecked' : ''}${b(values, 'disabled') ? ' disabled' : ''} />\n  <Label htmlFor="airplane">Airplane mode</Label>\n</div>`,
  },
  slider: {
    controls: c({
      value: { type: 'number', default: 50, min: 0, max: 100 },
      step: { type: 'number', default: 1, min: 1, max: 25 },
      orientation: { type: 'select', options: ['horizontal', 'vertical'], default: 'horizontal' },
      disabled: { type: 'boolean', default: false },
    }),
    imports: ['Slider'],
    render: (values) => (
      <Slider
        className={v(values, 'orientation') === 'horizontal' ? 'max-w-xs' : undefined}
        value={[n(values, 'value')]}
        step={n(values, 'step')}
        orientation={v(values, 'orientation') as 'horizontal'}
        disabled={b(values, 'disabled')}
        thumbLabels={['Volume']}
      />
    ),
    code: (values) =>
      `<Slider defaultValue={[${n(values, 'value')}]}${n(values, 'step') !== 1 ? ` step={${n(values, 'step')}}` : ''}${v(values, 'orientation') === 'vertical' ? ' orientation="vertical"' : ''}${b(values, 'disabled') ? ' disabled' : ''} thumbLabels={['Volume']} />`,
  },
  progress: {
    controls: c({ value: { type: 'number', default: 60, min: 0, max: 100 } }),
    imports: ['Progress'],
    render: (values) => <Progress value={n(values, 'value')} className="max-w-xs" aria-label="Upload progress" />,
    code: (values) => `<Progress value={${n(values, 'value')}} aria-label="Upload progress" />`,
  },
  spinner: {
    controls: c({
      size: { type: 'select', options: ['xs', 'sm', 'md', 'lg', 'xl'], default: 'md' },
      label: { type: 'text', default: 'Loading' },
    }),
    imports: ['Spinner'],
    render: (values) => <Spinner size={v(values, 'size') as 'md'} label={v(values, 'label')} />,
    code: (values) =>
      `<Spinner${attrs(values, { size: { type: 'select', options: [], default: 'md' }, label: { type: 'text', default: 'Loading' } })} />`,
  },
  separator: {
    controls: c({ orientation: { type: 'select', options: ['horizontal', 'vertical'], default: 'horizontal' } }),
    imports: ['Separator'],
    render: (values) =>
      v(values, 'orientation') === 'horizontal' ? (
        <div className="w-60 text-sm">
          <p className="font-medium">@vulh/dsys</p>
          <Separator className="my-3" />
          <p className="text-muted-foreground">Components on Radix and Tailwind.</p>
        </div>
      ) : (
        <div className="flex h-5 items-center gap-3 text-sm">
          Blog <Separator orientation="vertical" /> Docs <Separator orientation="vertical" /> Source
        </div>
      ),
    code: (values) =>
      v(values, 'orientation') === 'horizontal'
        ? '<Separator className="my-3" />'
        : '<div className="flex h-5 items-center gap-3">\n  Blog <Separator orientation="vertical" /> Docs\n</div>',
  },
  skeleton: {
    controls: c({ avatar: { type: 'boolean', default: true }, lines: { type: 'number', default: 2, min: 1, max: 5 } }),
    imports: ['Skeleton'],
    render: (values) => (
      <div className="flex w-72 items-center gap-3">
        {b(values, 'avatar') && <Skeleton className="size-10 rounded-full" />}
        <div className="flex-1 space-y-2">
          {Array.from({ length: n(values, 'lines') }, (_, i) => (
            <Skeleton key={i} className="h-4" style={{ width: `${90 - i * 20}%` }} />
          ))}
        </div>
      </div>
    ),
    code: (values) =>
      `<div className="flex items-center gap-3">\n${b(values, 'avatar') ? '  <Skeleton className="size-10 rounded-full" />\n' : ''}  <div className="flex-1 space-y-2">\n${Array.from({ length: n(values, 'lines') }, () => '    <Skeleton className="h-4 w-3/4" />').join('\n')}\n  </div>\n</div>`,
  },
  kbd: {
    controls: c({ keys: { type: 'text', default: 'Ctrl K' } }),
    imports: ['Kbd'],
    render: (values) => (
      <span className="flex gap-1">
        {v(values, 'keys')
          .split(' ')
          .filter(Boolean)
          .map((key) => (
            <Kbd key={key}>{key}</Kbd>
          ))}
      </span>
    ),
    code: (values) =>
      v(values, 'keys')
        .split(' ')
        .filter(Boolean)
        .map((key) => `<Kbd>${key}</Kbd>`)
        .join('\n'),
  },
  label: {
    controls: c({ text: { type: 'text', default: 'Email address' } }),
    imports: ['Input', 'Label'],
    render: (values) => (
      <div className="grid w-64 gap-2">
        <Label htmlFor="pg-email">{v(values, 'text')}</Label>
        <Input id="pg-email" type="email" />
      </div>
    ),
    code: (values) => `<Label htmlFor="email">${v(values, 'text')}</Label>\n<Input id="email" type="email" />`,
  },
  modal: {
    controls: modalControls,
    imports: ['Button', 'Modal'],
    render: (values) => (
      <Modal
        trigger={<Button variant="outline">Open modal</Button>}
        variant={v(values, 'variant') as 'default'}
        size={v(values, 'size') as 'md'}
        title={v(values, 'title')}
        description={v(values, 'description') || undefined}
        showCloseButton={b(values, 'showCloseButton')}
        hideHeader={b(values, 'hideHeader')}
        footer={<Button>Save</Button>}
      >
        <Input aria-label="Name" defaultValue="Contract.pdf" />
      </Modal>
    ),
    code: (values) =>
      `<Modal\n  trigger={<Button variant="outline">Open modal</Button>}\n  title="${v(values, 'title')}"\n  description="${v(values, 'description')}"${attrs(
        values,
        modalControls,
        ['title', 'description'],
      )
        .split(' ')
        .filter(Boolean)
        .map((a) => `\n  ${a}`)
        .join('')}\n  footer={<Button>Save</Button>}\n>\n  …\n</Modal>`,
  },
  sheet: {
    controls: c({ side: { type: 'select', options: SIDES, default: 'right' } }),
    imports: ['Button', 'Sheet', 'SheetContent', 'SheetDescription', 'SheetHeader', 'SheetTitle', 'SheetTrigger'],
    render: (values) => (
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline">Open sheet</Button>
        </SheetTrigger>
        <SheetContent side={v(values, 'side') as 'right'}>
          <SheetHeader>
            <SheetTitle>Edit profile</SheetTitle>
            <SheetDescription>Make changes to your profile here.</SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    ),
    code: (values) =>
      `<Sheet>\n  <SheetTrigger asChild>\n    <Button variant="outline">Open sheet</Button>\n  </SheetTrigger>\n  <SheetContent${v(values, 'side') !== 'right' ? ` side="${v(values, 'side')}"` : ''}>\n    <SheetHeader>\n      <SheetTitle>Edit profile</SheetTitle>\n      <SheetDescription>Make changes to your profile here.</SheetDescription>\n    </SheetHeader>\n  </SheetContent>\n</Sheet>`,
  },
  tooltip: {
    controls: c({
      side: { type: 'select', options: SIDES, default: 'top' },
      content: { type: 'text', default: 'Add to library' },
    }),
    imports: ['Button', 'Tooltip', 'TooltipContent', 'TooltipTrigger'],
    render: (values) => (
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">Hover me</Button>
        </TooltipTrigger>
        <TooltipContent side={v(values, 'side') as 'top'}>{v(values, 'content')}</TooltipContent>
      </Tooltip>
    ),
    code: (values) =>
      `<Tooltip>\n  <TooltipTrigger asChild>\n    <Button variant="outline">Hover me</Button>\n  </TooltipTrigger>\n  <TooltipContent${v(values, 'side') !== 'top' ? ` side="${v(values, 'side')}"` : ''}>${v(values, 'content')}</TooltipContent>\n</Tooltip>`,
  },
  popover: {
    controls: c({
      side: { type: 'select', options: SIDES, default: 'bottom' },
      align: { type: 'select', options: ['start', 'center', 'end'], default: 'center' },
    }),
    imports: ['Button', 'Popover', 'PopoverContent', 'PopoverTrigger'],
    render: (values) => (
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline">Open popover</Button>
        </PopoverTrigger>
        <PopoverContent side={v(values, 'side') as 'bottom'} align={v(values, 'align') as 'center'} className="text-sm">
          Popovers hold rich, interactive content.
        </PopoverContent>
      </Popover>
    ),
    code: (values) =>
      `<Popover>\n  <PopoverTrigger asChild>\n    <Button variant="outline">Open popover</Button>\n  </PopoverTrigger>\n  <PopoverContent${v(values, 'side') !== 'bottom' ? ` side="${v(values, 'side')}"` : ''}${v(values, 'align') !== 'center' ? ` align="${v(values, 'align')}"` : ''}>\n    Popovers hold rich, interactive content.\n  </PopoverContent>\n</Popover>`,
  },
  accordion: {
    controls: c({
      type: { type: 'select', options: ['single', 'multiple'], default: 'single' },
      collapsible: { type: 'boolean', default: true },
    }),
    imports: ['Accordion', 'AccordionContent', 'AccordionItem', 'AccordionTrigger'],
    render: (values) => {
      const items = (
        <>
          <AccordionItem value="a">
            <AccordionTrigger>Is it accessible?</AccordionTrigger>
            <AccordionContent>Yes. It follows the WAI-ARIA accordion pattern.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="b">
            <AccordionTrigger>Is it styled?</AccordionTrigger>
            <AccordionContent>Yes. It uses the design tokens.</AccordionContent>
          </AccordionItem>
        </>
      );
      return v(values, 'type') === 'single' ? (
        <Accordion key="single" type="single" collapsible={b(values, 'collapsible')} className="w-full max-w-sm">
          {items}
        </Accordion>
      ) : (
        <Accordion key="multiple" type="multiple" className="w-full max-w-sm">
          {items}
        </Accordion>
      );
    },
    code: (values) =>
      `<Accordion type="${v(values, 'type')}"${v(values, 'type') === 'single' && b(values, 'collapsible') ? ' collapsible' : ''}>\n  <AccordionItem value="a">\n    <AccordionTrigger>Is it accessible?</AccordionTrigger>\n    <AccordionContent>Yes. It follows the WAI-ARIA accordion pattern.</AccordionContent>\n  </AccordionItem>\n</Accordion>`,
  },
  item: {
    controls: c({
      variant: { type: 'select', options: ['default', 'outline', 'muted'], default: 'outline' },
      size: { type: 'select', options: ['default', 'sm'], default: 'default' },
    }),
    imports: ['Button', 'Item', 'ItemActions', 'ItemContent', 'ItemDescription', 'ItemTitle'],
    render: (values) => (
      <Item variant={v(values, 'variant') as 'default'} size={v(values, 'size') as 'default'} className="max-w-md">
        <ItemContent>
          <ItemTitle>Contract.pdf</ItemTitle>
          <ItemDescription>Signed by 3 people on Nov 28.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm" variant="outline">
            Open
          </Button>
        </ItemActions>
      </Item>
    ),
    code: (values) =>
      `<Item variant="${v(values, 'variant')}"${v(values, 'size') !== 'default' ? ` size="${v(values, 'size')}"` : ''}>\n  <ItemContent>\n    <ItemTitle>Contract.pdf</ItemTitle>\n    <ItemDescription>Signed by 3 people on Nov 28.</ItemDescription>\n  </ItemContent>\n  <ItemActions>\n    <Button size="sm" variant="outline">Open</Button>\n  </ItemActions>\n</Item>`,
  },
  empty: {
    controls: c({
      title: { type: 'text', default: 'No documents yet' },
      description: { type: 'text', default: 'Upload a PDF to start signing.' },
      bordered: { type: 'boolean', default: true },
    }),
    imports: ['Empty', 'EmptyDescription', 'EmptyHeader', 'EmptyTitle'],
    render: (values) => (
      <Empty className={b(values, 'bordered') ? 'max-w-md border' : 'max-w-md'}>
        <EmptyHeader>
          <EmptyTitle>{v(values, 'title')}</EmptyTitle>
          <EmptyDescription>{v(values, 'description')}</EmptyDescription>
        </EmptyHeader>
      </Empty>
    ),
    code: (values) =>
      `<Empty${b(values, 'bordered') ? ' className="border"' : ''}>\n  <EmptyHeader>\n    <EmptyTitle>${v(values, 'title')}</EmptyTitle>\n    <EmptyDescription>${v(values, 'description')}</EmptyDescription>\n  </EmptyHeader>\n</Empty>`,
  },
  field: {
    controls: c({
      orientation: { type: 'select', options: ['vertical', 'horizontal'], default: 'vertical' },
      invalid: { type: 'boolean', default: false },
    }),
    imports: ['Field', 'FieldDescription', 'FieldLabel', 'Input'],
    render: (values) => (
      <Field
        orientation={v(values, 'orientation') as 'vertical'}
        data-invalid={b(values, 'invalid') || undefined}
        className="max-w-sm"
      >
        <FieldLabel htmlFor="pg-username">Username</FieldLabel>
        <Input id="pg-username" aria-invalid={b(values, 'invalid')} placeholder="vulh" />
        <FieldDescription>Your public display name.</FieldDescription>
      </Field>
    ),
    code: (values) =>
      `<Field${v(values, 'orientation') !== 'vertical' ? ` orientation="${v(values, 'orientation')}"` : ''}${b(values, 'invalid') ? ' data-invalid' : ''}>\n  <FieldLabel htmlFor="username">Username</FieldLabel>\n  <Input id="username"${b(values, 'invalid') ? ' aria-invalid' : ''} />\n  <FieldDescription>Your public display name.</FieldDescription>\n</Field>`,
  },
  'input-otp': {
    controls: c({ maxLength: { type: 'number', default: 6, min: 4, max: 8 } }),
    imports: ['InputOTP', 'InputOTPGroup', 'InputOTPSlot'],
    render: (values) => <ControlledOTP maxLength={n(values, 'maxLength')} />,
    code: (values) =>
      `<InputOTP maxLength={${n(values, 'maxLength')}}>\n  <InputOTPGroup>\n${Array.from({ length: n(values, 'maxLength') }, (_, i) => `    <InputOTPSlot index={${i}} />`).join('\n')}\n  </InputOTPGroup>\n</InputOTP>`,
  },
  calendar: {
    controls: c({
      mode: { type: 'select', options: ['single', 'multiple', 'range'], default: 'single' },
      captionLayout: { type: 'select', options: ['label', 'dropdown'], default: 'label' },
      numberOfMonths: { type: 'number', default: 1, min: 1, max: 2 },
      showWeekNumber: { type: 'boolean', default: false },
    }),
    imports: ['Calendar'],
    render: (values) => (
      <Calendar
        key={v(values, 'mode')}
        mode={v(values, 'mode') as 'single'}
        captionLayout={v(values, 'captionLayout') as 'label'}
        numberOfMonths={n(values, 'numberOfMonths')}
        showWeekNumber={b(values, 'showWeekNumber')}
        className="rounded-md border"
      />
    ),
    code: (values) =>
      `<Calendar mode="${v(values, 'mode')}" selected={selected} onSelect={setSelected}${v(values, 'captionLayout') !== 'label' ? ` captionLayout="${v(values, 'captionLayout')}"` : ''}${n(values, 'numberOfMonths') > 1 ? ` numberOfMonths={${n(values, 'numberOfMonths')}}` : ''}${b(values, 'showWeekNumber') ? ' showWeekNumber' : ''} />`,
  },
  'date-picker': {
    controls: c({
      placeholder: { type: 'text', default: 'Pick a date' },
      format: { type: 'select', options: ['PPP', 'dd/MM/yyyy', 'yyyy-MM-dd', 'EEE, MMM d'], default: 'PPP' },
      disabled: { type: 'boolean', default: false },
    }),
    imports: ['DatePicker'],
    render: (values) => (
      <DatePicker
        aria-label="Due date"
        placeholder={v(values, 'placeholder')}
        format={v(values, 'format')}
        disabled={b(values, 'disabled')}
      />
    ),
    code: (values) =>
      `<DatePicker aria-label="Due date" value={date} onValueChange={setDate}${v(values, 'placeholder') !== 'Pick a date' ? ` placeholder="${v(values, 'placeholder')}"` : ''}${v(values, 'format') !== 'PPP' ? ` format="${v(values, 'format')}"` : ''}${b(values, 'disabled') ? ' disabled' : ''} />`,
  },
  combobox: {
    controls: c({
      placeholder: { type: 'text', default: 'Select framework' },
      clearable: { type: 'boolean', default: true },
      disabled: { type: 'boolean', default: false },
    }),
    imports: ['Combobox'],
    render: (values) => (
      <Combobox
        aria-label="Framework"
        placeholder={v(values, 'placeholder')}
        clearable={b(values, 'clearable')}
        disabled={b(values, 'disabled')}
        options={[
          { value: 'react', label: 'React' },
          { value: 'vue', label: 'Vue' },
          { value: 'svelte', label: 'Svelte' },
          { value: 'solid', label: 'SolidJS' },
        ]}
      />
    ),
    code: (values) =>
      `<Combobox\n  aria-label="Framework"\n  placeholder="${v(values, 'placeholder')}"${b(values, 'clearable') ? '' : '\n  clearable={false}'}${b(values, 'disabled') ? '\n  disabled' : ''}\n  options={[\n    { value: 'react', label: 'React' },\n    { value: 'vue', label: 'Vue' },\n  ]}\n  value={value}\n  onValueChange={setValue}\n/>`,
  },
};
