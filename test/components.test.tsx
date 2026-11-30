import { faPlus } from '@fortawesome/free-solid-svg-icons';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import {
  Alert,
  AlertTitle,
  Badge,
  Button,
  Checkbox,
  cn,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  Icon,
  Input,
  Label,
  Heading,
  Slider,
  Switch,
  Text,
} from '@/index';

describe('cn', () => {
  it('lets later Tailwind utilities win', () => {
    const hidden = false;
    expect(cn('px-2 py-1', 'px-4', hidden && 'hidden')).toBe('py-1 px-4');
  });
});

describe('Icon', () => {
  it('is decorative by default and labelled when asked', () => {
    const { container, rerender } = render(<Icon icon={faPlus} />);
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');

    rerender(<Icon icon={faPlus} label="Add" />);
    expect(screen.getByRole('img', { name: 'Add' })).toBeInTheDocument();
  });
});

describe('Button', () => {
  it('applies variant and size classes', () => {
    render(
      <Button variant="destructive" size="sm">
        Delete
      </Button>,
    );
    const button = screen.getByRole('button', { name: 'Delete' });
    expect(button).toHaveAttribute('data-variant', 'destructive');
    expect(button.className).toContain('bg-destructive');
    expect(button.className).toContain('h-8');
  });

  it('is disabled and busy while loading', async () => {
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        Save
      </Button>,
    );
    const button = screen.getByRole('button', { name: /save/i });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
    await userEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('renders the child element with asChild', () => {
    render(
      <Button asChild>
        <a href="/docs">Docs</a>
      </Button>,
    );
    expect(screen.getByRole('link', { name: 'Docs' })).toHaveAttribute('data-slot', 'button');
  });
});

describe('Badge & Alert', () => {
  it('renders status variants', () => {
    render(
      <>
        <Badge variant="success">Signed</Badge>
        <Alert variant="warning">
          <AlertTitle>Careful</AlertTitle>
        </Alert>
      </>,
    );
    expect(screen.getByText('Signed').className).toContain('bg-success');
    const alert = screen.getByRole('alert');
    expect(alert).toHaveTextContent('Careful');
    expect(alert.querySelector('[data-slot="icon"]')).not.toBeNull();
  });
});

describe('form controls', () => {
  it('associates labels and toggles checkbox / switch', async () => {
    render(
      <>
        <Label htmlFor="email">Email</Label>
        <Input id="email" />
        <Checkbox aria-label="Accept" />
        <Switch aria-label="Notify" />
      </>,
    );
    expect(screen.getByLabelText('Email')).toBeInTheDocument();

    const checkbox = screen.getByRole('checkbox', { name: 'Accept' });
    await userEvent.click(checkbox);
    expect(checkbox).toHaveAttribute('data-state', 'checked');

    const toggle = screen.getByRole('switch', { name: 'Notify' });
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-checked', 'true');
  });
});

describe('Dialog', () => {
  it('opens from the trigger and closes with the close button', async () => {
    render(
      <Dialog>
        <DialogTrigger>Open</DialogTrigger>
        <DialogContent>
          <DialogTitle>Share</DialogTitle>
          <DialogDescription>Invite people</DialogDescription>
        </DialogContent>
      </Dialog>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Open' }));
    expect(screen.getByRole('dialog', { name: 'Share' })).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});

describe('Typography', () => {
  it('renders a heading at the requested level', () => {
    render(<Heading level={1}>Documents</Heading>);
    expect(screen.getByRole('heading', { level: 1, name: 'Documents' })).toHaveAttribute('data-slot', 'heading');
  });

  it('renders Text as a paragraph, or as its child with asChild', () => {
    render(
      <>
        <Text variant="muted">Body</Text>
        <Text asChild>
          <span>Inline</span>
        </Text>
      </>,
    );
    expect(screen.getByText('Body').tagName).toBe('P');
    expect(screen.getByText('Body')).toHaveClass('text-muted-foreground');
    expect(screen.getByText('Inline').tagName).toBe('SPAN');
  });
});

describe('Slider', () => {
  it('renders one labelled thumb per value', () => {
    render(<Slider defaultValue={[40]} aria-label="Opacity" />);
    expect(screen.getByRole('slider')).toHaveAttribute('aria-valuenow', '40');
  });
});
