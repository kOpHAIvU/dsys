# @vulh/dsys

vulh's design system: **shadcn/ui-style components** on **Radix UI**, styled with **Tailwind CSS v4**, using **Font Awesome** for every icon.

It ships two ways (same idea as shadcn's own registry):

1. **npm package**: `import { Button } from '@vulh/dsys'`. Precompiled ESM + CJS + types.
2. **shadcn registry**: `npx shadcn add @vulh/button` copies the source into your app so you own and tweak it.

---

## Components

59 components, plus `cn()` and `useIsMobile()`:

- **Actions**: Button, Button Group, Toggle, Toggle Group
- **Forms**: Checkbox, Combobox, Command, Field, File Picker, Form, Input, Input Group, Input Otp, Label, Native Select, Radio Group, Select, Slider, Switch, Textarea
- **Overlays**: Alert Dialog, Context Menu, Dialog, Drawer, Dropdown Menu, Hover Card, Modal, Popover, Sheet, Tooltip
- **Navigation**: Breadcrumb, Menubar, Navigation Menu, Pagination, Sidebar, Tabs
- **Layout**: Accordion, Aspect Ratio, Card, Collapsible, Resizable, Scroll Area, Separator
- **Data display**: Avatar, Badge, Carousel, Chart, Icon, Item, Kbd, Table
- **Feedback**: Alert, Empty, Progress, Skeleton, Spinner, Toaster
- **Dates**: Calendar, Date Picker

Run `npm run dev` for the docs site: a page per component with a live playground, props tables, examples and
accessibility notes, plus tokens, icons and a kitchen-sink page.

---

## 1. Install (npm package)

```bash
npm i @vulh/dsys @fortawesome/fontawesome-svg-core @fortawesome/free-solid-svg-icons @fortawesome/react-fontawesome
```

Peer dependencies: `react >= 18`, `react-dom >= 18`, Font Awesome 6/7. Tailwind v4 is optional (see below).

### 1a. App already uses Tailwind v4 (recommended)

```css
/* src/index.css */
@import 'tailwindcss';
@import '@vulh/dsys/theme.css';
```

`theme.css` brings the tokens, the dark variant and the `@theme` mapping, and tells Tailwind to scan the package's
compiled components, so only the classes you use end up in your CSS. It does **not** import Tailwind itself: your app
owns the single Tailwind instance.

### 1b. App without Tailwind v4 (Tailwind 3, CSS modules, plain CSS)

```ts
// src/index.tsx
import '@vulh/dsys/styles.css';
```

`styles.css` is precompiled (Tailwind preflight + every component class + tokens). Simple, but larger, and it
includes Tailwind's CSS reset.

### Use

```tsx
import { faFloppyDisk } from '@fortawesome/free-solid-svg-icons';
import { Button, Icon, Toaster, toast } from '@vulh/dsys';

export function SaveButton() {
  return (
    <>
      <Button onClick={() => toast.success('Saved')}>
        <Icon icon={faFloppyDisk} /> Save
      </Button>
      <Toaster />
    </>
  );
}
```

Dark mode: add the `dark` class to `<html>` (or any ancestor).

---

## 2. Use the shadcn registry

Host the built registry (`public/r/*.json`) anywhere static (GitHub Pages, Vercel, a raw GitHub URL), then map the
`@vulh` namespace in the consuming app's `components.json`:

```json
{
  "registries": {
    "@vulh": "https://<your-host>/r/{name}.json"
  }
}
```

```bash
npx shadcn add @vulh/theme      # tokens.css + theme.css → styles/dsys/
npx shadcn add @vulh/button @vulh/dialog
```

Internal dependencies (`@vulh/utils`, `@vulh/icon`, `@vulh/spinner`, …) are installed automatically.

---

## 3. Theming

All colors are CSS variables in [`styles/tokens.css`](styles/tokens.css) (`:root` = light, `.dark` = dark).
Override any of them after importing the theme:

```css
:root {
  --primary: oklch(0.6 0.2 150); /* green brand */
  --radius: 0.5rem;
}
```

Semantic colors available as Tailwind utilities: `background`, `foreground`, `card`, `popover`, `primary`,
`secondary`, `muted`, `accent`, `destructive`, `success`, `warning`, `info`, `border`, `input`, `ring`
(e.g. `bg-success text-success-foreground`).

---

## 4. Develop

```bash
npm install
npm run dev              # docs site at http://localhost:5173
npm test                 # vitest + Testing Library
npm run lint             # ESLint 9 + Prettier
npm run typecheck
npm run build            # dist/: index.js, index.cjs, index.d.ts, theme.css, tokens.css, styles.css
npm run registry:build   # registry.json + public/r/*.json
npm run docs:check       # docs data + examples exist for every component
npm run check            # typecheck + lint + docs:check + test + build (runs before publish)
```

Project layout:

```
src/components/ui/   one file per component (shadcn style, data-slot attributes)
src/lib/utils.ts     cn()
src/index.ts         public barrel
styles/              tokens.css, theme.css (Tailwind v4), standalone.css (→ dist/styles.css)
site/                docs site (Vite): pages, examples/<name>.tsx, data/components.ts
scripts/             build-css, generate-registry, generate-props, check-docs
public/r/            built shadcn registry (commit it so it can be hosted)
```

Adding a component: see [`.claude/skills/add-component/SKILL.md`](.claude/skills/add-component/SKILL.md).

---

## 5. Publish

```bash
npm login                  # needs access to the @vulh scope
npm version patch          # or minor / major
npm publish --access public
```

`prepublishOnly` runs `npm run check` first. Update [`CHANGELOG.md`](CHANGELOG.md) with each release.

## License

MIT
