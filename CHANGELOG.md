# Changelog

## Unreleased

- Accordion, Button, InputOTP, NavigationMenu, Progress, Sidebar (rail) and Switch transition only the properties
  that change instead of `transition-all`, so layout properties no longer animate.
- Docs site: sentence-case section labels, medium-weight page titles, no exclamation mark in the Alert example.
- Docs site (`site/`, replaces the playground): a page per component with install tabs, usage, live playground
  with controls and generated code, examples with copyable source, generated props tables and accessibility notes;
  plus Getting started, Tokens, Icons, Kitchen sink and Changelog pages, Ctrl+K search and light/dark/system theme.
- `npm run docs:props` (props tables from the TypeScript types) and `npm run docs:check` (part of `npm run check`).
- New overlays: Modal (one-line Dialog wrapper), AlertDialog, Sheet, Drawer (vaul), HoverCard, ContextMenu.
- New disclosure and layout components: Accordion, Collapsible, ScrollArea, AspectRatio, Empty, Kbd.
- Dialog: `size` (sm, md, lg, xl, full) and `container` props on `DialogContent`; exports `dialogContentVariants`.
- Tokens: `--overlay` (`bg-overlay`) and `--overlay-shadow` (`shadow-overlay`), light and dark. Dialog now uses them.
- New form components: RadioGroup, Slider, Toggle, ToggleGroup, ButtonGroup, Field, InputGroup, InputOTP,
  NativeSelect, Command (with CommandDialog), Combobox, Form (react-hook-form).
- New navigation, layout and date components: Breadcrumb, Pagination, NavigationMenu, Menubar, Sidebar, Item,
  Resizable, Carousel, Calendar, DatePicker and DateRangePicker.
- New data components: Chart (recharts 3: ChartContainer, ChartTooltipContent, ChartLegendContent) and FilePicker
  (dropzone, type/size/count validation, file list with upload progress, `formatBytes()`).
- New `useIsMobile()` hook, also published to the registry as `use-mobile`.
- Button: `icon-xs` size and a `data-size` attribute.
- Button: shows a pointer cursor on hover (Tailwind v4 dropped the default `cursor: pointer` on buttons).
- Tokens: `--chart-1` to `--chart-5` and `--sidebar-*` colors (light and dark) and a `caret-blink` animation.
- New runtime dependencies: `vaul`, `cmdk`, `input-otp`, `react-hook-form`, `react-day-picker`, `date-fns`,
  `react-resizable-panels`, `embla-carousel-react`, `recharts`.
- Add `Heading` (semantic `level` 1–6, independent `size`) and `Text` (`variant`, `size`, `weight`, `asChild`).

## 0.1.0

- Initial release: Alert, Avatar, Badge, Button, Card, Checkbox, Dialog, DropdownMenu, Icon, Input, Label, Popover,
  Progress, Select, Separator, Skeleton, Spinner, Switch, Table, Tabs, Textarea, Toaster, Tooltip and `cn()`.
- Tailwind v4 theme (`theme.css`, `tokens.css`) with light/dark tokens incl. success / warning / info.
- Precompiled `styles.css` for apps without Tailwind v4.
- shadcn registry (`@vulh/*`) in `public/r`.
