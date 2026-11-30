import { faCircleInfo, faCopy, faPenToSquare, faTrashCan } from '@fortawesome/free-solid-svg-icons';

import { Button, Icon, Kbd, Tooltip, TooltipContent, TooltipTrigger } from '@/index';

/** Icon buttons
 * Tooltips explain icon-only actions; the button still needs an `aria-label`. */
export function IconButtons() {
  return (
    <div className="flex gap-1">
      {[
        { icon: faPenToSquare, label: 'Edit' },
        { icon: faCopy, label: 'Duplicate' },
        { icon: faTrashCan, label: 'Delete' },
      ].map((action) => (
        <Tooltip key={action.label}>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon" aria-label={action.label}>
              <Icon icon={action.icon} />
            </Button>
          </TooltipTrigger>
          <TooltipContent>{action.label}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
}

/** Sides
 * `side` on the content. */
export function Sides() {
  return (
    <div className="flex flex-wrap gap-2">
      {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
        <Tooltip key={side}>
          <TooltipTrigger asChild>
            <Button variant="outline" size="sm">
              {side}
            </Button>
          </TooltipTrigger>
          <TooltipContent side={side}>On the {side}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
}

/** With shortcut
 * Tooltips are a good place for keyboard shortcuts. */
export function WithShortcut() {
  return (
    <p className="flex items-center gap-1.5 text-sm">
      Auto-save is on
      <Tooltip>
        <TooltipTrigger asChild>
          <button type="button" className="text-muted-foreground" aria-label="About auto-save">
            <Icon icon={faCircleInfo} size="sm" />
          </button>
        </TooltipTrigger>
        <TooltipContent className="flex items-center gap-2">
          Save now <Kbd>Ctrl S</Kbd>
        </TooltipContent>
      </Tooltip>
    </p>
  );
}
