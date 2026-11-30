import { REGEXP_ONLY_DIGITS_AND_CHARS } from 'input-otp';
import { useState } from 'react';

import { Field, FieldDescription, FieldLabel, InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from '@/index';

/** Six digits
 * Paste works; `onComplete` fires when every slot is filled. */
export function SixDigits() {
  const [value, setValue] = useState('');
  return (
    <Field className="w-auto">
      <FieldLabel htmlFor="otp-6">Verification code</FieldLabel>
      <InputOTP id="otp-6" maxLength={6} value={value} onChange={setValue} autoComplete="one-time-code">
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
      <FieldDescription>{value.length === 6 ? `Entered ${value}` : 'Sent to your phone.'}</FieldDescription>
    </Field>
  );
}

/** Letters and digits
 * `pattern` restricts what can be typed. */
export function Alphanumeric() {
  return (
    <InputOTP maxLength={4} pattern={REGEXP_ONLY_DIGITS_AND_CHARS} aria-label="Room code">
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
        <InputOTPSlot index={3} />
      </InputOTPGroup>
    </InputOTP>
  );
}

/** Invalid and disabled
 * `aria-invalid` on slots shows the error style. */
export function States() {
  return (
    <div className="flex flex-col gap-4">
      <InputOTP maxLength={4} defaultValue="1234" aria-label="Wrong code">
        <InputOTPGroup>
          {[0, 1, 2, 3].map((i) => (
            <InputOTPSlot key={i} index={i} aria-invalid />
          ))}
        </InputOTPGroup>
      </InputOTP>
      <InputOTP maxLength={4} disabled aria-label="Disabled code">
        <InputOTPGroup>
          {[0, 1, 2, 3].map((i) => (
            <InputOTPSlot key={i} index={i} />
          ))}
        </InputOTPGroup>
      </InputOTP>
    </div>
  );
}
