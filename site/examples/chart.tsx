import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from 'recharts';

import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from '@/index';

/** Bar chart
 * Series colors come from the config as `var(--color-<key>)`. Hover for the tooltip. */
export function Bars() {
  const data = [
    { month: 'Jun', sent: 186, signed: 80 },
    { month: 'Jul', sent: 305, signed: 200 },
    { month: 'Aug', sent: 237, signed: 120 },
    { month: 'Sep', sent: 273, signed: 190 },
    { month: 'Oct', sent: 209, signed: 130 },
    { month: 'Nov', sent: 314, signed: 240 },
  ];
  const config = {
    sent: { label: 'Sent', color: 'var(--chart-1)' },
    signed: { label: 'Signed', color: 'var(--chart-2)' },
  } satisfies ChartConfig;

  return (
    <ChartContainer config={config} className="h-64 w-full max-w-lg">
      <BarChart accessibilityLayer data={data}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dashed" />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Bar dataKey="sent" fill="var(--color-sent)" radius={4} />
        <Bar dataKey="signed" fill="var(--color-signed)" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}

/** Area and line
 * Same container, any recharts chart. */
export function AreaAndLine() {
  const data = [
    { day: 'Mon', visits: 120, signups: 12 },
    { day: 'Tue', visits: 180, signups: 20 },
    { day: 'Wed', visits: 150, signups: 15 },
    { day: 'Thu', visits: 240, signups: 31 },
    { day: 'Fri', visits: 210, signups: 26 },
  ];
  const config = {
    visits: { label: 'Visits', color: 'var(--chart-1)' },
    signups: { label: 'Sign-ups', color: 'var(--chart-4)' },
  } satisfies ChartConfig;

  return (
    <div className="grid w-full gap-6 sm:grid-cols-2">
      <ChartContainer config={config} className="h-48 w-full">
        <AreaChart accessibilityLayer data={data} margin={{ left: 8, right: 8 }}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="day" tickLine={false} axisLine={false} />
          <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
          <Area
            dataKey="visits"
            type="natural"
            fill="var(--color-visits)"
            fillOpacity={0.3}
            stroke="var(--color-visits)"
          />
        </AreaChart>
      </ChartContainer>
      <ChartContainer config={config} className="h-48 w-full">
        <LineChart accessibilityLayer data={data} margin={{ left: 8, right: 8 }}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="day" tickLine={false} axisLine={false} />
          <YAxis hide />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Line dataKey="signups" type="monotone" stroke="var(--color-signups)" strokeWidth={2} dot={false} />
        </LineChart>
      </ChartContainer>
    </div>
  );
}

/** Donut with theme colors
 * Use `theme` for different light / dark colors; `nameKey` maps slices to the config. */
export function Donut() {
  const data = [
    { status: 'signed', count: 275 },
    { status: 'pending', count: 120 },
    { status: 'draft', count: 64 },
  ];
  const config = {
    count: { label: 'Documents' },
    signed: { label: 'Signed', theme: { light: 'var(--chart-1)', dark: 'var(--chart-2)' } },
    pending: { label: 'Pending', color: 'var(--chart-3)' },
    draft: { label: 'Draft', color: 'var(--chart-5)' },
  } satisfies ChartConfig;

  return (
    <ChartContainer config={config} className="aspect-square h-64">
      <PieChart>
        <ChartTooltip content={<ChartTooltipContent hideLabel nameKey="status" />} />
        <Pie data={data} dataKey="count" nameKey="status" innerRadius={60} strokeWidth={4}>
          {data.map((entry) => (
            <Cell key={entry.status} fill={`var(--color-${entry.status})`} />
          ))}
        </Pie>
        <ChartLegend content={<ChartLegendContent nameKey="status" />} />
      </PieChart>
    </ChartContainer>
  );
}
