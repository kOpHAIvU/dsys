import { useState } from 'react';

import { Combobox, Field, FieldError, FieldLabel } from '@/index';

/** Basic
 * Searchable single select. Click the selected option again to clear it. */
export function Basic() {
  const [value, setValue] = useState('');
  return (
    <Combobox
      aria-label="Framework"
      placeholder="Select framework"
      searchPlaceholder="Search framework…"
      value={value}
      onValueChange={setValue}
      options={[
        { value: 'react', label: 'React' },
        { value: 'vue', label: 'Vue' },
        { value: 'svelte', label: 'Svelte' },
        { value: 'angular', label: 'Angular', disabled: true },
        { value: 'solid', label: 'SolidJS' },
      ]}
    />
  );
}

/** Keywords and translation
 * `keywords` adds search terms; every text is a prop. */
export function Translated() {
  return (
    <Combobox
      aria-label="Quốc gia"
      placeholder="Chọn quốc gia"
      searchPlaceholder="Tìm…"
      emptyText="Không tìm thấy."
      defaultValue="vn"
      options={[
        { value: 'vn', label: 'Việt Nam', keywords: ['vietnam', 'vn'] },
        { value: 'jp', label: 'Nhật Bản', keywords: ['japan', 'jp'] },
        { value: 'us', label: 'Hoa Kỳ', keywords: ['united states', 'usa'] },
      ]}
    />
  );
}

/** In a field with error
 * Link it to a label with `id`; `aria-invalid` shows the error style. */
export function InField() {
  return (
    <Field data-invalid className="w-auto">
      <FieldLabel htmlFor="cb-owner">Owner</FieldLabel>
      <Combobox
        id="cb-owner"
        aria-invalid
        placeholder="Assign an owner"
        options={[
          { value: 'vu', label: 'Vu Le' },
          { value: 'kophaivu', label: 'KoPhaiVu' },
          { value: 'bao', label: 'Gia Bao' },
          { value: 'pepe', label: 'Pepe' },
        ]}
      />
      <FieldError>Choose who owns this document.</FieldError>
    </Field>
  );
}
