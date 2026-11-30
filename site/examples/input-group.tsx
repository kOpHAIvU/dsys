import { faCopy, faEye, faEyeSlash, faMagnifyingGlass, faPaperPlane } from '@fortawesome/free-solid-svg-icons';
import { useState } from 'react';

import {
  Icon,
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
  Kbd,
  toast,
} from '@/index';

/** Icons and text
 * Addons before (`inline-start`) or after (`inline-end`) the input. */
export function IconsAndText() {
  return (
    <div className="grid w-full max-w-sm gap-3">
      <InputGroup>
        <InputGroupInput placeholder="Search…" aria-label="Search" />
        <InputGroupAddon>
          <Icon icon={faMagnifyingGlass} />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <Kbd>⌘K</Kbd>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput placeholder="example.com" aria-label="Website" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>.vn</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}

/** Buttons
 * Copy, reveal and other inline actions. */
export function Buttons() {
  const [visible, setVisible] = useState(false);
  return (
    <div className="grid w-full max-w-sm gap-3">
      <InputGroup>
        <InputGroupInput readOnly value="https://example.com/d/42" aria-label="Share link" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="icon-xs" aria-label="Copy link" onClick={() => toast('Copied')}>
            <Icon icon={faCopy} />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput type={visible ? 'text' : 'password'} defaultValue="hunter2" aria-label="Password" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            size="icon-xs"
            aria-label={visible ? 'Hide password' : 'Show password'}
            onClick={() => setVisible((v) => !v)}
          >
            <Icon icon={visible ? faEyeSlash : faEye} />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}

/** Textarea with footer
 * `block-end` addons make a composer. */
export function Composer() {
  const [text, setText] = useState('');
  return (
    <InputGroup className="max-w-md">
      <InputGroupTextarea
        placeholder="Add a message for the signers…"
        aria-label="Message"
        value={text}
        maxLength={280}
        onChange={(event) => setText(event.target.value)}
      />
      <InputGroupAddon align="block-end">
        <InputGroupText className="ml-auto tabular-nums">{text.length}/280</InputGroupText>
        <InputGroupButton variant="default" size="sm" disabled={!text} onClick={() => toast('Sent')}>
          <Icon icon={faPaperPlane} /> Send
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
}
