import { useState } from 'react';

import { Label, Slider } from '@/index';

/** With value
 * Controlled slider with its value shown. */
export function WithValue() {
  const [value, setValue] = useState([75]);
  return (
    <div className="w-full max-w-xs space-y-3">
      <div className="flex justify-between text-sm">
        <Label>Quality</Label>
        <span className="tabular-nums text-muted-foreground">{value[0]}%</span>
      </div>
      <Slider value={value} onValueChange={setValue} max={100} step={5} thumbLabels={['Quality']} />
    </div>
  );
}

/** Range
 * Two thumbs; label each one. */
export function Range() {
  const [range, setRange] = useState([20, 80]);
  return (
    <div className="w-full max-w-xs space-y-3">
      <Slider
        value={range}
        onValueChange={setRange}
        minStepsBetweenThumbs={5}
        thumbLabels={['Minimum price', 'Maximum price']}
      />
      <p className="text-sm text-muted-foreground">
        ${range[0]} – ${range[1]}
      </p>
    </div>
  );
}

/** Vertical and disabled
 * `orientation="vertical"` needs a height. */
export function Vertical() {
  return (
    <div className="flex h-44 items-center gap-8">
      <Slider orientation="vertical" defaultValue={[60]} thumbLabels={['Volume']} />
      <Slider orientation="vertical" defaultValue={[30, 70]} thumbLabels={['Low', 'High']} />
      <Slider orientation="vertical" defaultValue={[40]} disabled thumbLabels={['Disabled']} />
    </div>
  );
}
