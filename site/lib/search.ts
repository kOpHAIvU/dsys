import { defaultFilter } from 'cmdk';

/** What the docs search matches an entry against, from most to least important. */
export type SearchEntry = {
  title: string;
  /** Short aliases: the component slug, synonyms ("modal" for Dialog…). */
  keywords?: string[];
  /** Longer prose; only whole-word (prefix) matches count, so it never outranks a title. */
  description?: string;
};

const normalize = (text: string) =>
  text
    .toLowerCase()
    .replace(/[-_/]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const words = (text: string) => normalize(text).split(' ').filter(Boolean);

/** Every query token starts some word of `text`. */
const tokensStartWords = (tokens: string[], text: string) => {
  const haystack = words(text);
  return tokens.every((token) => haystack.some((word) => word.startsWith(token)));
};

/**
 * Scores an entry for the docs search (0 = hidden, higher = ranked first). Tiers:
 * title exact > title prefix > title word prefix > title substring > keyword > description words > fuzzy title.
 * cmdk's default filter alone fuzzy-matches the whole value + keywords, so letters scattered through a long
 * description ranked as high as the component you typed.
 */
export function scoreEntry(entry: SearchEntry, search: string): number {
  const query = normalize(search);
  if (!query) return 1;
  const tokens = query.split(' ');
  const title = normalize(entry.title);
  const keywords = (entry.keywords ?? []).map(normalize);

  if (title === query) return 1;
  if (title.startsWith(query)) return 0.95;
  if (tokensStartWords(tokens, title)) return 0.9;
  if (title.includes(query)) return 0.85;

  if (keywords.some((keyword) => keyword === query)) return 0.8;
  if (keywords.some((keyword) => keyword.startsWith(query))) return 0.75;
  if (tokensStartWords(tokens, [title, ...keywords].join(' '))) return 0.7;

  if (tokensStartWords(tokens, [title, ...keywords, entry.description ?? ''].join(' '))) return 0.5;

  // Typo-tolerant fallback on the title only (e.g. "dlg" → Dialog), always below real matches.
  return defaultFilter(entry.title, search) * 0.3;
}

/** Entries that match `search`, best first (stable for ties, so nav order breaks them). */
export function rankEntries<T extends SearchEntry>(entries: T[], search: string): T[] {
  return entries
    .map((entry) => ({ entry, score: scoreEntry(entry, search) }))
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((result) => result.entry);
}
