import { faFilePen, faFileSignature, faFolderTree } from '@fortawesome/free-solid-svg-icons';

import {
  Icon,
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/index';

/** Site header
 * Rich submenus in a shared animated viewport. */
export function SiteHeader() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Products</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[400px] gap-1 p-1">
              {[
                { icon: faFilePen, title: 'PDF editor', text: 'Edit, annotate and merge PDFs.' },
                { icon: faFileSignature, title: 'eSign', text: 'Collect legally binding signatures.' },
                { icon: faFolderTree, title: 'Workspaces', text: 'Organize documents with your team.' },
              ].map((item) => (
                <li key={item.title}>
                  <NavigationMenuLink href={`#${item.title}`} className="flex-row items-start gap-3">
                    <Icon icon={item.icon} className="mt-0.5" />
                    <span className="flex flex-col gap-0.5">
                      <span className="font-medium">{item.title}</span>
                      <span className="text-muted-foreground">{item.text}</span>
                    </span>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[240px] gap-1 p-1">
              <li>
                <NavigationMenuLink href="#docs">Documentation</NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="#blog">Blog</NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#pricing" className={navigationMenuTriggerStyle()}>
            Pricing
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}

/** Without viewport
 * `viewport={false}` renders each submenu under its own trigger. */
export function NoViewport() {
  return (
    <NavigationMenu viewport={false}>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Account</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-48 gap-1">
              <li>
                <NavigationMenuLink href="#profile">Profile</NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="#billing">Billing</NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}

/** Links only
 * Mark the current page with `active`. */
export function LinksOnly() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        {['Home', 'Documents', 'Templates'].map((label, i) => (
          <NavigationMenuItem key={label}>
            <NavigationMenuLink href={`#${label}`} active={i === 1} className={navigationMenuTriggerStyle()}>
              {label}
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
