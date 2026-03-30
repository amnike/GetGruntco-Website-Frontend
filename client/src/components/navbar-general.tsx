import { Button } from "@/components/ui/button";
import { ExpertFloatingWidget } from "@/components/expert-floating-widget";
import { ChevronRight, ChevronDown, Menu, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useState, useEffect, useRef } from "react";
import brandMark from "@assets/grunt-en-badge-horizontal_1774278389558.png";

interface NavbarProps {
  onScrollToDemo?: () => void;
  onScrollToPricing?: () => void;
  onScrollToIntegrations?: () => void;
}

type PanelItem = { href: string; label: string; desc: string; external?: boolean };
type LeftItem = { id: string; label: string; href: string; desc: string };

const startBusinessItems: LeftItem[] = [
  { id: "start-new", label: "Start New Business", href: "/studio", desc: "Get a logo, website, and growth plan — from one prompt" },
  { id: "sb-market-research", label: "Find Money Making Ideas", href: "/market-research", desc: "Find trending products with real margins before anyone else" },
  { id: "sb-build-app", label: "Build An App", href: "/build-an-app", desc: "Design a website + app for less than $99" },
  { id: "sb-logo-website", label: "Get Logo Or Website", href: "/get-logo-website", desc: "Generate your brand, logo, and website in seconds" },
  { id: "sb-create-ads", label: "Create Winning Ads", href: "/create-ads", desc: "Get high-converting ad creatives ready to launch in minutes" },
];

const startBusinessPanels: Record<string, PanelItem[]> = {
  "start-new": [
    { href: "/studio", label: "How It Works", desc: "See how Grunt builds your entire business from a single prompt" },
    { href: "/the-difference", label: "The Difference", desc: "ChatGPT gives advice. Grunt gets it done." },
    { href: "https://app.getgrunt.co/", label: "Try Studio Free", desc: "Get started for free — no credit card required", external: true },
  ],
  "sb-market-research": [
    { href: "/market-research", label: "How It Works", desc: "See how Market Research finds winning products" },
    { href: "/the-difference", label: "The Difference", desc: "ChatGPT gives advice. Grunt gets it done." },
    { href: "https://app.getgrunt.co/", label: "Try Market Research", desc: "Get started for free — no credit card required", external: true },
  ],
  "sb-build-app": [
    { href: "/build-an-app", label: "How It Works", desc: "Go from idea to app store in minutes" },
    { href: "/the-difference", label: "The Difference", desc: "ChatGPT gives advice. Grunt gets it done." },
    { href: "https://app.getgrunt.co/", label: "Build My App", desc: "Get started for free — no credit card required", external: true },
  ],
  "sb-logo-website": [
    { href: "/studio", label: "How It Works", desc: "Generate your full brand with one prompt" },
    { href: "/website-difference", label: "The Difference", desc: "Why Grunt beats Shopify and WooCommerce." },
    { href: "https://app.getgrunt.co/", label: "Get Started Free", desc: "No credit card required", external: true },
  ],
  "sb-create-ads": [
    { href: "/create-ads", label: "How It Works", desc: "See how Grunt builds winning ad creatives for your brand" },
    { href: "https://app.getgrunt.co/", label: "Create My Ads Free", desc: "No experience needed — ready in minutes", external: true },
  ],
};

const startBusinessPanelLabels: Record<string, string> = {
  "start-new":          "Ready to launch?",
  "sb-market-research": "Not sure what to sell?",
  "sb-build-app":       "Need a mobile app?",
  "sb-logo-website":    "Need a brand?",
  "sb-create-ads":      "Ready to run ads?",
};

const growBusinessItems: LeftItem[] = [
  { id: "gb-increase-sales", label: "Increase Your Sales", href: "/optimize-conversions", desc: "See how Grunt turns visitors into paying customers" },
  { id: "gb-build-app", label: "Build An App", href: "/build-an-app", desc: "Build a mobile app for less than $99" },
  { id: "gb-sales-assistant", label: "24/7 Sales Assistant", href: "/researcher", desc: "AI that talks to visitors and helps sell your product 24/7" },
  { id: "gb-whatsapp", label: "WhatsApp Sales", href: "/product/sales", desc: "Close deals and follow up on WhatsApp — automatically" },
  { id: "gb-stores", label: "For Physical Stores", href: "/researcher/enterprise", desc: "Deploy Grunt in your storefront to understand customers" },
  { id: "gb-create-ads", label: "Create Winning Ads", href: "/create-ads", desc: "Get high-converting ad creatives ready to launch in minutes" },
];

const growBusinessPanels: Record<string, PanelItem[]> = {
  "gb-increase-sales": [
    { href: "/optimize-conversions", label: "How It Works", desc: "See how Grunt turns visitors into paying customers" },
    { href: "/why-grunt", label: "Why Grunt", desc: "Why businesses choose Grunt over everything else" },
    { href: "https://app.getgrunt.co/", label: "Try It Free", desc: "Get started — no credit card required", external: true },
  ],
  "gb-build-app": [
    { href: "/build-an-app", label: "How It Works", desc: "Custom app with your brand in minutes" },
    { href: "https://app.getgrunt.co/", label: "Build My App", desc: "Get started for free — no credit card required", external: true },
  ],
  "gb-sales-assistant": [
    { href: "/researcher", label: "How It Works", desc: "See how the Sales & Marketing Assistant helps you sell more" },
    { href: "https://app.getgrunt.co/", label: "Try It Free", desc: "Get started for free — no credit card required", external: true },
  ],
  "gb-whatsapp": [
    { href: "/product/sales", label: "How It Works", desc: "See how WhatsApp Sales closes deals automatically" },
    { href: "https://app.getgrunt.co/", label: "Try WhatsApp Sales", desc: "Get started for free — no credit card required", external: true },
  ],
  "gb-stores": [
    { href: "/researcher/enterprise", label: "Enterprise Solution", desc: "Deploy Grunt in your storefront" },
    { href: "https://calendly.com/nick-getgrunt/schedule-demo", label: "Speak to an expert", desc: "Talk to our team about your retail needs", external: true },
  ],
  "gb-create-ads": [
    { href: "/create-ads", label: "How It Works", desc: "See how Grunt builds winning ad creatives for your brand" },
    { href: "https://app.getgrunt.co/", label: "Create My Ads Free", desc: "No experience needed — ready in minutes", external: true },
  ],
};

const growBusinessPanelLabels: Record<string, string> = {
  "gb-increase-sales":  "Get more customers",
  "gb-build-app":       "Need a mobile app?",
  "gb-sales-assistant": "Never miss a lead",
  "gb-whatsapp":        "Close more deals",
  "gb-stores":          "Have a physical store?",
  "gb-create-ads":      "Ready to run ads?",
};

const useCasesItems: PanelItem[] = [
  { href: "/coffee-shop", label: "Coffee Shops", desc: "Loyalty apps, preloaded wallets, and mobile ordering for cafes" },
  { href: "/restaurants", label: "Restaurants", desc: "Fill more seats, reduce no-shows, and bring customers back" },
  { href: "/ecommerce", label: "E-Commerce Stores", desc: "Find money-making products and grow your online store" },
  { href: "/salons", label: "Salons & Beauty", desc: "Stay fully booked with WhatsApp bookings and loyalty rewards" },
  { href: "/real-estate", label: "Real Estate", desc: "AI sales assistant to capture and close more leads" },
];

const agencyLinks: PanelItem[] = [
  { href: "/agencies/close-deals", label: "Close Deals", desc: "CRM for WhatsApp — sell your services and close more deals 24/7" },
  { href: "/agencies/whatsapp-sales", label: "WhatsApp Sales", desc: "Build and deploy WhatsApp sales agents for your clients in seconds" },
  { href: "/agencies/whatsapp-marketing", label: "WhatsApp Marketing", desc: "Deploy intelligent WhatsApp marketing for your clients and grow their revenue" },
  { href: "https://calendly.com/nick-getgrunt/schedule-demo", label: "Speak to an expert", desc: "Talk to our team about agency partnerships", external: true },
];

function DropdownLink({ item, onClose }: { item: PanelItem; onClose: () => void }) {
  if (item.external) {
    return (
      <a href={item.href} onClick={onClose} className="block py-2 group" target={item.href.startsWith('https://calendly') ? '_blank' : undefined} rel={item.href.startsWith('https://calendly') ? 'noopener noreferrer' : undefined}>
        <span className="block text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors">{item.label}</span>
        <span className="block text-xs text-gray-500 mt-0.5">{item.desc}</span>
      </a>
    );
  }
  return (
    <Link href={item.href} onClick={onClose} className="block py-2 group">
      <span className="block text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors">{item.label}</span>
      <span className="block text-xs text-gray-500 mt-0.5">{item.desc}</span>
    </Link>
  );
}

function MobileLink({ item, onClose }: { item: PanelItem; onClose: () => void }) {
  if (item.external) {
    return (
      <a href={item.href} className="block py-2" onClick={onClose} target={item.href.startsWith('https://calendly') ? '_blank' : undefined} rel={item.href.startsWith('https://calendly') ? 'noopener noreferrer' : undefined}>
        <span className="text-lg font-medium text-gray-700">{item.label}</span>
        <span className="block text-sm text-gray-400 mt-0.5">{item.desc}</span>
      </a>
    );
  }
  return (
    <Link href={item.href} className="block py-2" onClick={onClose}>
      <span className="text-lg font-medium text-gray-700">{item.label}</span>
      <span className="block text-sm text-gray-400 mt-0.5">{item.desc}</span>
    </Link>
  );
}

function TwoColDropdown({
  isOpen,
  items,
  panels,
  panelLabels,
  activePanel,
  setActivePanel,
  onClose,
}: {
  isOpen: boolean;
  items: LeftItem[];
  panels: Record<string, PanelItem[]>;
  panelLabels: Record<string, string>;
  activePanel: string;
  setActivePanel: (id: string) => void;
  onClose: () => void;
}) {
  if (!isOpen) return null;
  return (
    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 bg-white rounded-xl shadow-lg border border-gray-100 z-50 w-[620px]">
      <div className="grid grid-cols-2 gap-0 divide-x divide-gray-100 p-6">
        <div className="pr-6">
          <div className="space-y-0.5">
            {items.map((item) => (
              <div
                key={item.id}
                onMouseEnter={() => setActivePanel(item.id)}
                className={`rounded-lg px-3 py-2.5 cursor-pointer transition-colors ${activePanel === item.id ? 'bg-gray-50' : 'hover:bg-gray-50/50'}`}
              >
                <Link href={item.href} onClick={onClose} className="block">
                  <span className={`block text-sm font-semibold transition-colors ${activePanel === item.id ? 'text-primary' : 'text-gray-900'}`}>{item.label}</span>
                  <span className="block text-xs text-gray-500 mt-0.5">{item.desc}</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
        <div className="pl-6">
          <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
            {panelLabels[activePanel] ?? ""}
          </span>
          <div className="mt-3 space-y-1">
            {(panels[activePanel] ?? []).map((item) => (
              <DropdownLink key={item.href + item.label} item={item} onClose={onClose} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Navbar({ onScrollToDemo, onScrollToPricing, onScrollToIntegrations }: NavbarProps) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileStartOpen, setIsMobileStartOpen] = useState(false);
  const [isMobileGrowOpen, setIsMobileGrowOpen] = useState(false);
  const [isMobileAgenciesOpen, setIsMobileAgenciesOpen] = useState(false);

  const startRef = useRef<HTMLDivElement>(null);
  const growRef = useRef<HTMLDivElement>(null);
  const agenciesRef = useRef<HTMLDivElement>(null);
  const useCasesRef = useRef<HTMLDivElement>(null);

  const startTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const growTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const agenciesTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const useCasesTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [isStartOpen, setIsStartOpen] = useState(false);
  const [isGrowOpen, setIsGrowOpen] = useState(false);
  const [isAgenciesOpen, setIsAgenciesOpen] = useState(false);
  const [isUseCasesOpen, setIsUseCasesOpen] = useState(false);
  const [isMobileUseCasesOpen, setIsMobileUseCasesOpen] = useState(false);

  const [startPanel, setStartPanel] = useState("start-new");
  const [growPanel, setGrowPanel] = useState("gb-increase-sales");

  const openStart = () => { if (startTimer.current) clearTimeout(startTimer.current); setIsStartOpen(true); };
  const closeStart = () => { startTimer.current = setTimeout(() => { setIsStartOpen(false); setStartPanel("start-new"); }, 150); };
  const openGrow = () => { if (growTimer.current) clearTimeout(growTimer.current); setIsGrowOpen(true); };
  const closeGrow = () => { growTimer.current = setTimeout(() => { setIsGrowOpen(false); setGrowPanel("gb-increase-sales"); }, 150); };
  const openAgencies = () => { if (agenciesTimer.current) clearTimeout(agenciesTimer.current); setIsAgenciesOpen(true); };
  const closeAgencies = () => { agenciesTimer.current = setTimeout(() => setIsAgenciesOpen(false), 150); };
  const openUseCases = () => { if (useCasesTimer.current) clearTimeout(useCasesTimer.current); setIsUseCasesOpen(true); };
  const closeUseCases = () => { useCasesTimer.current = setTimeout(() => setIsUseCasesOpen(false), 150); };

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (startRef.current && !startRef.current.contains(e.target as Node)) { setIsStartOpen(false); setStartPanel("start-new"); }
      if (growRef.current && !growRef.current.contains(e.target as Node)) { setIsGrowOpen(false); setGrowPanel("gb-increase-sales"); }
      if (agenciesRef.current && !agenciesRef.current.contains(e.target as Node)) setIsAgenciesOpen(false);
      if (useCasesRef.current && !useCasesRef.current.contains(e.target as Node)) setIsUseCasesOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
    <header className="bg-white shadow-sm fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4" dir="ltr">
          <div className="flex items-center space-x-2 sm:space-x-3">
            <Link href="/" className="flex items-center">
              <img loading="eager" decoding="async" fetchpriority="high"
                src={brandMark}
                alt="Grunt AI"
                className="h-10 sm:h-12 w-[180px] sm:w-[220px] object-contain object-left"
              />
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            {/* Start Business */}
            <div ref={startRef} className="relative" onMouseEnter={openStart} onMouseLeave={closeStart}>
              <button className="flex items-center gap-1 text-gray-700 hover:text-gray-900 font-medium">
                Start Business
                <ChevronDown className={`w-4 h-4 transition-transform ${isStartOpen ? 'rotate-180' : ''}`} />
              </button>
              <TwoColDropdown
                isOpen={isStartOpen}
                items={startBusinessItems}
                panels={startBusinessPanels}
                panelLabels={startBusinessPanelLabels}
                activePanel={startPanel}
                setActivePanel={setStartPanel}
                onClose={() => setIsStartOpen(false)}
              />
            </div>

            {/* Grow Business */}
            <div ref={growRef} className="relative" onMouseEnter={openGrow} onMouseLeave={closeGrow}>
              <button className="flex items-center gap-1 text-gray-700 hover:text-gray-900 font-medium">
                Grow Business
                <ChevronDown className={`w-4 h-4 transition-transform ${isGrowOpen ? 'rotate-180' : ''}`} />
              </button>
              <TwoColDropdown
                isOpen={isGrowOpen}
                items={growBusinessItems}
                panels={growBusinessPanels}
                panelLabels={growBusinessPanelLabels}
                activePanel={growPanel}
                setActivePanel={setGrowPanel}
                onClose={() => setIsGrowOpen(false)}
              />
            </div>

            <Link href="/pricing" className="text-gray-700 hover:text-gray-900 font-medium">
              Pricing
            </Link>

            {/* Use Cases */}
            <div ref={useCasesRef} className="relative hidden" onMouseEnter={openUseCases} onMouseLeave={closeUseCases}>
              <button className="flex items-center gap-1 text-gray-700 hover:text-gray-900 font-medium">
                Use Cases
                <ChevronDown className={`w-4 h-4 transition-transform ${isUseCasesOpen ? 'rotate-180' : ''}`} />
              </button>
              {isUseCasesOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 bg-white rounded-xl shadow-lg border border-gray-100 z-50 w-[520px]">
                  <div className="p-5">
                    <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">Industries</p>
                    <div className="grid grid-cols-2 gap-1">
                      {useCasesItems.map((item) => (
                        <Link key={item.href} href={item.href} onClick={() => setIsUseCasesOpen(false)} className="block rounded-lg px-3 py-2.5 hover:bg-gray-50 group transition-colors">
                          <span className="block text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors">{item.label}</span>
                          <span className="block text-xs text-gray-500 mt-0.5">{item.desc}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link href="/case-studies" className="text-gray-700 hover:text-gray-900 font-medium">
              Customer Stories
            </Link>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-4">
            <Button
              onClick={() => window.location.href = 'https://app.getgrunt.co/'}
              size="sm"
              className="bg-[#f7732a] hover:bg-[#e8621a] text-white font-semibold px-3 py-2 sm:px-4 sm:py-2 text-sm sm:text-base rounded-xl"
            >
              Try FREE
            </Button>
            <button
              onClick={() => window.location.href = 'https://app.getgrunt.co/'}
              className="hidden md:inline-flex items-center justify-center h-9 px-3 sm:px-4 text-sm sm:text-base font-semibold text-gray-700 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 hover:border-gray-400 transition-colors duration-200"
            >
              Login
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-gray-900"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-0 bg-white z-[100] overflow-y-auto">
          <div className="flex justify-between items-center px-4 sm:px-6 py-4 border-b border-gray-100">
            <Link href="/" className="flex items-center" onClick={() => setIsMobileMenuOpen(false)}>
              <img loading="eager" decoding="async" fetchpriority="high"
                src={brandMark}
                alt="Grunt AI"
                className="h-10 sm:h-12 w-[180px] sm:w-[220px] object-contain object-left"
              />
            </Link>
            <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-gray-700 hover:text-gray-900">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="px-6 pt-6 pb-8">
            {/* Start Business */}
            <div className="border-b border-gray-100">
              <button onClick={() => setIsMobileStartOpen(!isMobileStartOpen)} className="flex items-center justify-between w-full py-4">
                <div className="text-left">
                  <span className="text-2xl font-semibold text-gray-900">Start Your Business</span>
                  <p className="text-sm text-gray-500 mt-0.5">Ready to launch a new business?</p>
                </div>
                <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform flex-shrink-0 ml-3 ${isMobileStartOpen ? 'rotate-180' : ''}`} />
              </button>
              {isMobileStartOpen && (
                <div className="pb-4 pl-4 space-y-1">
                  {startBusinessItems.map((item) => (
                    <MobileLink key={item.id} item={item} onClose={() => setIsMobileMenuOpen(false)} />
                  ))}
                </div>
              )}
            </div>

            {/* Grow Business */}
            <div className="border-b border-gray-100">
              <button onClick={() => setIsMobileGrowOpen(!isMobileGrowOpen)} className="flex items-center justify-between w-full py-4">
                <div className="text-left">
                  <span className="text-2xl font-semibold text-gray-900">Grow Your Business</span>
                  <p className="text-sm text-gray-500 mt-0.5">Grow your existing business</p>
                </div>
                <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform flex-shrink-0 ml-3 ${isMobileGrowOpen ? 'rotate-180' : ''}`} />
              </button>
              {isMobileGrowOpen && (
                <div className="pb-4 pl-4 space-y-1">
                  {growBusinessItems.map((item) => (
                    <MobileLink key={item.id} item={item} onClose={() => setIsMobileMenuOpen(false)} />
                  ))}
                </div>
              )}
            </div>

            {/* Use Cases */}
            <div className="border-b border-gray-100 hidden">
              <button onClick={() => setIsMobileUseCasesOpen(!isMobileUseCasesOpen)} className="flex items-center justify-between w-full py-4">
                <div className="text-left">
                  <span className="text-2xl font-semibold text-gray-900">Use Cases</span>
                  <p className="text-sm text-gray-500 mt-0.5">See Grunt in action by industry</p>
                </div>
                <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform flex-shrink-0 ml-3 ${isMobileUseCasesOpen ? 'rotate-180' : ''}`} />
              </button>
              {isMobileUseCasesOpen && (
                <div className="pb-4 pl-4 space-y-1">
                  {useCasesItems.map((item) => (
                    <MobileLink key={item.href} item={item} onClose={() => setIsMobileMenuOpen(false)} />
                  ))}
                </div>
              )}
            </div>

            <Link href="/pricing" className="flex items-center justify-between py-4 border-b border-gray-100" onClick={() => setIsMobileMenuOpen(false)}>
              <span className="text-2xl font-semibold text-gray-900">Pricing</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </Link>

            <Link href="/case-studies" className="flex items-center justify-between py-4 border-b border-gray-100" onClick={() => setIsMobileMenuOpen(false)}>
              <span className="text-2xl font-semibold text-gray-900">Customer Stories</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </Link>

            <div className="mt-8 space-y-3">
              <button
                onClick={() => { window.location.href = 'https://app.getgrunt.co/'; setIsMobileMenuOpen(false); }}
                className="w-full py-3.5 text-center font-semibold text-gray-900 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
              >
                Login
              </button>
              <Button
                onClick={() => { window.location.href = 'https://app.getgrunt.co/'; setIsMobileMenuOpen(false); }}
                className="w-full py-3.5 h-auto text-center font-semibold bg-[#f7732a] hover:bg-[#e8621a] text-white rounded-xl"
              >
                Try FREE
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
    <ExpertFloatingWidget />
    </>
  );
}
