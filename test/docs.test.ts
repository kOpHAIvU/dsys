import { readdirSync } from 'node:fs';

import { COMPONENT_LIST } from '../site/data/components';
import { getExamples } from '../site/lib/examples';

const components = readdirSync('src/components/ui')
  .filter((file) => file.endsWith('.tsx'))
  .map((file) => file.replace('.tsx', ''));

describe('docs site data', () => {
  it('lists every component', () => {
    expect(COMPONENT_LIST.map((c) => c.name).sort()).toEqual([...components].sort());
  });

  it.each(components)('%s has at least 3 parsed, self-contained examples', (name) => {
    const examples = getExamples(name);
    expect(examples.length).toBeGreaterThanOrEqual(3);

    for (const example of examples) {
      expect(example.title).not.toBe('');
      expect(typeof example.Component).toBe('function');
      // Code shows one example only, imports come from the package, never from the repo alias.
      expect(example.code.match(/^export function /gm)).toHaveLength(1);
      expect(example.code).not.toContain("'@/index'");
      expect(example.code).toContain("from '@vulh/dsys'");
    }
  });
});
