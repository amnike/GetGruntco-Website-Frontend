import {
  Sparkles, Home, Search, Code2, Globe, Rocket, Building2, Radio, Stethoscope,
  Bot, FileText, Settings, X,
} from "lucide-react";
import type { TabKey } from "./types";

const navItems = [{ title: "Home", icon: Home }];
const startNewItems = [
  { title: "Market Research", icon: Search },
  { title: "Build An App", icon: Code2 },
];
const growExistingItems = [
  { title: "Activity", icon: Radio },
  { title: "Diagnosis", icon: Stethoscope },
  { title: "Auto-Fix Agent", icon: Bot },
  { title: "My Sites", icon: Globe },
  { title: "Reports", icon: FileText },
];

function SidebarContent({ activeTab }: { activeTab: TabKey }) {
  const studioActive = activeTab === "idea" || activeTab === "logo";
  const growActive = activeTab === "customers";
  const researchActive = activeTab === "products";
  const appActive = activeTab === "app";

  return (
    <>
      <div className="px-4 pt-4 pb-2">
        <img
          src="https://app.getgrunt.co/assets/grunt-horizontal_1771400016063-BPpNPNNw.png"
          alt="Grunt"
          className="max-w-[180px] w-full h-auto object-contain object-left"
        />
      </div>

      <div className="flex-1 px-2 py-1 overflow-y-auto">
        <div className="py-2">
          <p className="px-3 py-1 text-xs font-medium text-muted-foreground">Navigation</p>
          {navItems.map((item) => (
            <div key={item.title} className="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm text-sidebar-foreground">
              <item.icon className="w-4 h-4" />
              <span>{item.title}</span>
            </div>
          ))}
        </div>

        <div className="py-2">
          <p className="px-3 py-1 text-xs font-medium text-muted-foreground">Services</p>
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm ${studioActive || growActive ? "text-sidebar-accent-foreground" : "text-sidebar-foreground"}`}>
            <Sparkles className="w-4 h-4" />
            <span>Grunt Studio</span>
          </div>
          <div className="ml-4 border-l border-sidebar-border pl-2">
            <div className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-sm truncate ${studioActive ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium" : "text-sidebar-foreground"}`}>
              <Rocket className="w-3 h-3 shrink-0" />
              <span className="truncate">Start New</span>
            </div>
            <div className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-sm truncate ${growActive ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium" : "text-sidebar-foreground"}`}>
              <Building2 className="w-3 h-3 shrink-0" />
              <span className="truncate">Grow Existing</span>
            </div>
          </div>
          {startNewItems.map((item) => {
            const isActive = (item.title === "Market Research" && researchActive) || (item.title === "Build An App" && appActive);
            return (
              <div key={item.title} className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm ${isActive ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium" : "text-sidebar-foreground"}`}>
                <item.icon className="w-4 h-4" />
                <span>{item.title}</span>
              </div>
            );
          })}
        </div>

        <div className="py-2">
          <p className="px-3 py-1 text-xs font-medium text-muted-foreground">My Website</p>
          {growExistingItems.map((item) => (
            <div key={item.title} className="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm text-sidebar-foreground">
              <item.icon className="w-4 h-4" />
              <span>{item.title}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-sidebar-border">
        <div className="flex items-center gap-2 px-5 py-3 text-sm text-sidebar-foreground">
          <Settings className="w-4 h-4" />
          <span>Settings</span>
        </div>
      </div>
    </>
  );
}

export default function DemoSidebar({ activeTab, open, onClose }: { activeTab: TabKey; open: boolean; onClose: () => void }) {
  return (
    <>
      <div className="hidden md:flex w-[14rem] border-r border-sidebar-border bg-sidebar flex-shrink-0 flex-col overflow-y-auto">
        <SidebarContent activeTab={activeTab} />
      </div>

      {open && (
        <>
          <div className="fixed inset-0 z-50 bg-black/40 md:hidden" onClick={onClose} />
          <div className="fixed inset-y-0 left-0 z-50 w-[18rem] bg-sidebar border-r border-sidebar-border flex flex-col md:hidden animate-in slide-in-from-left duration-200">
            <div className="flex items-center justify-between px-4 pt-4 pb-2">
              <img
                src="https://app.getgrunt.co/assets/grunt-horizontal_1771400016063-BPpNPNNw.png"
                alt="Grunt"
                className="max-w-[140px] h-auto object-contain"
              />
              <button onClick={onClose} className="p-1 rounded-md hover:bg-sidebar-accent text-muted-foreground">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <SidebarContent activeTab={activeTab} />
            </div>
          </div>
        </>
      )}
    </>
  );
}
