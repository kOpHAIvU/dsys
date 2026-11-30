import { useState } from 'react';

import {
  Button,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  Slider,
} from '@/index';

/** Bottom drawer
 * Drag the handle down, press Esc, or use the buttons. */
export function Bottom() {
  const [goal, setGoal] = useState([350]);
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">Set goal</Button>
      </DrawerTrigger>
      <DrawerContent>
        <div className="mx-auto w-full max-w-sm">
          <DrawerHeader>
            <DrawerTitle>Monthly signatures</DrawerTitle>
            <DrawerDescription>Set the team goal.</DrawerDescription>
          </DrawerHeader>
          <div className="space-y-4 p-4">
            <p className="text-center text-5xl font-bold tabular-nums">{goal[0]}</p>
            <Slider value={goal} onValueChange={setGoal} min={50} max={1000} step={50} thumbLabels={['Goal']} />
          </div>
          <DrawerFooter>
            <Button>Save</Button>
            <DrawerClose asChild>
              <Button variant="outline">Cancel</Button>
            </DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  );
}

/** Directions
 * `direction` on the root: top, right, bottom, left. */
export function Directions() {
  return (
    <div className="flex flex-wrap gap-2">
      {(['top', 'right', 'bottom', 'left'] as const).map((direction) => (
        <Drawer key={direction} direction={direction}>
          <DrawerTrigger asChild>
            <Button variant="outline">{direction}</Button>
          </DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>From the {direction}</DrawerTitle>
              <DrawerDescription>Swipe toward the edge to close.</DrawerDescription>
            </DrawerHeader>
          </DrawerContent>
        </Drawer>
      ))}
    </div>
  );
}

/** Without handle
 * `showHandle={false}` for drawers that should not look draggable. */
export function NoHandle() {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="secondary">Share</Button>
      </DrawerTrigger>
      <DrawerContent showHandle={false}>
        <DrawerHeader>
          <DrawerTitle>Share document</DrawerTitle>
          <DrawerDescription>Send a link by email.</DrawerDescription>
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button>Copy link</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
