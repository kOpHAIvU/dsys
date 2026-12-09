import { faInbox } from '@fortawesome/free-solid-svg-icons';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
  Dialog,
  DialogContent,
  DialogTitle,
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  Icon,
  Kbd,
  KbdGroup,
  Modal,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from '@/index';

describe('Dialog sizes', () => {
  it('applies the size variant and defaults to md', () => {
    const { rerender } = render(
      <Dialog open>
        <DialogContent aria-describedby={undefined}>
          <DialogTitle>Sized</DialogTitle>
        </DialogContent>
      </Dialog>,
    );
    expect(screen.getByRole('dialog')).toHaveAttribute('data-size', 'md');

    rerender(
      <Dialog open>
        <DialogContent size="xl" aria-describedby={undefined}>
          <DialogTitle>Sized</DialogTitle>
        </DialogContent>
      </Dialog>,
    );
    expect(screen.getByRole('dialog')).toHaveAttribute('data-size', 'xl');
    expect(screen.getByRole('dialog').className).toContain('sm:max-w-3xl');
  });
});

describe('Modal', () => {
  it('shows a status icon left of the title for status variants, overridable or hideable', () => {
    const { rerender } = render(
      <Modal open title="Delete project" variant="destructive">
        Body
      </Modal>,
    );
    const dialog = screen.getByRole('dialog', { name: 'Delete project' });
    expect(dialog).toHaveAttribute('data-variant', 'destructive');
    const icon = dialog.querySelector('[data-slot=modal-icon] [data-slot=icon]');
    expect(icon).toHaveAttribute('aria-hidden', 'true');

    rerender(
      <Modal open title="Delete project" variant="destructive" icon={null}>
        Body
      </Modal>,
    );
    expect(screen.getByRole('dialog').querySelector('[data-slot=modal-icon]')).toBeNull();

    rerender(
      <Modal open title="Plain">
        Body
      </Modal>,
    );
    expect(screen.getByRole('dialog').querySelector('[data-slot=modal-icon]')).toBeNull();
  });

  it('opens from the trigger with title, description, body and footer', async () => {
    const user = userEvent.setup();
    render(
      <Modal
        trigger={<Button>Rename</Button>}
        title="Rename file"
        description="Choose a new name."
        footer={<Button>Save</Button>}
        closeLabel="Đóng"
      >
        Body text
      </Modal>,
    );

    await user.click(screen.getByRole('button', { name: 'Rename' }));
    const dialog = screen.getByRole('dialog', { name: 'Rename file' });
    expect(dialog).toHaveAccessibleDescription('Choose a new name.');
    expect(screen.getByText('Body text')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Đóng' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('is controlled through open / onOpenChange', () => {
    const onOpenChange = vi.fn();
    render(
      <Modal open onOpenChange={onOpenChange} title="Controlled" size="sm">
        Content
      </Modal>,
    );
    expect(screen.getByRole('dialog', { name: 'Controlled' })).toHaveAttribute('data-size', 'sm');
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' });
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});

describe('AlertDialog', () => {
  it('focuses Cancel first and closes on Action', async () => {
    const user = userEvent.setup();
    const onDelete = vi.fn();
    render(
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="destructive">Delete</Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogTitle>Delete file?</AlertDialogTitle>
          <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={onDelete}>
            Delete forever
          </AlertDialogAction>
        </AlertDialogContent>
      </AlertDialog>,
    );

    await user.click(screen.getByRole('button', { name: 'Delete' }));
    expect(screen.getByRole('alertdialog', { name: 'Delete file?' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Cancel' })).toHaveFocus();

    await user.click(screen.getByRole('button', { name: 'Delete forever' }));
    expect(onDelete).toHaveBeenCalledOnce();
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
  });
});

describe('Sheet', () => {
  it('opens on the requested side', async () => {
    const user = userEvent.setup();
    render(
      <Sheet>
        <SheetTrigger>Filters</SheetTrigger>
        <SheetContent side="left">
          <SheetTitle>Filters</SheetTitle>
          <SheetDescription>Narrow the list.</SheetDescription>
        </SheetContent>
      </Sheet>,
    );
    await user.click(screen.getByRole('button', { name: 'Filters' }));
    expect(screen.getByRole('dialog', { name: 'Filters' })).toHaveAttribute('data-side', 'left');
  });
});

describe('Drawer', () => {
  it('opens from the trigger', async () => {
    const user = userEvent.setup();
    render(
      <Drawer>
        <DrawerTrigger>Share</DrawerTrigger>
        <DrawerContent>
          <DrawerTitle>Share document</DrawerTitle>
          <DrawerDescription>Send a link.</DrawerDescription>
        </DrawerContent>
      </Drawer>,
    );
    await user.click(screen.getByRole('button', { name: 'Share' }));
    expect(screen.getByRole('dialog', { name: 'Share document' })).toBeInTheDocument();
  });
});

describe('ContextMenu', () => {
  it('opens on right click', async () => {
    const onSelect = vi.fn();
    render(
      <ContextMenu>
        <ContextMenuTrigger>Right click here</ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem onSelect={onSelect}>Copy</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>,
    );
    fireEvent.contextMenu(screen.getByText('Right click here'));
    const item = await screen.findByRole('menuitem', { name: 'Copy' });
    await userEvent.setup().click(item);
    expect(onSelect).toHaveBeenCalledOnce();
  });
});

describe('Accordion & Collapsible', () => {
  it('expands accordion items', async () => {
    const user = userEvent.setup();
    render(
      <Accordion type="single" collapsible>
        <AccordionItem value="a">
          <AccordionTrigger>What is dsys?</AccordionTrigger>
          <AccordionContent>A design system.</AccordionContent>
        </AccordionItem>
      </Accordion>,
    );
    const trigger = screen.getByRole('button', { name: 'What is dsys?' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await user.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('A design system.')).toBeVisible();
  });

  it('toggles collapsible content', async () => {
    const user = userEvent.setup();
    render(
      <Collapsible>
        <CollapsibleTrigger>Details</CollapsibleTrigger>
        <CollapsibleContent>Hidden details</CollapsibleContent>
      </Collapsible>,
    );
    expect(screen.queryByText('Hidden details')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Details' }));
    expect(screen.getByText('Hidden details')).toBeInTheDocument();
  });
});

describe('Empty & Kbd', () => {
  it('renders empty state and keys', () => {
    render(
      <>
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Icon icon={faInbox} />
            </EmptyMedia>
            <EmptyTitle>No documents</EmptyTitle>
            <EmptyDescription>Upload a PDF to get started.</EmptyDescription>
          </EmptyHeader>
        </Empty>
        <KbdGroup>
          <Kbd>Ctrl</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </>,
    );
    expect(screen.getByText('No documents')).toHaveAttribute('data-slot', 'empty-title');
    expect(screen.getByText('K').tagName).toBe('KBD');
  });
});
