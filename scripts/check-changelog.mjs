// Fails when package.json's version has no "## <version>" section in CHANGELOG.md.
import { readFileSync } from 'node:fs';

const { version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const changelog = readFileSync(new URL('../CHANGELOG.md', import.meta.url), 'utf8');
const escaped = version.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

if (!new RegExp(`^## ${escaped}(\\s|$)`, 'm').test(changelog)) {
  console.error(`CHANGELOG.md has no "## ${version}" section. Add release notes for this version.`);
  process.exit(1);
}
console.log(`CHANGELOG.md has notes for ${version}.`);
