import * as React from 'react';

import { Input, Label, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Slider, Switch } from '@/index';

import { CodeBlock } from './code-block';

export type Control =
  | { type: 'select'; options: readonly string[]; default: string }
  | { type: 'boolean'; default: boolean }
  | { type: 'text'; default: string }
  | { type: 'number'; default: number; min: number; max: number; step?: number };

export type Values = Record<string, string | boolean | number>;

export type PlaygroundDef = {
  controls: Record<string, Control>;
  render: (values: Values) => React.ReactNode;
  /** JSX for the current values; imports are added from `imports`. */
  code: (values: Values) => string;
  /** Names imported from @vulh/dsys (plus extra import lines) for the code sample. */
  imports: string[];
  extraImports?: string[];
};

/**
 * JSX attributes for the values that differ from their defaults: `variant="outline" disabled`.
 * Names listed in `skip` are left out (they are rendered as children instead).
 */
export function attrs(values: Values, controls: Record<string, Control>, skip: string[] = []) {
  return Object.entries(values)
    .filter(([name, value]) => !skip.includes(name) && controls[name] && value !== controls[name].default)
    .map(([name, value]) => {
      if (typeof value === 'boolean') return value ? ` ${name}` : ` ${name}={false}`;
      if (typeof value === 'number') return ` ${name}={${value}}`;
      return ` ${name}="${value}"`;
    })
    .join('');
}

function defaults(controls: Record<string, Control>): Values {
  return Object.fromEntries(Object.entries(controls).map(([name, control]) => [name, control.default]));
}

export function Playground({ def }: { def: PlaygroundDef }) {
  const [values, setValues] = React.useState<Values>(() => defaults(def.controls));
  const id = React.useId();
  const set = (name: string, value: string | boolean | number) => setValues((v) => ({ ...v, [name]: value }));

  const code = [
    `import { ${def.imports.join(', ')} } from '@vulh/dsys';`,
    ...(def.extraImports ?? []),
    '',
    def.code(values),
  ].join('\n');

  return (
    <div className="overflow-hidden rounded-lg border">
      <div className="grid md:grid-cols-[1fr_240px]">
        <div className="flex min-h-56 items-center justify-center p-8">{def.render(values)}</div>
        <div className="flex flex-col gap-4 border-t bg-muted/30 p-4 md:border-t-0 md:border-l">
          <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Controls</p>
          {Object.entries(def.controls).map(([name, control]) => {
            const controlId = `${id}-${name}`;
            const value = values[name];
            if (control.type === 'boolean') {
              return (
                <div key={name} className="flex items-center justify-between gap-2">
                  <Label htmlFor={controlId} className="font-mono text-xs">
                    {name}
                  </Label>
                  <Switch id={controlId} checked={value as boolean} onCheckedChange={(checked) => set(name, checked)} />
                </div>
              );
            }
            return (
              <div key={name} className="grid gap-1.5">
                <Label htmlFor={controlId} className="font-mono text-xs">
                  {name}
                  {control.type === 'number' && (
                    <span className="ml-auto text-muted-foreground">{value as number}</span>
                  )}
                </Label>
                {control.type === 'select' && (
                  <Select value={value as string} onValueChange={(next) => set(name, next)}>
                    <SelectTrigger id={controlId} size="sm" className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {control.options.map((option) => (
                        <SelectItem key={option} value={option}>
                          {option}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
                {control.type === 'text' && (
                  <Input
                    id={controlId}
                    className="h-8"
                    value={value as string}
                    onChange={(event) => set(name, event.target.value)}
                  />
                )}
                {control.type === 'number' && (
                  <Slider
                    id={controlId}
                    min={control.min}
                    max={control.max}
                    step={control.step ?? 1}
                    value={[value as number]}
                    onValueChange={([next]) => set(name, next)}
                    thumbLabels={[name]}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
      <CodeBlock code={code} className="rounded-none border-0 border-t" />
    </div>
  );
}
