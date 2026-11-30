import { useState } from 'react';

import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from '@/index';

/** Editor menubar
 * Desktop-app style menus; arrows move between them. */
export function Editor() {
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            New <MenubarShortcut>⌘N</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Open… <MenubarShortcut>⌘O</MenubarShortcut>
          </MenubarItem>
          <MenubarSub>
            <MenubarSubTrigger>Export as</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>PDF</MenubarItem>
              <MenubarItem>Word</MenubarItem>
              <MenubarItem>Image</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSeparator />
          <MenubarItem variant="destructive">Move to trash</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Edit</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            Undo <MenubarShortcut>⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Redo <MenubarShortcut>⇧⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem disabled>Paste</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}

/** View options
 * Checkbox and radio items keep state. */
export function ViewOptions() {
  const [rulers, setRulers] = useState(true);
  const [layout, setLayout] = useState('single');
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarCheckboxItem checked={rulers} onCheckedChange={setRulers}>
            Rulers
          </MenubarCheckboxItem>
          <MenubarSeparator />
          <MenubarLabel inset>Page layout</MenubarLabel>
          <MenubarRadioGroup value={layout} onValueChange={setLayout}>
            <MenubarRadioItem value="single">Single page</MenubarRadioItem>
            <MenubarRadioItem value="double">Two pages</MenubarRadioItem>
            <MenubarRadioItem value="scroll">Continuous</MenubarRadioItem>
          </MenubarRadioGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}

/** Translated
 * Labels are plain children: translate them like any text. */
export function Translated() {
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>Tệp</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Tạo mới</MenubarItem>
          <MenubarItem>Mở…</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Trợ giúp</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Tài liệu</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}
