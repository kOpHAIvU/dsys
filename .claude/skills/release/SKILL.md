---
name: release
description: Version and publish @vulh/dsys to npm and rebuild the shadcn registry. Use when the user asks to release, publish, bump the version, or cut a new version of the design system.
---

# Release

1. Make sure the working tree is clean and `npm run check` passes.
2. Pick the bump from `CHANGELOG.md` → "Unreleased":
   - **patch**: fixes and style tweaks that keep the API.
   - **minor**: new components, variants or props.
   - **major**: renamed/removed exports, props or variants; token renames.
3. Move the "Unreleased" notes under a new `## <version> - <YYYY-MM-DD>` heading.
4. `npm run registry:build` and commit `registry.json` + `public/r/` with the changelog.
5. `npm version <patch|minor|major>` (creates the commit + git tag).
6. Ask the user before publishing (it is public and irreversible for that version), then
   `npm publish --access public` (`prepublishOnly` re-runs the checks). Requires `npm login` with access to `@vulh`.
7. `git push --follow-tags`, then redeploy the static host serving `public/r` if the registry changed.
