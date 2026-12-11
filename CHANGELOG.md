# Changelog

## 0.5.1 - 2026-12-11

- Checkbox: a checked or indeterminate box keeps its filled `primary` background in dark mode. `dark:bg-input/30` has
  the same specificity as `data-[state=checked]:bg-primary` under the `&:is(.dark *)` variant and comes later, so a
  checked box showed the faint unchecked fill with a dark tick on it.

## 0.5.0 - 2026-12-09

- Button: `destructive-outline` variant, an outlined button with destructive text for secondary destructive actions
  (e.g. "Empty trash" or "Move to Trash" next to a primary action), so apps no longer colour `outline` buttons
  through `className`. Works in `AlertDialogAction` too.

## 0.4.0 - 2026-12-09

- Modal: redesigned. Rounded-xl panel with a soft ring, larger title, quiet 32px ghost close button, a footer on a
  muted strip, and no empty gap when there is no body. New `variant` (default, info, success, warning, destructive)
  and `icon` props: the icon sits in a tinted 40px tile left of the title and description (stacked and centered on
  narrow screens); `icon={null}` hides it. Dialog itself is unchanged.
- Toaster: toasts slide in again (sonner's enter transition never ran under React 19) and fade out fully when they
  close (sonner unmounted them halfway through its 400ms exit). A hovered toast lifts (deeper shadow, stronger
  border) and stays put; when the pointer leaves it gets its full `duration` again instead of the time that was left.
  The description uses the `popover-foreground` token (80%) instead of sonner's fixed gray, which turned light gray
  on a light toast when the OS and app themes differed.
- DropdownMenu, ContextMenu and Menubar items, and the Dialog (so also Modal) and Sheet close buttons, show a pointer
  cursor on hover.

## 0.3.2 - 2026-12-01

- Accordion, Button, InputOTP, NavigationMenu, Progress, Sidebar (rail) and Switch transition only the properties
  that change instead of `transition-all`, so layout properties no longer animate.
- Docs site: sentence-case section labels, medium-weight page titles, no exclamation mark in the Alert example.
- Repo: the `unslop` agent skill in `.claude/skills/unslop` (CC BY 4.0) for UI polish audits.
- Repo: `npm run check` fails when `package.json`'s version has no `CHANGELOG.md` section.

## 0.3.1 - 2026-11-30

- Button: shows a pointer cursor on hover (Tailwind v4 dropped the default `cursor: pointer` on buttons).

## 0.3.0 - 2026-11-30

- Docs site (`site/`, replaces the playground): a page per component with install tabs, usage, live playground
  with controls and generated code, examples with copyable source, generated props tables and accessibility notes;
  plus Getting started, Tokens, Icons, Kitchen sink and Changelog pages, Ctrl+K search and light/dark/system theme.
- `npm run docs:props` (props tables from the TypeScript types) and `npm run docs:check` (part of `npm run check`).
- New overlays: Modal (one-line Dialog wrapper), AlertDialog, Sheet, Drawer (vaul), HoverCard, ContextMenu.
- New disclosure and layout components: Accordion, Collapsible, ScrollArea, AspectRatio, Empty, Kbd.
- Dialog: `size` (sm, md, lg, xl, full) and `container` props on `DialogContent`; exports `dialogContentVariants`.
- Tokens: `--overlay` (`bg-overlay`) and `--overlay-shadow` (`shadow-overlay`), light and dark. Dialog now uses them.
- New form components: RadioGroup, Toggle, ToggleGroup, ButtonGroup, Field, InputGroup, InputOTP,
  NativeSelect, Command (with CommandDialog), Combobox, Form (react-hook-form).
- New navigation, layout and date components: Breadcrumb, Pagination, NavigationMenu, Menubar, Sidebar, Item,
  Resizable, Carousel, Calendar, DatePicker and DateRangePicker.
- New data components: Chart (recharts 3: ChartContainer, ChartTooltipContent, ChartLegendContent) and FilePicker
  (dropzone, type/size/count validation, file list with upload progress, `formatBytes()`).
- New `useIsMobile()` hook, also published to the registry as `use-mobile`.
- Button: `icon-xs` size and a `data-size` attribute.
- Tokens: `--chart-1` to `--chart-5` and `--sidebar-*` colors (light and dark) and a `caret-blink` animation.
- New runtime dependencies: `vaul`, `cmdk`, `input-otp`, `react-hook-form`, `react-day-picker`, `date-fns`,
  `react-resizable-panels`, `embla-carousel-react`, `recharts`.

## 0.2.0 - 2026-11-30

- Add `Slider` (Radix range slider).
- Add `Heading` (semantic `level` 1–6, independent `size`) and `Text` (`variant`, `size`, `weight`, `asChild`).

## 0.1.0 - 2026-11-30

- Initial release: Alert, Avatar, Badge, Button, Card, Checkbox, Dialog, DropdownMenu, Icon, Input, Label, Popover,
  Progress, Select, Separator, Skeleton, Spinner, Switch, Table, Tabs, Textarea, Toaster, Tooltip and `cn()`.
- Tailwind v4 theme (`theme.css`, `tokens.css`) with light/dark tokens incl. success / warning / info.
- Precompiled `styles.css` for apps without Tailwind v4.
- shadcn registry (`@vulh/*`) in `public/r`.
