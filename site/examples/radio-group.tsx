import { useState } from 'react';

import { Label, RadioGroup, RadioGroupItem } from '@/index';

/** Basic
 * Arrow keys move and select. */
export function Basic() {
  return (
    <RadioGroup defaultValue="comfortable" aria-label="Density">
      {['default', 'comfortable', 'compact'].map((value) => (
        <div key={value} className="flex items-center gap-2">
          <RadioGroupItem value={value} id={`rg-${value}`} />
          <Label htmlFor={`rg-${value}`} className="capitalize">
            {value}
          </Label>
        </div>
      ))}
    </RadioGroup>
  );
}

/** Cards
 * Bigger hit areas: the whole card is the label. */
export function Cards() {
  const [plan, setPlan] = useState('pro');
  const plans = [
    { value: 'free', name: 'Free', price: '$0', text: '3 documents / month' },
    { value: 'pro', name: 'Pro', price: '$12', text: 'Unlimited documents' },
    { value: 'team', name: 'Team', price: '$30', text: 'Shared templates' },
  ];
  return (
    <RadioGroup value={plan} onValueChange={setPlan} aria-label="Plan" className="w-full max-w-md">
      {plans.map((p) => (
        <Label
          key={p.value}
          htmlFor={`plan-${p.value}`}
          className="flex items-center gap-3 rounded-lg border p-4 has-data-[state=checked]:border-primary has-data-[state=checked]:bg-primary/5"
        >
          <RadioGroupItem value={p.value} id={`plan-${p.value}`} />
          <span className="flex-1">
            <span className="block font-medium">{p.name}</span>
            <span className="block text-sm font-normal text-muted-foreground">{p.text}</span>
          </span>
          <span className="font-semibold">{p.price}</span>
        </Label>
      ))}
    </RadioGroup>
  );
}

/** Horizontal and disabled
 * Lay out with classes; disable single items or the whole group. */
export function Horizontal() {
  return (
    <RadioGroup defaultValue="a4" aria-label="Paper size" className="flex gap-6">
      {['a4', 'letter', 'legal'].map((value) => (
        <div key={value} className="flex items-center gap-2">
          <RadioGroupItem value={value} id={`ps-${value}`} disabled={value === 'legal'} />
          <Label htmlFor={`ps-${value}`} className="uppercase">
            {value}
          </Label>
        </div>
      ))}
    </RadioGroup>
  );
}
