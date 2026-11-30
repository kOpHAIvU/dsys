import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Bar, BarChart } from 'recharts';
import type { ReactNode } from 'react';

import {
  type ChartConfig,
  ChartContainer,
  ChartLegendContent,
  ChartTooltipContent,
  FilePicker,
  FilePickerDropzone,
  FilePickerItem,
  FilePickerList,
  formatBytes,
} from '@/index';

// jsdom has no layout, so recharts' ResponsiveContainer measures 0×0 and renders nothing. Pass children through.
vi.mock('recharts', async (importOriginal) => {
  const actual = await importOriginal<typeof import('recharts')>();
  return {
    ...actual,
    ResponsiveContainer: ({ children }: { children: ReactNode }) => <div data-testid="responsive">{children}</div>,
  };
});

const config = {
  desktop: { label: 'Desktop', color: 'var(--chart-1)' },
  mobile: { label: 'Mobile', theme: { light: 'var(--chart-2)', dark: 'var(--chart-3)' } },
} satisfies ChartConfig;

describe('Chart', () => {
  it('scopes series colors as CSS variables for light and dark', () => {
    const { container } = render(
      <ChartContainer config={config} id="visits">
        <BarChart data={[{ month: 'Jan', desktop: 10, mobile: 4 }]}>
          <Bar dataKey="desktop" fill="var(--color-desktop)" />
        </BarChart>
      </ChartContainer>,
    );
    const css = container.querySelector('style')?.innerHTML ?? '';
    expect(container.querySelector('[data-chart=chart-visits]')).toBeInTheDocument();
    expect(css).toContain('--color-desktop: var(--chart-1);');
    expect(css).toMatch(/\.dark \[data-chart=chart-visits\] \{[^}]*--color-mobile: var\(--chart-3\);/);
  });

  it('renders tooltip and legend content from the config', () => {
    render(
      <ChartContainer config={config}>
        <div>
          <ChartTooltipContent
            active
            label="January"
            payload={[
              { name: 'desktop', dataKey: 'desktop', value: 1200, color: 'red' },
              { name: 'mobile', dataKey: 'mobile', value: 300, color: 'blue' },
            ]}
          />
          <ChartLegendContent
            payload={[
              { dataKey: 'desktop', color: 'red' },
              { dataKey: 'mobile', color: 'blue' },
            ]}
          />
        </div>
      </ChartContainer>,
    );
    expect(screen.getByText('January')).toBeInTheDocument();
    expect(screen.getByText((1200).toLocaleString())).toBeInTheDocument();
    expect(screen.getAllByText('Desktop')).toHaveLength(2);
    expect(screen.getAllByText('Mobile')).toHaveLength(2);
  });

  it('renders nothing for an inactive tooltip', () => {
    const { container } = render(
      <ChartContainer config={config}>
        <div>
          <ChartTooltipContent active={false} payload={[]} />
        </div>
      </ChartContainer>,
    );
    expect(container.querySelector('[data-slot=chart-tooltip]')).toBeNull();
  });
});

describe('formatBytes', () => {
  it('formats sizes', () => {
    expect(formatBytes(0)).toBe('0 B');
    expect(formatBytes(512)).toBe('512 B');
    expect(formatBytes(1536)).toBe('1.5 KB');
    expect(formatBytes(10 * 1024 * 1024)).toBe('10 MB');
  });
});

describe('FilePicker', () => {
  const pdf = (name: string, size = 1024) => new File(['x'.repeat(size)], name, { type: 'application/pdf' });

  it('adds picked files, lists them and removes them', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const { container } = render(
      <FilePicker multiple accept=".pdf" onValueChange={onValueChange}>
        <FilePickerDropzone description="PDF up to 10 MB" />
        <FilePickerList />
      </FilePicker>,
    );
    const input = container.querySelector<HTMLInputElement>('input[type=file]')!;
    await user.upload(input, [pdf('a.pdf'), pdf('b.pdf', 2048)]);

    expect(onValueChange).toHaveBeenLastCalledWith([expect.any(File), expect.any(File)]);
    expect(screen.getByText('a.pdf')).toBeInTheDocument();
    expect(screen.getByText('2 KB')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Remove a.pdf' }));
    expect(screen.queryByText('a.pdf')).not.toBeInTheDocument();
    expect(screen.getByText('b.pdf')).toBeInTheDocument();
  });

  it('rejects wrong types, oversized files and extra files on drop', () => {
    const onReject = vi.fn();
    const onValueChange = vi.fn();
    render(
      <FilePicker
        multiple
        accept="application/pdf"
        maxSize={2000}
        maxFiles={1}
        onReject={onReject}
        onValueChange={onValueChange}
      >
        <FilePickerDropzone />
      </FilePicker>,
    );
    const png = new File(['x'], 'photo.png', { type: 'image/png' });
    const big = pdf('big.pdf', 5000);
    const ok1 = pdf('one.pdf');
    const ok2 = pdf('two.pdf');

    const zone = screen.getByRole('button', { name: /drag files here/i });
    fireEvent.dragEnter(zone, { dataTransfer: { files: [] } });
    expect(zone).toHaveAttribute('data-dragging', 'true');
    fireEvent.drop(zone, { dataTransfer: { files: [png, big, ok1, ok2] } });

    expect(zone).not.toHaveAttribute('data-dragging');
    expect(onValueChange).toHaveBeenCalledWith([ok1]);
    expect(onReject).toHaveBeenCalledWith([
      { file: png, reason: 'type' },
      { file: big, reason: 'size' },
      { file: ok2, reason: 'count' },
    ]);
  });

  it('opens the file dialog from the keyboard and respects disabled', async () => {
    const user = userEvent.setup();
    const { container, rerender } = render(
      <FilePicker>
        <FilePickerDropzone title="Upload" />
      </FilePicker>,
    );
    const input = container.querySelector<HTMLInputElement>('input[type=file]')!;
    const click = vi.spyOn(input, 'click');

    screen.getByRole('button', { name: 'Upload' }).focus();
    await user.keyboard('{Enter}');
    expect(click).toHaveBeenCalledOnce();

    rerender(
      <FilePicker disabled>
        <FilePickerDropzone title="Upload" />
      </FilePicker>,
    );
    expect(screen.getByRole('button', { name: 'Upload' })).toHaveAttribute('aria-disabled', 'true');
  });

  it('shows upload progress and errors on items', () => {
    const file = pdf('report.pdf');
    render(
      <FilePicker value={[file]}>
        <FilePickerList>
          {(f) => <FilePickerItem file={f} progress={40} error="Upload failed" removeLabel="Xoá" />}
        </FilePickerList>
      </FilePicker>,
    );
    expect(screen.getByRole('progressbar', { name: 'report.pdf upload progress' })).toBeInTheDocument();
    expect(screen.getByText('Upload failed')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Xoá report.pdf' })).toBeInTheDocument();
  });
});
