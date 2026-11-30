import { faEllipsis } from '@fortawesome/free-solid-svg-icons';

import {
  Badge,
  Button,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Icon,
  Input,
  Label,
} from '@/index';

/** Form card
 * Header, content and footer slots. */
export function FormCard() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Sign in</CardTitle>
        <CardDescription>Use your work email.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-3">
        <div className="grid gap-2">
          <Label htmlFor="card-email">Email</Label>
          <Input id="card-email" type="email" placeholder="you@company.com" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="card-password">Password</Label>
          <Input id="card-password" type="password" />
        </div>
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <Button variant="outline">Cancel</Button>
        <Button>Continue</Button>
      </CardFooter>
    </Card>
  );
}

/** With header action
 * `CardAction` sits top-right of the header. */
export function WithAction() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Contract.pdf</CardTitle>
        <CardDescription>Updated 2 hours ago</CardDescription>
        <CardAction>
          <Button variant="ghost" size="icon-sm" aria-label="Document actions">
            <Icon icon={faEllipsis} />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <Badge variant="warning">Waiting for 2 signers</Badge>
      </CardContent>
    </Card>
  );
}

/** Stat cards
 * Small cards for dashboard numbers. */
export function Stats() {
  return (
    <div className="grid w-full gap-3 sm:grid-cols-3">
      {[
        { label: 'Sent', value: '1,284', change: '+12%' },
        { label: 'Signed', value: '960', change: '+8%' },
        { label: 'Avg. time to sign', value: '4h 12m', change: '-18%' },
      ].map((stat) => (
        <Card key={stat.label} className="gap-1 py-4">
          <CardHeader className="px-4">
            <CardDescription>{stat.label}</CardDescription>
            <CardTitle className="text-2xl tabular-nums">{stat.value}</CardTitle>
          </CardHeader>
          <CardContent className="px-4 text-xs text-muted-foreground">{stat.change} vs last month</CardContent>
        </Card>
      ))}
    </div>
  );
}
