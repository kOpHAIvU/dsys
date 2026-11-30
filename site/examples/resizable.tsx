import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/index';

/** Horizontal
 * Drag the handle, or focus it and use the arrow keys. */
export function Horizontal() {
  return (
    <ResizablePanelGroup direction="horizontal" className="max-w-md rounded-lg border" style={{ height: 180 }}>
      <ResizablePanel defaultSize={30} minSize={20}>
        <div className="flex h-full items-center justify-center text-sm">Pages</div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={70}>
        <div className="flex h-full items-center justify-center text-sm">Viewer</div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}

/** Nested
 * Groups inside panels, in either direction. */
export function Nested() {
  return (
    <ResizablePanelGroup direction="horizontal" className="max-w-md rounded-lg border" style={{ height: 220 }}>
      <ResizablePanel defaultSize={40}>
        <div className="flex h-full items-center justify-center text-sm">Sidebar</div>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize={60}>
        <ResizablePanelGroup direction="vertical">
          <ResizablePanel defaultSize={65}>
            <div className="flex h-full items-center justify-center text-sm">Editor</div>
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={35}>
            <div className="flex h-full items-center justify-center text-sm">Comments</div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}

/** Collapsible panel
 * `collapsible` + `collapsedSize` snap a panel shut. */
export function Collapsible() {
  return (
    <ResizablePanelGroup direction="horizontal" className="max-w-md rounded-lg border" style={{ height: 160 }}>
      <ResizablePanel defaultSize={25} minSize={15} collapsible collapsedSize={4}>
        <div className="flex h-full items-center justify-center text-xs text-muted-foreground">Drag me shut</div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={75}>
        <div className="flex h-full items-center justify-center text-sm">Content</div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
