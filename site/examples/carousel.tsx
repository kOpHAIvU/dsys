import { useEffect, useState } from 'react';

import {
  Card,
  CardContent,
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/index';

/** Basic
 * One slide per view with previous / next buttons. Arrow keys work when it has focus. */
export function Basic() {
  return (
    <Carousel className="mx-12 w-full max-w-xs" aria-label="Templates">
      <CarouselContent>
        {['NDA', 'Invoice', 'Offer letter', 'Lease', 'Receipt'].map((name) => (
          <CarouselItem key={name}>
            <Card>
              <CardContent className="flex aspect-video items-center justify-center text-xl font-semibold">
                {name}
              </CardContent>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}

/** Several per view
 * Size items with `basis-*`; `opts.align` controls snapping. */
export function Multiple() {
  return (
    <Carousel opts={{ align: 'start' }} className="mx-12 w-full max-w-md" aria-label="Recent documents">
      <CarouselContent>
        {Array.from({ length: 8 }, (_, i) => (
          <CarouselItem key={i} className="basis-1/2 sm:basis-1/3">
            <Card>
              <CardContent className="flex aspect-square items-center justify-center text-2xl font-semibold">
                {i + 1}
              </CardContent>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}

/** With API
 * `setApi` gives the Embla instance, e.g. for a slide counter. */
export function WithApi() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!api) return;
    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);
    api.on('select', () => setCurrent(api.selectedScrollSnap() + 1));
  }, [api]);

  return (
    <div className="mx-12 w-full max-w-xs space-y-2">
      <Carousel setApi={setApi} aria-label="Pages">
        <CarouselContent>
          {Array.from({ length: 5 }, (_, i) => (
            <CarouselItem key={i}>
              <Card>
                <CardContent className="flex aspect-video items-center justify-center text-xl font-semibold">
                  Page {i + 1}
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
      <p className="text-center text-sm text-muted-foreground" aria-live="polite">
        Slide {current} of {count}
      </p>
    </div>
  );
}
