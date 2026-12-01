---
name: release
description: Version and publish @vulh/dsys to npm and rebuild the shadcn registry. Use when the user asks to release, publish, bump the version, or cut a new version of the design system.
---

# Release

1. Make sure the working tree is clean and `npm run check` passes.
2. Each merged PR already bumped `package.json` and added a dated `## <version> - <YYYY-MM-DD>` section to
   `CHANGELOG.md` (see AGENTS.md → Release). If the current version has no section, add one now:
   - **patch**: fixes and style tweaks that keep the API.
   - **minor**: new components, variants or props.
   - **major**: renamed/removed exports, props or variants; token renames.
3. `npm run registry:build` and commit `registry.json` + `public/r/` if they changed.
4. On `main`, tag the release: `git tag v<version>` (the version is already in `package.json`).
5. If several versions were merged since the last publish, publishing the latest one is enough.
6. Ask the user before publishing (it is public and irreversible for that version), then
   `npm publish --access public` (`prepublishOnly` re-runs the checks). Requires `npm login` with access to `@vulh`.
7. `git push origin v<version>`, then redeploy the static host serving `public/r` if the registry changed.
