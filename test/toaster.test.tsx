import { act, fireEvent, render, screen } from '@testing-library/react';

import { Toaster, toast } from '@/index';

describe('Toaster', () => {
  beforeEach(() => vi.useFakeTimers({ shouldAdvanceTime: false }));
  afterEach(() => {
    act(() => toast.dismiss());
    act(() => vi.runOnlyPendingTimers());
    vi.useRealTimers();
  });

  it('gives a toast its full duration again after the pointer leaves it', () => {
    render(<Toaster />);
    act(() => {
      toast.success('Saved', { duration: 1000 });
      vi.advanceTimersByTime(10);
    });
    const item = () => screen.getByText('Saved').closest('[data-sonner-toast]')!;
    expect(item().className).toContain('starting:');

    act(() => vi.advanceTimersByTime(800));
    act(() => {
      fireEvent.mouseEnter(item());
      fireEvent.mouseLeave(item());
      vi.advanceTimersByTime(10);
    });

    // Without the reset it would close 200ms after leaving; it gets a fresh 1000ms instead.
    act(() => vi.advanceTimersByTime(800));
    expect(item()).toHaveAttribute('data-removed', 'false');
    expect(item()).toHaveAttribute('data-type', 'success');

    act(() => vi.advanceTimersByTime(250));
    expect(item()).toHaveAttribute('data-removed', 'true');
  });
});
