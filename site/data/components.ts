import registry from '../../registry.json';

/**
 * Docs metadata per component. Title and description come from registry.json (generated from
 * scripts/generate-registry.mjs), props from site/generated/props.json, examples from site/examples/<name>.tsx.
 * `npm run docs:check` fails when a component in src/components/ui has no entry here.
 */
export const CATEGORIES = [
  'Actions',
  'Forms',
  'Overlays',
  'Navigation',
  'Layout',
  'Data display',
  'Feedback',
  'Dates',
] as const;

export type Category = (typeof CATEGORIES)[number];

type Upstream = { label: string; href: string };

export type ComponentDoc = {
  category: Category;
  /** Library the component is built on, linked from the page header. */
  upstream?: Upstream;
  /** Keyboard interactions: [keys, what happens]. */
  keyboard?: [string, string][];
  /** Accessibility notes. */
  a11y?: string[];
};

const radix = (slug: string, label = 'Radix UI'): Upstream => ({
  label,
  href: `https://www.radix-ui.com/primitives/docs/components/${slug}`,
});

const MENU_KEYS: [string, string][] = [
  ['Space / Enter', 'Opens the menu, or activates the focused item.'],
  ['ArrowDown / ArrowUp', 'Moves focus to the next / previous item.'],
  ['ArrowRight / ArrowLeft', 'Opens / closes a sub-menu.'],
  ['Esc', 'Closes the menu and returns focus to the trigger.'],
  ['Letters', 'Focuses the next item whose label starts with that letter.'],
];

const DIALOG_KEYS: [string, string][] = [
  ['Space / Enter', 'On the trigger, opens the dialog.'],
  ['Tab / Shift+Tab', 'Moves focus between focusable elements; focus is trapped inside.'],
  ['Esc', 'Closes the dialog and returns focus to the trigger.'],
];

export const COMPONENTS: Record<string, ComponentDoc> = {
  accordion: {
    category: 'Layout',
    upstream: radix('accordion'),
    keyboard: [
      ['Space / Enter', 'Expands or collapses the focused section.'],
      ['ArrowDown / ArrowUp', 'Moves focus to the next / previous trigger.'],
      ['Home / End', 'Moves focus to the first / last trigger.'],
    ],
    a11y: ['Triggers are buttons inside headings with `aria-expanded` and `aria-controls`.'],
  },
  alert: {
    category: 'Feedback',
    a11y: [
      'Rendered with `role="alert"`, so screen readers announce it when it appears. For static callouts that should not interrupt, pass `role="status"`.',
      'Status icons are decorative; the title carries the meaning.',
    ],
  },
  'alert-dialog': {
    category: 'Overlays',
    upstream: radix('alert-dialog'),
    keyboard: DIALOG_KEYS,
    a11y: [
      'Uses `role="alertdialog"`. Focus moves to Cancel when it opens, so Enter never confirms by accident.',
      'Clicking the overlay does not close it: the user must choose an action.',
    ],
  },
  'aspect-ratio': { category: 'Layout', upstream: radix('aspect-ratio') },
  avatar: {
    category: 'Data display',
    upstream: radix('avatar'),
    a11y: ['Give `AvatarImage` an `alt`. The fallback icon is decorative; put initials or a label in the fallback.'],
  },
  badge: {
    category: 'Data display',
    a11y: ['Color is never the only signal: keep the status word in the badge text.'],
  },
  breadcrumb: {
    category: 'Navigation',
    a11y: [
      'Renders a `nav` labelled "Breadcrumb" (override with `aria-label`) around an ordered list.',
      '`BreadcrumbPage` sets `aria-current="page"`. Separators are hidden from screen readers.',
    ],
  },
  button: {
    category: 'Actions',
    keyboard: [['Space / Enter', 'Activates the button.']],
    a11y: [
      'Icon-only buttons need an `aria-label` (or `sr-only` text).',
      '`loading` sets `aria-busy` and disables the button.',
      'Use `asChild` with a router link so navigation stays a real `<a>`.',
    ],
  },
  'button-group': {
    category: 'Actions',
    a11y: ['Renders `role="group"`: give it an `aria-label` describing the set of actions.'],
  },
  calendar: {
    category: 'Dates',
    upstream: { label: 'react-day-picker', href: 'https://daypicker.dev' },
    keyboard: [
      ['Arrow keys', 'Moves focus by day / week.'],
      ['PageUp / PageDown', 'Moves to the previous / next month.'],
      ['Home / End', 'Moves to the start / end of the week.'],
      ['Space / Enter', 'Selects the focused day.'],
    ],
    a11y: ['Pass a date-fns `locale` and `labels` to translate day names and navigation labels.'],
  },
  card: { category: 'Layout' },
  carousel: {
    category: 'Data display',
    upstream: { label: 'Embla Carousel', href: 'https://www.embla-carousel.com' },
    keyboard: [['ArrowLeft / ArrowRight', 'Scrolls to the previous / next slide (when the carousel has focus).']],
    a11y: [
      'The root is a `region` with `aria-roledescription="carousel"`; give it an `aria-label`.',
      'Slides are groups with `aria-roledescription="slide"`. Previous / next labels are overridable via `label`.',
    ],
  },
  chart: {
    category: 'Data display',
    upstream: { label: 'Recharts', href: 'https://recharts.org' },
    a11y: [
      'Add `accessibilityLayer` to the recharts chart for keyboard navigation and screen-reader descriptions.',
      'Charts are visual: put the key numbers in text nearby, or offer a table.',
    ],
  },
  checkbox: {
    category: 'Forms',
    upstream: radix('checkbox'),
    keyboard: [['Space', 'Toggles the checkbox.']],
    a11y: ['Pair it with a `Label htmlFor`. `checked="indeterminate"` sets `aria-checked="mixed"`.'],
  },
  collapsible: {
    category: 'Layout',
    upstream: radix('collapsible'),
    keyboard: [['Space / Enter', 'Opens or closes the content.']],
  },
  combobox: {
    category: 'Forms',
    upstream: { label: 'cmdk', href: 'https://cmdk.paco.me' },
    keyboard: [
      ['Space / Enter', 'Opens the list from the trigger.'],
      ['Type', 'Filters the options.'],
      ['ArrowDown / ArrowUp', 'Moves through the options.'],
      ['Enter', 'Selects the highlighted option.'],
      ['Esc', 'Closes the list.'],
    ],
    a11y: ['The trigger has `role="combobox"` and `aria-expanded`; give it an `aria-label` or a `Label htmlFor`.'],
  },
  command: {
    category: 'Forms',
    upstream: { label: 'cmdk', href: 'https://cmdk.paco.me' },
    keyboard: [
      ['Type', 'Filters the items.'],
      ['ArrowDown / ArrowUp', 'Moves the highlight.'],
      ['Enter', 'Runs the highlighted item.'],
    ],
    a11y: ['`CommandDialog` has a visually hidden title and description; translate them with `title` / `description`.'],
  },
  'context-menu': {
    category: 'Overlays',
    upstream: radix('context-menu'),
    keyboard: [['Shift+F10 / Menu key', 'Opens the menu from the focused trigger.'], ...MENU_KEYS.slice(1)],
    a11y: ['Right-click is not discoverable: always offer the same actions somewhere visible.'],
  },
  'date-picker': {
    category: 'Dates',
    upstream: { label: 'react-day-picker', href: 'https://daypicker.dev' },
    keyboard: [
      ['Space / Enter', 'Opens the calendar from the trigger.'],
      ['Arrow keys', 'Moves between days.'],
      ['Esc', 'Closes the calendar.'],
    ],
    a11y: ['Give the trigger an `aria-label` or `Label htmlFor`; the selected date is its text.'],
  },
  dialog: {
    category: 'Overlays',
    upstream: radix('dialog'),
    keyboard: DIALOG_KEYS,
    a11y: [
      'Always render a `DialogTitle` (visually hidden if needed). Without a description, pass `aria-describedby={undefined}`.',
      'The close button label comes from `closeLabel`: translate it.',
    ],
  },
  drawer: {
    category: 'Overlays',
    upstream: { label: 'Vaul', href: 'https://vaul.emilkowal.ski' },
    keyboard: DIALOG_KEYS,
    a11y: ['Dragging is optional: Esc and a visible close button must also dismiss it.'],
  },
  'dropdown-menu': {
    category: 'Overlays',
    upstream: radix('dropdown-menu'),
    keyboard: MENU_KEYS,
  },
  empty: { category: 'Feedback', a11y: ['Put the next action (upload, create) in `EmptyContent` as a real button.'] },
  field: {
    category: 'Forms',
    a11y: [
      'Link the control with `FieldLabel htmlFor`. Set `data-invalid` on `Field` and `aria-invalid` on the control.',
      '`FieldError` renders `role="alert"`, so errors are announced.',
    ],
  },
  'file-picker': {
    category: 'Forms',
    keyboard: [['Space / Enter', 'Opens the file dialog from the dropzone.']],
    a11y: [
      'The dropzone is a `role="button"`; drag and drop is an extra, the file dialog always works.',
      'Remove buttons are labelled "Remove <file name>" (translate with `removeLabel`).',
    ],
  },
  form: {
    category: 'Forms',
    upstream: { label: 'React Hook Form', href: 'https://react-hook-form.com' },
    a11y: ['`FormControl` wires `id`, `aria-describedby` (description + message) and `aria-invalid` automatically.'],
  },
  'hover-card': {
    category: 'Overlays',
    upstream: radix('hover-card'),
    a11y: ['Hover cards are mouse-only previews; never put the only path to information or actions inside.'],
  },
  icon: {
    category: 'Data display',
    upstream: { label: 'Font Awesome', href: 'https://fontawesome.com/search?ic=free' },
    a11y: ['Decorative by default (`aria-hidden`). Pass `label` when the icon is the only content.'],
  },
  input: { category: 'Forms', a11y: ['Pair with a `Label htmlFor`; set `aria-invalid` to show the error style.'] },
  'input-group': {
    category: 'Forms',
    a11y: ['The group is `role="group"`; the input still needs its own label or `aria-label`.'],
  },
  'input-otp': {
    category: 'Forms',
    upstream: { label: 'input-otp', href: 'https://input-otp.rodz.dev' },
    keyboard: [
      ['Type / Paste', 'Fills the slots.'],
      ['Backspace', 'Clears the previous slot.'],
      ['ArrowLeft / ArrowRight', 'Moves between slots.'],
    ],
    a11y: ['One real `<input>` holds the value, so autofill from SMS (`autoComplete="one-time-code"`) works.'],
  },
  item: { category: 'Data display', a11y: ['Use `asChild` with a link to make the whole row one focusable target.'] },
  kbd: { category: 'Data display' },
  label: { category: 'Forms', upstream: radix('label') },
  menubar: {
    category: 'Navigation',
    upstream: radix('menubar'),
    keyboard: [['ArrowLeft / ArrowRight', 'Moves between top-level menus.'], ...MENU_KEYS],
  },
  modal: {
    category: 'Overlays',
    upstream: radix('dialog'),
    keyboard: DIALOG_KEYS,
    a11y: [
      '`title` becomes the accessible name, `description` the accessible description.',
      '`hideHeader` hides them visually but keeps them for screen readers.',
      'The `variant` icon is decorative; say the status in the title or description too.',
    ],
  },
  'native-select': {
    category: 'Forms',
    a11y: ['A real `<select>`: best on mobile, works without JavaScript, uses the OS picker.'],
  },
  'navigation-menu': {
    category: 'Navigation',
    upstream: radix('navigation-menu'),
    keyboard: [
      ['Tab', 'Moves between top-level items.'],
      ['Space / Enter', 'Opens a submenu.'],
      ['ArrowDown', 'Moves into an open submenu.'],
      ['Esc', 'Closes the submenu.'],
    ],
  },
  pagination: {
    category: 'Navigation',
    a11y: [
      'Renders a `nav` labelled "Pagination"; the current page link has `aria-current="page"`.',
      'Previous / next have translatable `label` and `ariaLabel` props.',
    ],
  },
  popover: {
    category: 'Overlays',
    upstream: radix('popover'),
    keyboard: [
      ['Space / Enter', 'Opens the popover from the trigger.'],
      ['Tab', 'Moves focus into and through the content.'],
      ['Esc', 'Closes it and returns focus to the trigger.'],
    ],
  },
  progress: {
    category: 'Feedback',
    upstream: radix('progress'),
    a11y: ['Give it an `aria-label` (e.g. "Upload progress"); it exposes `role="progressbar"` with the value.'],
  },
  'radio-group': {
    category: 'Forms',
    upstream: radix('radio-group'),
    keyboard: [
      ['Tab', 'Moves into the group, onto the checked item.'],
      ['Arrow keys', 'Moves to and checks the next / previous item.'],
    ],
  },
  resizable: {
    category: 'Layout',
    upstream: { label: 'react-resizable-panels', href: 'https://github.com/bvaughn/react-resizable-panels' },
    keyboard: [
      ['Arrow keys', 'Resizes the panels when a handle has focus.'],
      ['Home / End', 'Collapses / expands to the minimum / maximum.'],
    ],
  },
  'scroll-area': { category: 'Layout', upstream: radix('scroll-area') },
  select: {
    category: 'Forms',
    upstream: radix('select'),
    keyboard: [
      ['Space / Enter / ArrowDown', 'Opens the list.'],
      ['ArrowDown / ArrowUp', 'Moves between options.'],
      ['Enter', 'Selects the focused option.'],
      ['Letters', 'Jumps to the matching option.'],
    ],
  },
  separator: {
    category: 'Layout',
    upstream: radix('separator'),
    a11y: ['Decorative by default. Pass `decorative={false}` when it separates meaningful sections.'],
  },
  sheet: {
    category: 'Overlays',
    upstream: radix('dialog'),
    keyboard: DIALOG_KEYS,
    a11y: ['A sheet is a dialog: it needs a `SheetTitle`.'],
  },
  sidebar: {
    category: 'Navigation',
    keyboard: [['Ctrl/Cmd + B', 'Toggles the sidebar (change or disable with `keyboardShortcut`).']],
    a11y: [
      '`SidebarMenuButton isActive` sets `aria-current="page"`. Collapsed icon buttons show their `tooltip`.',
      'On small screens the sidebar is a sheet with a hidden title (`mobileTitle`).',
    ],
  },
  skeleton: {
    category: 'Feedback',
    a11y: ['Skeletons are silent: mark the loading region with `aria-busy="true"` while they show.'],
  },
  slider: {
    category: 'Forms',
    upstream: radix('slider'),
    keyboard: [
      ['Arrow keys', 'Changes the value by one step.'],
      ['PageUp / PageDown', 'Changes the value by a larger step.'],
      ['Home / End', 'Sets the minimum / maximum.'],
    ],
    a11y: ['Label every thumb with `thumbLabels` (e.g. "Minimum price", "Maximum price").'],
  },
  spinner: {
    category: 'Feedback',
    a11y: [
      'Rendered as an image labelled by `label` (default "Loading"). Pass `label=""` when the surrounding control already announces loading, as `Button loading` does.',
    ],
  },
  switch: {
    category: 'Forms',
    upstream: radix('switch'),
    keyboard: [['Space / Enter', 'Toggles the switch.']],
    a11y: ['Use a switch for settings that apply immediately; use a checkbox inside forms that are submitted.'],
  },
  table: {
    category: 'Data display',
    a11y: [
      'Use `TableCaption` or an `aria-label` to name the table.',
      'For sortable columns, set `aria-sort` on the header cell (see the data-table example).',
    ],
  },
  tabs: {
    category: 'Navigation',
    upstream: radix('tabs'),
    keyboard: [
      ['Tab', 'Moves focus to the active tab, then into the panel.'],
      ['ArrowLeft / ArrowRight', 'Moves to the previous / next tab.'],
      ['Home / End', 'Moves to the first / last tab.'],
    ],
  },
  textarea: { category: 'Forms', a11y: ['Pair with a `Label htmlFor`; set `aria-invalid` to show the error style.'] },
  typography: {
    category: 'Data display',
    a11y: [
      '`Heading level` sets the real `<h1>`–`<h6>`; `size` only changes the look. Keep levels in order for screen-reader navigation.',
      'Color variants of `Text` are not the only signal: keep the meaning in the words.',
    ],
  },
  toaster: {
    category: 'Feedback',
    upstream: { label: 'Sonner', href: 'https://sonner.emilkowal.ski' },
    keyboard: [['Alt + T', 'Moves focus to the toasts.']],
    a11y: ['Toasts disappear: never put the only copy of important information or a required action in one.'],
  },
  toggle: {
    category: 'Actions',
    upstream: radix('toggle'),
    keyboard: [['Space / Enter', 'Toggles the pressed state.']],
    a11y: ['Exposes `aria-pressed`. Icon-only toggles need an `aria-label`.'],
  },
  'toggle-group': {
    category: 'Actions',
    upstream: radix('toggle-group'),
    keyboard: [
      ['Tab', 'Moves into the group.'],
      ['Arrow keys', 'Moves between items.'],
      ['Space / Enter', 'Toggles the focused item.'],
    ],
  },
  tooltip: {
    category: 'Overlays',
    upstream: radix('tooltip'),
    keyboard: [
      ['Tab', 'Focusing the trigger opens the tooltip.'],
      ['Esc', 'Closes it.'],
    ],
    a11y: ['Tooltips are supplementary: they do not open on touch. Never hide required information in one.'],
  },
};

type RegistryItem = { name: string; type: string; title: string; description: string; dependencies?: string[] };

const items = (registry.items as RegistryItem[]).filter((item) => item.type === 'registry:ui');

export type ComponentEntry = ComponentDoc & {
  name: string;
  title: string;
  description: string;
  dependencies: string[];
};

export const COMPONENT_LIST: ComponentEntry[] = items
  .filter((item) => COMPONENTS[item.name])
  .map((item) => ({
    name: item.name,
    title: item.title,
    description: item.description,
    dependencies: item.dependencies ?? [],
    ...COMPONENTS[item.name],
  }))
  .sort((a, b) => a.title.localeCompare(b.title));

export function getComponent(name: string) {
  return COMPONENT_LIST.find((component) => component.name === name);
}
