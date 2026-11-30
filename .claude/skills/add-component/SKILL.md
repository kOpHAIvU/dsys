---
name: add-component
description: Add or port a component to @vulh/dsys (shadcn/ui + Radix + Tailwind v4 + Font Awesome). Use when the user asks to add a new component, port one from shadcn/ui, or change a component's variants or API.
---

# Add a component

1. **Start from shadcn/ui** when an equivalent exists (https://ui.shadcn.com/docs/components). Copy the "new-york"
   source, then adapt it:
   - Replace every `lucide-react` icon with Font Awesome: `import { faChevronDown } from '@fortawesome/free-solid-svg-icons'`
     and render `<Icon icon={faChevronDown} size="xs" />` from `@/components/ui/icon`.
   - Import Radix from the meta package: `import { Popover as PopoverPrimitive } from 'radix-ui'`.
   - Keep `@/lib/utils` and `@/components/ui/*` import paths (the registry rewrites them).
   - Swap any hard-coded color for a token (`bg-primary`, `text-destructive`, `bg-success`, …).
   - Turn hard-coded English (e.g. "Close", "Loading") into props with English defaults.
2. **File**: `src/components/ui/<kebab-name>.tsx`, function components, `data-slot` on every part, named exports
   (`export { Foo, FooTrigger, fooVariants }`).
3. **Export** it from `src/index.ts` (keep alphabetical order).
4. **New npm dependency?** `npm i <pkg>` (runtime) and keep peers (React, Font Awesome) as peer deps only.
5. **Docs**: add an entry (category, upstream link, keyboard, a11y notes) to `site/data/components.ts`, and
   `site/examples/<name>.tsx` with 3+ exported examples (JSDoc first line = title, rest = description; keep each
   example self-contained). Add live controls in `site/data/playgrounds.tsx` when the component has variants. Run
   `npm run docs:props` to refresh the props tables.
6. **Test**: add cases to `test/` (render, role/label queries, one interaction).
7. **Registry**: add a one-line description in `scripts/generate-registry.mjs` (`DESCRIPTIONS`) and run
   `npm run registry:build`.
8. **Verify**: `npm run check` must pass. Note the addition under "Unreleased" in `CHANGELOG.md`.
