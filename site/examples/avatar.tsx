import { Avatar, AvatarFallback, AvatarImage } from '@/index';

/** Image with fallback
 * The fallback shows while the image loads or if it fails. */
export function Basic() {
  return (
    <div className="flex items-center gap-3">
      <Avatar>
        <AvatarImage src="/avatars/vu-le.svg" alt="Vu Le" />
        <AvatarFallback>VL</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage src="/broken.png" alt="Gia Bao" />
        <AvatarFallback>GB</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback />
      </Avatar>
    </div>
  );
}

/** Sizes
 * Size with `className`. */
export function Sizes() {
  return (
    <div className="flex items-end gap-3">
      <Avatar className="size-6">
        <AvatarFallback className="text-xs">S</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>M</AvatarFallback>
      </Avatar>
      <Avatar className="size-12">
        <AvatarImage src="/avatars/kophaivu.svg" alt="KoPhaiVu" />
        <AvatarFallback>L</AvatarFallback>
      </Avatar>
      <Avatar className="size-16 rounded-lg">
        <AvatarImage src="/avatars/pepe.svg" alt="Pepe" className="rounded-lg" />
        <AvatarFallback className="rounded-lg">XL</AvatarFallback>
      </Avatar>
    </div>
  );
}

/** Group
 * Overlap avatars for a list of people. */
export function Group() {
  return (
    <div className="flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background">
      {[
        { name: 'Vu Le', src: '/avatars/vu-le.svg' },
        { name: 'KoPhaiVu', src: '/avatars/kophaivu.svg' },
        { name: 'Gia Bao', src: '/avatars/gia-bao.svg' },
        { name: 'Pepe', src: '/avatars/pepe.svg' },
      ].map((person) => (
        <Avatar key={person.name}>
          <AvatarImage src={person.src} alt={person.name} />
          <AvatarFallback>{person.name.slice(0, 2)}</AvatarFallback>
        </Avatar>
      ))}
      <Avatar>
        <AvatarFallback className="text-xs">+3</AvatarFallback>
      </Avatar>
    </div>
  );
}
