import { Globe, PanelLeft, LogIn } from "lucide-react";

export default function DemoHeader({ onToggleSidebar }: { onToggleSidebar: () => void }) {
  return (
    <header className="sticky top-0 z-40 flex items-center justify-between gap-2 px-3 py-2 border-b border-border bg-background/80 backdrop-blur-sm">
      <button onClick={onToggleSidebar} className="p-1.5 rounded-md hover:bg-accent text-muted-foreground">
        <PanelLeft className="w-4 h-4" />
      </button>
      <div className="flex items-center gap-1 sm:gap-2">
        <button className="flex items-center gap-1.5 text-muted-foreground px-2 sm:px-3 py-1 text-sm">
          <Globe className="w-4 h-4" />
          <span className="hidden sm:inline">العربية</span>
        </button>
        <button className="px-2 sm:px-3 py-1 text-sm text-muted-foreground">
          <span className="hidden sm:inline">Sign in</span>
          <LogIn className="w-4 h-4 sm:hidden" />
        </button>
        <button className="bg-primary text-primary-foreground text-sm font-medium px-3 py-1.5 rounded-md">
          Get started
        </button>
      </div>
    </header>
  );
}
