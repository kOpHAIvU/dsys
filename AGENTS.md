# AGENTS.md: @vulh/dsys

Guide for Claude / Cursor agents working in this repository.

React component library: shadcn/ui-style components on Radix UI (`radix-ui` meta package), Tailwind CSS v4,
Font Awesome icons. Published as an npm package **and** as a shadcn registry.

## Commands

```bash
npm run dev             # playground (Vite) on :5173
npm test                # vitest
npm run lint            # ESLint 9 flat config + Prettier
npm run typecheck
npm run build           # tsup (ESM/CJS/d.ts) + CSS (theme, tokens, precompiled styles.css)
npm run registry:build  # regenerate registry.json + public/r
npm run check           # all of the above, required before publish
```

## Conventions

- **One component per file** in `src/components/ui/<kebab-name>.tsx`, function components (no `forwardRef`; React 19
  passes `ref` as a prop), `data-slot="<name>"` on the root of every part.
- **Imports** use the `@/` alias (`@/lib/utils`, `@/components/ui/icon`) so the shadcn registry can rewrite them for
  consumers. Never use relative `../` imports between components.
- **Icons**: always Font Awesome via `<Icon icon={faX} />` from `@/components/ui/icon`. No lucide, no inline SVG icons.
  Icons are decorative unless given `label`.
- **Styling**: Tailwind classes + `cva` variants; merge with `cn()`. Colors only through semantic tokens
  (`bg-primary`, `text-muted-foreground`, `bg-success`…), never raw hex or Tailwind palette colors in components.
  New tokens go in `styles/tokens.css` (light **and** dark) and `styles/theme.css` (`@theme inline`).
- **Radix states**: style with `data-[state=open]:…`, `data-[side=bottom]:…`, `data-[disabled]:…`.
- **Accessibility**: keep Radix semantics, `focus-visible:ring-[3px] focus-visible:ring-ring/50`, `aria-invalid`
  styling on form controls, `sr-only` text for icon-only buttons. User-facing default strings (e.g. `closeLabel`)
  must be overridable props, since consumers translate them.
- **Public API**: export every component from `src/index.ts`; run `npm run registry:build` after adding/removing a
  component or changing its imports.
- **Tests** live in `test/`, using Testing Library queries by role/label.

## Release

Bump with `npm version <patch|minor|major>`, add a `CHANGELOG.md` entry, `npm publish --access public`.
Breaking changes (renamed props/variants, removed exports) need a major bump.

## Skills

| Skill                                                  | Use when                      |
| ------------------------------------------------------ | ----------------------------- |
| [add-component](.claude/skills/add-component/SKILL.md) | Adding or porting a component |
| [release](.claude/skills/release/SKILL.md)             | Versioning and publishing     |
