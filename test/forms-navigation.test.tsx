import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useForm } from 'react-hook-form';

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  ButtonGroup,
  Calendar,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  Combobox,
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
  DatePicker,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  Item,
  ItemContent,
  ItemTitle,
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
  NativeSelect,
  NativeSelectOption,
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  RadioGroup,
  RadioGroupItem,
  Sidebar,
  SidebarContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  Slider,
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
} from '@/index';

describe('selection controls', () => {
  it('selects a radio option', async () => {
    const user = userEvent.setup();
    render(
      <RadioGroup defaultValue="a" aria-label="Plan">
        <RadioGroupItem value="a" aria-label="Free" />
        <RadioGroupItem value="b" aria-label="Pro" />
      </RadioGroup>,
    );
    await user.click(screen.getByRole('radio', { name: 'Pro' }));
    expect(screen.getByRole('radio', { name: 'Pro' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Free' })).not.toBeChecked();
  });

  it('renders one labelled thumb per slider value', () => {
    render(<Slider defaultValue={[20, 80]} thumbLabels={['Minimum', 'Maximum']} />);
    expect(screen.getByRole('slider', { name: 'Minimum' })).toHaveAttribute('aria-valuenow', '20');
    expect(screen.getByRole('slider', { name: 'Maximum' })).toHaveAttribute('aria-valuenow', '80');
  });

  it('presses toggles and toggle-group items', async () => {
    const user = userEvent.setup();
    render(
      <>
        <Toggle aria-label="Bold">B</Toggle>
        <ToggleGroup type="single" variant="outline" aria-label="Align">
          <ToggleGroupItem value="left" aria-label="Left">
            L
          </ToggleGroupItem>
          <ToggleGroupItem value="right" aria-label="Right">
            R
          </ToggleGroupItem>
        </ToggleGroup>
      </>,
    );
    await user.click(screen.getByRole('button', { name: 'Bold' }));
    expect(screen.getByRole('button', { name: 'Bold' })).toHaveAttribute('aria-pressed', 'true');

    await user.click(screen.getByRole('radio', { name: 'Right' }));
    expect(screen.getByRole('radio', { name: 'Right' })).toHaveAttribute('data-state', 'on');
    expect(screen.getByRole('radio', { name: 'Right' })).toHaveAttribute('data-variant', 'outline');
  });

  it('renders a native select', async () => {
    const user = userEvent.setup();
    render(
      <NativeSelect aria-label="Status" defaultValue="draft">
        <NativeSelectOption value="draft">Draft</NativeSelectOption>
        <NativeSelectOption value="signed">Signed</NativeSelectOption>
      </NativeSelect>,
    );
    await user.selectOptions(screen.getByRole('combobox', { name: 'Status' }), 'signed');
    expect(screen.getByRole('combobox', { name: 'Status' })).toHaveValue('signed');
  });
});

describe('field, input group, button group', () => {
  it('wires label, description and error', () => {
    render(
      <Field data-invalid>
        <FieldLabel htmlFor="email">Email</FieldLabel>
        <Input id="email" aria-invalid />
        <FieldDescription>We never share it.</FieldDescription>
        <FieldError errors={[{ message: 'Required' }, { message: 'Required' }]} />
      </Field>,
    );
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveTextContent(/^Required$/);
  });

  it('focuses the input when its addon is clicked', async () => {
    const user = userEvent.setup();
    render(
      <InputGroup>
        <InputGroupInput aria-label="Search" />
        <InputGroupAddon>@</InputGroupAddon>
      </InputGroup>,
    );
    await user.click(screen.getByText('@'));
    expect(screen.getByRole('textbox', { name: 'Search' })).toHaveFocus();
  });

  it('groups buttons', () => {
    render(
      <ButtonGroup aria-label="Zoom">
        <Button>-</Button>
        <Button>+</Button>
      </ButtonGroup>,
    );
    expect(within(screen.getByRole('group', { name: 'Zoom' })).getAllByRole('button')).toHaveLength(2);
  });

  it('accepts a one-time code', async () => {
    const user = userEvent.setup();
    const onComplete = vi.fn();
    render(
      <InputOTP maxLength={4} onComplete={onComplete} aria-label="Code">
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
        </InputOTPGroup>
      </InputOTP>,
    );
    await user.type(screen.getByRole('textbox', { name: 'Code' }), '1234');
    expect(onComplete).toHaveBeenCalledWith('1234');
  });
});

describe('command & combobox', () => {
  it('filters command items', async () => {
    const user = userEvent.setup();
    render(
      <Command>
        <CommandInput placeholder="Type a command" />
        <CommandList>
          <CommandEmpty>Nothing found</CommandEmpty>
          <CommandItem>Open file</CommandItem>
          <CommandItem>Settings</CommandItem>
        </CommandList>
      </Command>,
    );
    await user.type(screen.getByPlaceholderText('Type a command'), 'sett');
    expect(screen.getByRole('option', { name: 'Settings' })).toBeInTheDocument();
    expect(screen.queryByRole('option', { name: 'Open file' })).not.toBeInTheDocument();
  });

  it('picks a combobox option', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <Combobox
        aria-label="Framework"
        options={[
          { value: 'react', label: 'React' },
          { value: 'vue', label: 'Vue' },
        ]}
        onValueChange={onValueChange}
      />,
    );
    await user.click(screen.getByRole('combobox', { name: 'Framework' }));
    await user.click(await screen.findByRole('option', { name: 'Vue' }));
    expect(onValueChange).toHaveBeenCalledWith('vue');
    expect(screen.getByRole('combobox', { name: 'Framework' })).toHaveTextContent('Vue');
  });
});

describe('Form', () => {
  function SignupForm({ onSubmit }: { onSubmit: (values: { name: string }) => void }) {
    const form = useForm<{ name: string }>({ defaultValues: { name: '' } });
    return (
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <FormField
            control={form.control}
            name="name"
            rules={{ required: 'Name is required' }}
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit">Submit</Button>
        </form>
      </Form>
    );
  }

  it('shows validation messages and marks the control invalid', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<SignupForm onSubmit={onSubmit} />);

    await user.click(screen.getByRole('button', { name: 'Submit' }));
    expect(await screen.findByText('Name is required')).toBeInTheDocument();
    expect(screen.getByLabelText('Name')).toHaveAttribute('aria-invalid', 'true');

    await user.type(screen.getByLabelText('Name'), 'Vu');
    await user.click(screen.getByRole('button', { name: 'Submit' }));
    expect(onSubmit).toHaveBeenCalledWith({ name: 'Vu' }, expect.anything());
  });
});

describe('navigation', () => {
  it('marks the current breadcrumb page', () => {
    render(
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Contract.pdf</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>,
    );
    expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toBeInTheDocument();
    expect(screen.getByText('Contract.pdf')).toHaveAttribute('aria-current', 'page');
  });

  it('labels pagination links', () => {
    render(
      <Pagination aria-label="Phân trang">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" ariaLabel="Trang trước" label="Trước" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" isActive>
              2
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>,
    );
    expect(screen.getByRole('navigation', { name: 'Phân trang' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Trang trước' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '2' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Go to next page' })).toBeInTheDocument();
  });

  it('opens a menubar menu', async () => {
    const user = userEvent.setup();
    render(
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>New tab</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>,
    );
    await user.click(screen.getByRole('menuitem', { name: 'File' }));
    expect(await screen.findByRole('menuitem', { name: 'New tab' })).toBeInTheDocument();
  });

  it('collapses the sidebar from its trigger', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <SidebarProvider>
        <Sidebar>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive>Documents</SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <SidebarTrigger label="Thu gọn" />
      </SidebarProvider>,
    );
    const sidebar = container.querySelector('[data-slot=sidebar]');
    expect(sidebar).toHaveAttribute('data-state', 'expanded');
    expect(screen.getByRole('button', { name: 'Documents' })).toHaveAttribute('aria-current', 'page');

    await user.click(screen.getByRole('button', { name: 'Thu gọn' }));
    expect(sidebar).toHaveAttribute('data-state', 'collapsed');
  });
});

describe('display & dates', () => {
  it('renders item and carousel landmarks', () => {
    render(
      <>
        <Item variant="outline">
          <ItemContent>
            <ItemTitle>Invoice-0042.pdf</ItemTitle>
          </ItemContent>
        </Item>
        <Carousel aria-label="Templates">
          <CarouselContent>
            <CarouselItem>One</CarouselItem>
            <CarouselItem>Two</CarouselItem>
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </>,
    );
    expect(screen.getByText('Invoice-0042.pdf')).toHaveAttribute('data-slot', 'item-title');
    expect(screen.getByRole('region', { name: 'Templates' })).toHaveAttribute('aria-roledescription', 'carousel');
    expect(screen.getAllByRole('group')).toHaveLength(2);
    expect(screen.getByRole('button', { name: 'Previous slide' })).toBeDisabled();
  });

  it('selects a calendar day', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(<Calendar mode="single" defaultMonth={new Date(2026, 0, 1)} onSelect={onSelect} />);
    expect(screen.getByRole('grid')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /January 15/ }));
    expect(onSelect.mock.calls[0][0]).toEqual(new Date(2026, 0, 15));
  });

  it('picks a date from the date picker', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<DatePicker aria-label="Due date" defaultValue={new Date(2026, 4, 1)} onValueChange={onValueChange} />);
    const trigger = screen.getByRole('button', { name: 'Due date' });
    expect(trigger).toHaveTextContent('May 1st, 2026');

    await user.click(trigger);
    await user.click(screen.getByRole('button', { name: /May 20/ }));
    expect(onValueChange).toHaveBeenCalledWith(new Date(2026, 4, 20));
    expect(trigger).toHaveTextContent('May 20th, 2026');
  });
});
