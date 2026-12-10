import { describe, expect, it } from 'vitest';

import { NAV } from '../site/layout/nav';
import { rankEntries } from '../site/lib/search';

const items = NAV.flatMap((group) => group.items);

const search = (query: string) => rankEntries(items, query).map((item) => item.title);

describe('docs search', () => {
  it.each([
    ['button', 'Button'],
    ['card', 'Card'],
    ['dialog', 'Dialog'],
    ['input', 'Input'],
    ['select', 'Select'],
    ['sheet', 'Sheet'],
    ['tabs', 'Tabs'],
    ['table', 'Table'],
    ['tooltip', 'Tooltip'],
    ['Alert dialog', 'Alert Dialog'],
    ['input-otp', 'Input Otp'],
  ])('"%s" ranks %s first', (query, title) => {
    expect(search(query)[0]).toBe(title);
  });

  it('ranks an exact title above partial title matches', () => {
    expect(search('card').slice(0, 2)).toEqual(['Card', 'Hover Card']);
  });

  it('does not match letters scattered through descriptions', () => {
    expect(search('card').length).toBeLessThan(10);
    expect(search('sheet')[0]).toBe('Sheet');
    expect(search('tabs')).not.toContain('Typography');
  });

  it('still finds pages by keyword and tolerates abbreviations', () => {
    expect(search('dark mode')[0]).toBe('Tokens');
    expect(search('install')[0]).toBe('Getting started');
    expect(search('dlg')).toContain('Dialog');
  });
});
