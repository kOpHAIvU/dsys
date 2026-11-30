import {
  Button,
  Checkbox,
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  Input,
  RadioGroup,
  RadioGroupItem,
  Switch,
  Textarea,
} from '@/index';

/** Form layout
 * `FieldGroup` spaces fields; descriptions and errors sit under the control. */
export function FormLayout() {
  return (
    <form className="w-full max-w-md" onSubmit={(event) => event.preventDefault()}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="f-name">Full name</FieldLabel>
          <Input id="f-name" placeholder="Vu Le" />
        </Field>
        <Field data-invalid>
          <FieldLabel htmlFor="f-email">Email</FieldLabel>
          <Input id="f-email" type="email" aria-invalid defaultValue="vulh@" />
          <FieldError>Enter a complete email address.</FieldError>
        </Field>
        <Field>
          <FieldLabel htmlFor="f-note">Note</FieldLabel>
          <Textarea id="f-note" placeholder="Anything signers should know" />
          <FieldDescription>Shown at the top of the signing page.</FieldDescription>
        </Field>
        <Field orientation="horizontal">
          <Button type="submit">Save</Button>
          <Button variant="outline" type="button">
            Cancel
          </Button>
        </Field>
      </FieldGroup>
    </form>
  );
}

/** Fieldset with choices
 * `FieldSet` + `FieldLegend` group radio or checkbox options. */
export function Choices() {
  return (
    <FieldSet className="w-full max-w-md">
      <FieldLegend>Signing order</FieldLegend>
      <FieldDescription>Decide who signs first.</FieldDescription>
      <RadioGroup defaultValue="any" aria-label="Signing order">
        <Field orientation="horizontal">
          <RadioGroupItem value="any" id="f-any" />
          <FieldLabel htmlFor="f-any" className="font-normal">
            Any order
          </FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <RadioGroupItem value="sequential" id="f-seq" />
          <FieldLabel htmlFor="f-seq" className="font-normal">
            One after another
          </FieldLabel>
        </Field>
      </RadioGroup>
    </FieldSet>
  );
}

/** Horizontal settings
 * Label and description beside a switch or checkbox. */
export function Settings() {
  return (
    <FieldGroup className="w-full max-w-md">
      <Field orientation="horizontal">
        <FieldContent>
          <FieldLabel htmlFor="f-reminders">Reminders</FieldLabel>
          <FieldDescription>Email signers every 3 days.</FieldDescription>
        </FieldContent>
        <Switch id="f-reminders" defaultChecked />
      </Field>
      <FieldSeparator />
      <Field orientation="horizontal">
        <Checkbox id="f-copy" defaultChecked />
        <FieldContent>
          <FieldLabel htmlFor="f-copy">Send me a copy</FieldLabel>
          <FieldDescription>Get the signed PDF by email.</FieldDescription>
        </FieldContent>
      </Field>
    </FieldGroup>
  );
}
