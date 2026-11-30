import { faChevronDown, faMinus, faPlus } from '@fortawesome/free-solid-svg-icons';

import {
  Button,
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Icon,
  Input,
} from '@/index';

/** Basic
 * Attached buttons for related actions. */
export function Basic() {
  return (
    <ButtonGroup aria-label="Mail actions">
      <Button variant="outline">Archive</Button>
      <Button variant="outline">Report</Button>
      <Button variant="outline">Snooze</Button>
    </ButtonGroup>
  );
}

/** Split button
 * Main action plus a menu of alternatives. */
export function Split() {
  return (
    <ButtonGroup aria-label="Send">
      <Button>Send now</Button>
      <ButtonGroupSeparator />
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button size="icon" aria-label="More send options">
            <Icon icon={faChevronDown} size="sm" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem>Schedule send</DropdownMenuItem>
          <DropdownMenuItem>Send as test</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </ButtonGroup>
  );
}

/** With text and input
 * Mix buttons, static text and inputs. */
export function Mixed() {
  return (
    <div className="flex flex-col gap-3">
      <ButtonGroup aria-label="Zoom">
        <Button variant="outline" size="icon" aria-label="Zoom out">
          <Icon icon={faMinus} />
        </Button>
        <ButtonGroupText>100%</ButtonGroupText>
        <Button variant="outline" size="icon" aria-label="Zoom in">
          <Icon icon={faPlus} />
        </Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Invite">
        <Input placeholder="email@example.com" aria-label="Email" />
        <Button variant="outline">Invite</Button>
      </ButtonGroup>
    </div>
  );
}

/** Vertical
 * Stack the group with `orientation="vertical"`. */
export function Vertical() {
  return (
    <ButtonGroup orientation="vertical" aria-label="Alignment">
      <Button variant="outline">Top</Button>
      <Button variant="outline">Middle</Button>
      <Button variant="outline">Bottom</Button>
    </ButtonGroup>
  );
}
