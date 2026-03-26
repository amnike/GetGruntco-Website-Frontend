import { useState, useEffect } from "react";
import { TABS, type TabKey } from "./demo-components/types";
import DemoSidebar from "./demo-components/DemoSidebar";
import DemoHeader from "./demo-components/DemoHeader";
import StudioDemo from "./demo-components/StudioDemo";
import LogoWebsiteDemo from "./demo-components/LogoWebsiteDemo";
import BuildAppDemo from "./demo-components/BuildAppDemo";
import GrowDemo from "./demo-components/GrowDemo";
import MarketResearchDemo from "./demo-components/MarketResearchDemo";

const DEMO_MAP: Record<TabKey, () => JSX.Element> = {
  idea: StudioDemo,
  logo: LogoWebsiteDemo,
  app: BuildAppDemo,
  customers: GrowDemo,
  products: MarketResearchDemo,
};

export default function GruntDemoPreview({ defaultTab = "idea" }: { defaultTab?: TabKey }) {
  const [activeTab, setActiveTab] = useState<TabKey>(defaultTab);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const ActiveDemo = DEMO_MAP[activeTab];

  useEffect(() => {
    setActiveTab(defaultTab);
  }, [defaultTab]);

  return (
    <div className="font-sans antialiased bg-background text-foreground h-full w-full flex flex-col overflow-hidden rounded-xl border border-border">
      <DemoHeader onToggleSidebar={() => setSidebarOpen((o) => !o)} />
      <div className="flex flex-1 overflow-hidden">
        <DemoSidebar activeTab={activeTab} open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="flex-1 overflow-y-auto bg-background" key={activeTab}>
          <ActiveDemo />
        </div>
      </div>
    </div>
  );
}

export { TABS };
export type { TabKey };

export const CSS_VARIABLES = `
:root {
  --background: 210 20% 98%;
  --foreground: 215 25% 15%;
  --border: 210 15% 91%;
  --card: 210 18% 96%;
  --card-foreground: 215 22% 18%;
  --card-border: 210 16% 93%;
  --sidebar: 210 16% 94%;
  --sidebar-foreground: 215 24% 16%;
  --sidebar-border: 210 14% 90%;
  --sidebar-primary: 217 91% 42%;
  --sidebar-primary-foreground: 210 40% 98%;
  --sidebar-accent: 210 18% 88%;
  --sidebar-accent-foreground: 215 30% 20%;
  --sidebar-ring: 217 91% 42%;
  --primary: 217 91% 42%;
  --primary-foreground: 210 40% 98%;
  --secondary: 210 20% 89%;
  --secondary-foreground: 215 30% 18%;
  --muted: 210 18% 90%;
  --muted-foreground: 215 15% 35%;
  --accent: 210 16% 91%;
  --accent-foreground: 215 28% 16%;
  --input: 210 20% 75%;
  --ring: 217 91% 42%;
  --radius: .5rem;
  --font-sans: Inter, sans-serif;
}
`;
