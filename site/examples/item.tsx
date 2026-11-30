import { faChevronRight, faFilePdf, faShieldHalved } from '@fortawesome/free-solid-svg-icons';

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Badge,
  Button,
  Icon,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from '@/index';

/** Variants
 * Default, outline and muted. */
export function Variants() {
  return (
    <div className="grid w-full max-w-md gap-3">
      {(['default', 'outline', 'muted'] as const).map((variant) => (
        <Item key={variant} variant={variant}>
          <ItemContent>
            <ItemTitle>{variant}</ItemTitle>
            <ItemDescription>Two-factor authentication is on.</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button size="sm" variant="outline">
              Manage
            </Button>
          </ItemActions>
        </Item>
      ))}
    </div>
  );
}

/** List with media
 * `ItemGroup` + `ItemSeparator` for lists; media can be an icon or an image. */
export function List() {
  return (
    <ItemGroup className="w-full max-w-md rounded-lg border">
      <Item>
        <ItemMedia variant="icon">
          <Icon icon={faFilePdf} />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>
            Contract.pdf <Badge variant="success">Signed</Badge>
          </ItemTitle>
          <ItemDescription>4 pages · signed by 3 people</ItemDescription>
        </ItemContent>
      </Item>
      <ItemSeparator />
      <Item>
        <ItemMedia variant="image">
          <Avatar className="size-10 rounded-sm">
            <AvatarImage src="/avatars/pepe.svg" alt="" />
            <AvatarFallback>PP</AvatarFallback>
          </Avatar>
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Pepe</ItemTitle>
          <ItemDescription>pepe@company.com</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Badge variant="outline">Viewer</Badge>
        </ItemActions>
      </Item>
    </ItemGroup>
  );
}

/** As a link
 * `asChild` makes the whole row one link. `size="sm"` for dense lists. */
export function AsLink() {
  return (
    <Item asChild variant="outline" size="sm" className="w-full max-w-md">
      <a href="#security">
        <ItemMedia>
          <Icon icon={faShieldHalved} />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Security settings</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Icon icon={faChevronRight} size="xs" />
        </ItemActions>
      </a>
    </Item>
  );
}
