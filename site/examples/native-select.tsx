import { Field, FieldError, FieldLabel, NativeSelect, NativeSelectOptGroup, NativeSelectOption } from '@/index';

/** Basic
 * A real `<select>` with the OS picker: best on mobile. */
export function Basic() {
  return (
    <NativeSelect aria-label="Status" defaultValue="pending">
      <NativeSelectOption value="draft">Draft</NativeSelectOption>
      <NativeSelectOption value="pending">Pending</NativeSelectOption>
      <NativeSelectOption value="signed">Signed</NativeSelectOption>
    </NativeSelect>
  );
}

/** Groups
 * `NativeSelectOptGroup` for sections. */
export function Groups() {
  return (
    <NativeSelect aria-label="Time zone" defaultValue="Asia/Ho_Chi_Minh">
      <NativeSelectOptGroup label="Asia">
        <NativeSelectOption value="Asia/Ho_Chi_Minh">Ho Chi Minh City (GMT+7)</NativeSelectOption>
        <NativeSelectOption value="Asia/Tokyo">Tokyo (GMT+9)</NativeSelectOption>
      </NativeSelectOptGroup>
      <NativeSelectOptGroup label="Europe">
        <NativeSelectOption value="Europe/London">London (GMT+0)</NativeSelectOption>
        <NativeSelectOption value="Europe/Paris">Paris (GMT+1)</NativeSelectOption>
      </NativeSelectOptGroup>
    </NativeSelect>
  );
}

/** In a field, invalid and disabled
 * Works with `Field`, `aria-invalid` and `disabled`. */
export function States() {
  return (
    <div className="flex flex-col gap-4">
      <Field data-invalid className="w-auto">
        <FieldLabel htmlFor="ns-country">Country</FieldLabel>
        <NativeSelect id="ns-country" aria-invalid defaultValue="">
          <NativeSelectOption value="" disabled>
            Select a country
          </NativeSelectOption>
          <NativeSelectOption value="vn">Việt Nam</NativeSelectOption>
        </NativeSelect>
        <FieldError>Country is required.</FieldError>
      </Field>
      <NativeSelect aria-label="Disabled" disabled>
        <NativeSelectOption>Disabled</NativeSelectOption>
      </NativeSelect>
    </div>
  );
}
