import {
  faAlignCenter,
  faAlignLeft,
  faAlignRight,
  faBold,
  faCopy,
  faFileLines,
  faGear,
  faItalic,
  faMagnifyingGlass,
  faMinus,
  faPlus,
  faUnderline,
} from '@fortawesome/free-solid-svg-icons';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

import {
  Button,
  ButtonGroup,
  ButtonGroupText,
  Checkbox,
  Combobox,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Icon,
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
  Kbd,
  NativeSelect,
  NativeSelectOption,
  RadioGroup,
  RadioGroupItem,
  Slider,
  toast,
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
} from '@/index';

import { Section } from './section';

const FRAMEWORKS = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'svelte', label: 'Svelte' },
  { value: 'angular', label: 'Angular', disabled: true },
  { value: 'solid', label: 'SolidJS' },
];

function ProfileForm() {
  const form = useForm<{ username: string }>({ defaultValues: { username: '' } });
  return (
    <Form {...form}>
      <form
        className="w-full max-w-sm space-y-4"
        onSubmit={form.handleSubmit((values) => toast.success(`Saved ${values.username}`))}
      >
        <FormField
          control={form.control}
          name="username"
          rules={{ required: 'Username is required', minLength: { value: 3, message: 'At least 3 characters' } }}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <FormControl>
                <Input placeholder="vulh" {...field} />
              </FormControl>
              <FormDescription>Your public display name.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">Save profile</Button>
      </form>
    </Form>
  );
}

export function FormsDemo() {
  const [price, setPrice] = useState([20, 80]);
  const [commandOpen, setCommandOpen] = useState(false);
  const [framework, setFramework] = useState('');

  return (
    <>
      <Section title="Radio, slider & toggles">
        <RadioGroup defaultValue="pro" aria-label="Plan" className="w-40">
          {['free', 'pro', 'team'].map((plan) => (
            <div key={plan} className="flex items-center gap-2">
              <RadioGroupItem value={plan} id={`plan-${plan}`} disabled={plan === 'team'} />
              <label htmlFor={`plan-${plan}`} className="text-sm capitalize">
                {plan}
              </label>
            </div>
          ))}
        </RadioGroup>
        <div className="w-64 space-y-4">
          <Slider defaultValue={[40]} aria-label="Volume" thumbLabels={['Volume']} />
          <Slider value={price} onValueChange={setPrice} thumbLabels={['Minimum price', 'Maximum price']} />
          <p className="text-sm text-muted-foreground">
            ${price[0]} – ${price[1]}
          </p>
          <Slider defaultValue={[50]} disabled thumbLabels={['Disabled']} />
        </div>
        <div className="flex flex-col gap-3">
          <div className="flex gap-1">
            <Toggle aria-label="Bold">
              <Icon icon={faBold} />
            </Toggle>
            <Toggle variant="outline" aria-label="Italic">
              <Icon icon={faItalic} />
            </Toggle>
            <Toggle size="sm" aria-label="Underline">
              <Icon icon={faUnderline} />
            </Toggle>
            <Toggle disabled aria-label="Disabled">
              <Icon icon={faBold} />
            </Toggle>
          </div>
          <ToggleGroup type="single" variant="outline" defaultValue="left" aria-label="Text alignment">
            <ToggleGroupItem value="left" aria-label="Align left">
              <Icon icon={faAlignLeft} />
            </ToggleGroupItem>
            <ToggleGroupItem value="center" aria-label="Align center">
              <Icon icon={faAlignCenter} />
            </ToggleGroupItem>
            <ToggleGroupItem value="right" aria-label="Align right">
              <Icon icon={faAlignRight} />
            </ToggleGroupItem>
          </ToggleGroup>
          <ToggleGroup type="multiple" aria-label="Formatting">
            <ToggleGroupItem value="bold" aria-label="Bold">
              <Icon icon={faBold} />
            </ToggleGroupItem>
            <ToggleGroupItem value="italic" aria-label="Italic">
              <Icon icon={faItalic} />
            </ToggleGroupItem>
          </ToggleGroup>
        </div>
      </Section>

      <Section title="Button group & input group">
        <div className="flex flex-col gap-3">
          <ButtonGroup aria-label="Zoom">
            <Button variant="outline" size="icon" aria-label="Zoom out">
              <Icon icon={faMinus} />
            </Button>
            <ButtonGroupText>100%</ButtonGroupText>
            <Button variant="outline" size="icon" aria-label="Zoom in">
              <Icon icon={faPlus} />
            </Button>
          </ButtonGroup>
          <ButtonGroup aria-label="Invite">
            <Input placeholder="email@example.com" aria-label="Email" />
            <Button variant="outline">Invite</Button>
          </ButtonGroup>
          <ButtonGroup orientation="vertical" aria-label="Stack">
            <Button variant="outline">Top</Button>
            <Button variant="outline">Bottom</Button>
          </ButtonGroup>
        </div>
        <div className="flex w-80 flex-col gap-3">
          <InputGroup>
            <InputGroupInput placeholder="Search documents" aria-label="Search documents" />
            <InputGroupAddon>
              <Icon icon={faMagnifyingGlass} />
            </InputGroupAddon>
            <InputGroupAddon align="inline-end">12 results</InputGroupAddon>
          </InputGroup>
          <InputGroup>
            <InputGroupAddon>
              <InputGroupText>https://</InputGroupText>
            </InputGroupAddon>
            <InputGroupInput placeholder="example.com" aria-label="Website" />
            <InputGroupAddon align="inline-end">
              <InputGroupButton size="icon-xs" aria-label="Copy" onClick={() => toast('Copied')}>
                <Icon icon={faCopy} />
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
          <InputGroup>
            <InputGroupTextarea placeholder="Add a note to the signer…" aria-label="Note" />
            <InputGroupAddon align="block-end">
              <InputGroupText className="ml-auto">0/280</InputGroupText>
              <InputGroupButton variant="default" size="sm">
                Send
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        </div>
      </Section>

      <Section title="Field, native select & OTP">
        <FieldSet className="w-full max-w-md">
          <FieldLegend>Notifications</FieldLegend>
          <FieldDescription>Choose how you hear about signatures.</FieldDescription>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="field-name">Full name</FieldLabel>
              <Input id="field-name" placeholder="Vu Le" />
              <FieldDescription>As it appears on contracts.</FieldDescription>
            </Field>
            <Field data-invalid>
              <FieldLabel htmlFor="field-email">Email</FieldLabel>
              <Input id="field-email" aria-invalid defaultValue="not-an-email" />
              <FieldError>Enter a valid email address.</FieldError>
            </Field>
            <FieldSeparator>or</FieldSeparator>
            <Field orientation="horizontal">
              <Checkbox id="field-digest" defaultChecked />
              <FieldContent>
                <FieldLabel htmlFor="field-digest">Weekly digest</FieldLabel>
                <FieldDescription>A summary every Monday.</FieldDescription>
              </FieldContent>
            </Field>
            <Field>
              <FieldLabel htmlFor="field-status">Default status</FieldLabel>
              <NativeSelect id="field-status" defaultValue="draft">
                <NativeSelectOption value="draft">Draft</NativeSelectOption>
                <NativeSelectOption value="pending">Pending</NativeSelectOption>
                <NativeSelectOption value="signed">Signed</NativeSelectOption>
              </NativeSelect>
            </Field>
          </FieldGroup>
        </FieldSet>
        <Field className="w-auto">
          <FieldLabel htmlFor="otp">Verification code</FieldLabel>
          <InputOTP id="otp" maxLength={6} onComplete={(code) => toast.success(`Code ${code}`)}>
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
            </InputOTPGroup>
            <InputOTPSeparator />
            <InputOTPGroup>
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
        </Field>
      </Section>

      <Section title="Combobox, command & form">
        <div className="space-y-2">
          <Combobox
            aria-label="Framework"
            options={FRAMEWORKS}
            value={framework}
            onValueChange={setFramework}
            placeholder="Select framework"
            searchPlaceholder="Search framework…"
          />
          <Combobox aria-label="Disabled" options={FRAMEWORKS} disabled placeholder="Disabled" />
        </div>
        <Button variant="outline" onClick={() => setCommandOpen(true)}>
          Command palette <Kbd>Ctrl K</Kbd>
        </Button>
        <CommandDialog open={commandOpen} onOpenChange={setCommandOpen}>
          <CommandInput placeholder="Type a command or search…" />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Documents">
              <CommandItem onSelect={() => setCommandOpen(false)}>
                <Icon icon={faFileLines} /> Contract.pdf
              </CommandItem>
              <CommandItem onSelect={() => setCommandOpen(false)}>
                <Icon icon={faFileLines} /> Invoice-0042.pdf
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Settings">
              <CommandItem onSelect={() => setCommandOpen(false)}>
                <Icon icon={faGear} /> Preferences <CommandShortcut>⌘,</CommandShortcut>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </CommandDialog>
        <ProfileForm />
      </Section>
    </>
  );
}
