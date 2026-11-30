import '@testing-library/jest-dom/vitest';

// jsdom has no ResizeObserver; Radix (e.g. Slider) measures elements with it.
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
};
