import { useState } from 'react';

import { Label, Switch } from '@/index';

/** With label
 * Settings that apply immediately. */
export function WithLabel() {
  return (
    <div className="flex items-center gap-2">
      <Switch id="sw-airplane" />
      <Label htmlFor="sw-airplane">Airplane mode</Label>
    </div>
  );
}

/** Settings list
 * Label and description on the left, switch on the right. */
export function SettingsList() {
  const [settings, setSettings] = useState({ reminders: true, digest: false, marketing: false });
  const rows = [
    { key: 'reminders', title: 'Reminders', text: 'Remind signers every 3 days.' },
    { key: 'digest', title: 'Weekly digest', text: 'A summary every Monday.' },
    { key: 'marketing', title: 'Product news', text: 'New features and tips.' },
  ] as const;
  return (
    <div className="w-full max-w-sm divide-y rounded-lg border">
      {rows.map((row) => (
        <div key={row.key} className="flex items-center justify-between gap-4 p-4">
          <div>
            <Label htmlFor={`sw-${row.key}`}>{row.title}</Label>
            <p className="text-sm text-muted-foreground">{row.text}</p>
          </div>
          <Switch
            id={`sw-${row.key}`}
            checked={settings[row.key]}
            onCheckedChange={(checked) => setSettings((s) => ({ ...s, [row.key]: checked }))}
          />
        </div>
      ))}
    </div>
  );
}

/** Disabled
 * Checked and unchecked. */
export function Disabled() {
  return (
    <div className="flex gap-6">
      <div className="flex items-center gap-2">
        <Switch id="sw-d1" disabled />
        <Label htmlFor="sw-d1">Off</Label>
      </div>
      <div className="flex items-center gap-2">
        <Switch id="sw-d2" disabled defaultChecked />
        <Label htmlFor="sw-d2">On</Label>
      </div>
    </div>
  );
}
