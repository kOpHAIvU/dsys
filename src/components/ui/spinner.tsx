import { faSpinner } from '@fortawesome/free-solid-svg-icons';

import { Icon, type IconProps } from '@/components/ui/icon';
import { cn } from '@/lib/utils';

/** Spinning Font Awesome loader. Pass `label=""` when the surrounding control already announces loading. */
function Spinner({ className, label = 'Loading', ...props }: Omit<IconProps, 'icon'>) {
  return (
    <Icon
      data-slot="spinner"
      icon={faSpinner}
      label={label}
      className={cn('animate-spin motion-reduce:animate-none', className)}
      {...props}
    />
  );
}

export { Spinner };
