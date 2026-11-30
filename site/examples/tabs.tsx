import { faFileLines, faGear, faUsers } from '@fortawesome/free-solid-svg-icons';
import { useState } from 'react';

import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Icon,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/index';

/** Basic
 * Arrow keys move between tabs. */
export function Basic() {
  return (
    <Tabs defaultValue="account" className="w-full max-w-md">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger value="billing" disabled>
          Billing
        </TabsTrigger>
      </TabsList>
      <TabsContent value="account">
        <Card>
          <CardHeader>
            <CardTitle>Account</CardTitle>
            <CardDescription>Update your name and email.</CardDescription>
          </CardHeader>
        </Card>
      </TabsContent>
      <TabsContent value="password">
        <Card>
          <CardHeader>
            <CardTitle>Password</CardTitle>
            <CardDescription>Change your password.</CardDescription>
          </CardHeader>
        </Card>
      </TabsContent>
    </Tabs>
  );
}

/** With icons and counts
 * Any content inside a trigger. */
export function WithIcons() {
  return (
    <Tabs defaultValue="documents" className="w-full max-w-md">
      <TabsList>
        <TabsTrigger value="documents">
          <Icon icon={faFileLines} /> Documents <Badge variant="secondary">12</Badge>
        </TabsTrigger>
        <TabsTrigger value="team">
          <Icon icon={faUsers} /> Team
        </TabsTrigger>
        <TabsTrigger value="settings">
          <Icon icon={faGear} /> Settings
        </TabsTrigger>
      </TabsList>
      <TabsContent value="documents" className="p-2 text-sm text-muted-foreground">
        12 documents
      </TabsContent>
      <TabsContent value="team" className="p-2 text-sm text-muted-foreground">
        4 members
      </TabsContent>
      <TabsContent value="settings" className="p-2 text-sm text-muted-foreground">
        Workspace settings
      </TabsContent>
    </Tabs>
  );
}

/** Controlled
 * Drive the active tab from state or the URL. */
export function Controlled() {
  const [tab, setTab] = useState('preview');
  return (
    <div className="w-full max-w-md space-y-2">
      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="code">Code</TabsTrigger>
        </TabsList>
        <TabsContent value="preview">
          <Card>
            <CardContent className="text-sm">Rendered preview</CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="code">
          <Card>
            <CardContent className="font-mono text-sm">{'<Button />'}</CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      <p className="text-sm text-muted-foreground">Active: {tab}</p>
    </div>
  );
}
