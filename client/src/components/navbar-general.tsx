import { Button } from "@/components/ui/button";
import { ChevronRight, ChevronDown, Menu, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useState, useEffect, useRef } from "react";
import brandMark from "@/assets/ui-element.png";

interface NavbarProps {
  onScrollToDemo?: () => void;
  onScrollToPricing?: () => void;
  onScrollToIntegrations?: () => void;
}

const productLeftItems = [
  { id: "how-it-works", label: "Optimize Conversions", href: "/how-it-works", desc: "See how Grunt turns visitors into paying customers" },
  { id: "studio", label: "Studio", href: "/studio", desc: "Build an entire business from one prompt" },
  { id: "sales-assistant", label: "Sales & Marketing Assistant", href: "/researcher", desc: "AI that talks to visitors to bring feedback and help sell your product 24/7" },
  { id: "market-research", label: "Market Research", href: "/market-research", desc: "Find trending products with real margins" },
  { id: "whatsapp-sales", label: "WhatsApp Sales", href: "/product/sales", desc: "Close deals and follow up with customers on WhatsApp — automatically" },
];

const rightPanels: Record<string, { href: string; label: string; desc: string; external?: boolean }[]> = {
  "how-it-works": [
    { href: "/why-grunt", label: "Why Grunt", desc: "Why businesses choose Grunt over everything else" },
    { href: "/the-difference", label: "The Difference", desc: "See what changes when Grunt is on your site" },
    { href: "/compare/hotjar-clarity", label: "Grunt vs Hotjar vs Clarity", desc: "See how Grunt compares to heatmap tools" },
    { href: "https://app.getgrunt.co/sign-up", label: "Try Grunt AI", desc: "Get started for free — no credit card required", external: true },
  ],
  "studio": [
    { href: "/studio", label: "How It Works", desc: "See how Grunt builds your entire business from a single prompt" },
    { href: "https://app.getgrunt.co/sign-up", label: "Try Studio Free", desc: "Get started for free — no credit card required", external: true },
  ],
  "sales-assistant": [
    { href: "/researcher", label: "How It Works", desc: "See how the Sales & Marketing Assistant helps you sell more" },
    { href: "/sales/how-it-works", label: "Sell Products 24/7", desc: "Let Grunt sell for you around the clock" },
    { href: "/case-study/frank-body", label: "See Example", desc: "Real results from Frank Body's online store" },
    { href: "https://app.getgrunt.co/sign-up", label: "Try It Free", desc: "Get started for free — no credit card required", external: true },
  ],
  "market-research": [
    { href: "/market-research", label: "How It Works", desc: "See how Market Research finds winning products" },
    { href: "https://app.getgrunt.co/sign-up", label: "Try Market Research", desc: "Get started for free — no credit card required", external: true },
  ],
  "whatsapp-sales": [
    { href: "/product/sales", label: "How It Works", desc: "See how WhatsApp Sales closes deals automatically" },
    { href: "/compare", label: "The Difference", desc: "See how Grunt compares to Zapier, Make.com, and others" },
    { href: "https://app.getgrunt.co/sign-up", label: "Try WhatsApp Sales Today", desc: "Get started for free — no credit card required", external: true },
  ],
};

const physicalStoreLinks = [
  { href: "/researcher/enterprise", label: "Enterprise Solution", desc: "Deploy Grunt in your storefront to understand customers and increase sales" },
  { href: "https://calendly.com/nick-getgrunt/schedule-demo", label: "Book a Demo", desc: "Talk to our team about your retail needs", external: true },
];

const agencyLinks = [
  { href: "/agencies/close-deals", label: "Close Deals", desc: "CRM for WhatsApp — sell your services and close more deals 24/7" },
  { href: "/agencies/whatsapp-sales", label: "WhatsApp Sales", desc: "Build and deploy WhatsApp sales agents for your clients in seconds" },
  { href: "/agencies/whatsapp-marketing", label: "WhatsApp Marketing", desc: "Deploy intelligent WhatsApp marketing for your clients and grow their revenue" },
  { href: "https://calendly.com/nick-getgrunt/schedule-demo", label: "Book a Demo", desc: "Talk to our team about agency partnerships", external: true },
];

function DropdownLink({ item, onClose }: { item: { href: string; label: string; desc: string; external?: boolean }; onClose: () => void }) {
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

function MobileLink({ item, onClose }: { item: { href: string; label: string; desc: string; external?: boolean }; onClose: () => void }) {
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

export function Navbar({ onScrollToDemo, onScrollToPricing, onScrollToIntegrations }: NavbarProps) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileProductOpen, setIsMobileProductOpen] = useState(false);
  const [isMobilePhysicalOpen, setIsMobilePhysicalOpen] = useState(false);
  const [isMobileAgenciesOpen, setIsMobileAgenciesOpen] = useState(false);
  const [mobileActiveSection, setMobileActiveSection] = useState<string>("how-it-works");

  const dropdownRef = useRef<HTMLDivElement>(null);
  const physicalRef = useRef<HTMLDivElement>(null);
  const agenciesRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const physicalTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const agenciesTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [isProductOpen, setIsProductOpen] = useState(false);
  const [isPhysicalOpen, setIsPhysicalOpen] = useState(false);
  const [isAgenciesOpen, setIsAgenciesOpen] = useState(false);
  const [activePanel, setActivePanel] = useState("how-it-works");

  const openDropdown = () => { if (closeTimer.current) clearTimeout(closeTimer.current); setIsProductOpen(true); };
  const closeDropdown = () => { closeTimer.current = setTimeout(() => { setIsProductOpen(false); setActivePanel("how-it-works"); }, 150); };
  const openPhysical = () => { if (physicalTimer.current) clearTimeout(physicalTimer.current); setIsPhysicalOpen(true); };
  const closePhysical = () => { physicalTimer.current = setTimeout(() => setIsPhysicalOpen(false), 150); };
  const openAgencies = () => { if (agenciesTimer.current) clearTimeout(agenciesTimer.current); setIsAgenciesOpen(true); };
  const closeAgencies = () => { agenciesTimer.current = setTimeout(() => setIsAgenciesOpen(false), 150); };

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) { setIsProductOpen(false); setActivePanel("how-it-works"); }
      if (physicalRef.current && !physicalRef.current.contains(e.target as Node)) setIsPhysicalOpen(false);
      if (agenciesRef.current && !agenciesRef.current.contains(e.target as Node)) setIsAgenciesOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="bg-white shadow-sm fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4" dir="ltr">
          <div className="flex items-center space-x-2 sm:space-x-3">
            <Link href="/" className="flex items-center">
              <div
                className="h-10 sm:h-12 w-[180px] sm:w-[220px] bg-contain bg-no-repeat bg-left"
                style={{ backgroundImage: `url(${brandMark})` }}
                role="img"
                aria-label="Grunt AI"
              />
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-6">
            <div ref={dropdownRef} className="relative" onMouseEnter={openDropdown} onMouseLeave={closeDropdown}>
              <button className="flex items-center gap-1 text-gray-700 hover:text-gray-900 font-medium">
                The Product
                <ChevronDown className={`w-4 h-4 transition-transform ${isProductOpen ? 'rotate-180' : ''}`} />
              </button>
              {isProductOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 bg-white rounded-xl shadow-lg border border-gray-100 z-50 w-[620px]">
                  <div className="grid grid-cols-2 gap-0 divide-x divide-gray-100 p-6">
                    <div className="pr-6">
                      <div className="space-y-0.5">
                        {productLeftItems.map((item) => (
                          <div
                            key={item.id}
                            onMouseEnter={() => setActivePanel(item.id)}
                            className={`rounded-lg px-3 py-2.5 cursor-pointer transition-colors ${activePanel === item.id ? 'bg-gray-50' : 'hover:bg-gray-50/50'}`}
                          >
                            <Link href={item.href} onClick={() => setIsProductOpen(false)} className="block">
                              <span className={`block text-sm font-semibold transition-colors ${activePanel === item.id ? 'text-primary' : 'text-gray-900'}`}>{item.label}</span>
                              <span className="block text-xs text-gray-500 mt-0.5">{item.desc}</span>
                            </Link>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="pl-6">
                      <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                        {activePanel === "how-it-works" && "Learn More"}
                        {activePanel === "sales-assistant" && "Sales & Marketing Assistant"}
                        {activePanel === "market-research" && "Market Research"}
                      </span>
                      <div className="mt-3 space-y-1">
                        {rightPanels[activePanel]?.map((item) => (
                          <DropdownLink key={item.href + item.label} item={item} onClose={() => setIsProductOpen(false)} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div ref={physicalRef} className="relative" onMouseEnter={openPhysical} onMouseLeave={closePhysical}>
              <button className="flex items-center gap-1 text-gray-700 hover:text-gray-900 font-medium">
                For Physical Stores
                <ChevronDown className={`w-4 h-4 transition-transform ${isPhysicalOpen ? 'rotate-180' : ''}`} />
              </button>
              {isPhysicalOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 bg-white rounded-xl shadow-lg border border-gray-100 z-50 w-[340px]">
                  <div className="p-6">
                    <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Enterprise</span>
                    <div className="mt-3 space-y-1">
                      {physicalStoreLinks.map((item) => (
                        <DropdownLink key={item.href} item={item} onClose={() => setIsPhysicalOpen(false)} />
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div ref={agenciesRef} className="relative" onMouseEnter={openAgencies} onMouseLeave={closeAgencies}>
              <button className="flex items-center gap-1 text-gray-700 hover:text-gray-900 font-medium">
                For Agencies
                <ChevronDown className={`w-4 h-4 transition-transform ${isAgenciesOpen ? 'rotate-180' : ''}`} />
              </button>
              {isAgenciesOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 bg-white rounded-xl shadow-lg border border-gray-100 z-50 w-[340px]">
                  <div className="p-6">
                    <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Agency Tools</span>
                    <div className="mt-3 space-y-1">
                      {agencyLinks.map((item) => (
                        <DropdownLink key={item.href} item={item} onClose={() => setIsAgenciesOpen(false)} />
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link href="/case-studies" className="text-gray-700 hover:text-gray-900 font-medium">
              Customer Stories
            </Link>

            <Link href="/tools" className="text-gray-700 hover:text-gray-900 font-medium">
              Free Tools
            </Link>

          </div>
          
          <div className="flex items-center space-x-2 sm:space-x-4">
            <Button 
              onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
              size="sm" 
              className="bg-primary hover:bg-primary/90 text-white font-semibold px-3 py-2 sm:px-4 sm:py-2 text-sm sm:text-base rounded-xl"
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

      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-0 bg-white z-[100] overflow-y-auto">
          <div className="flex justify-between items-center px-4 sm:px-6 py-4 border-b border-gray-100">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Link href="/" className="flex items-center" onClick={() => setIsMobileMenuOpen(false)}>
                <div
                  className="h-10 sm:h-12 w-[180px] sm:w-[220px] bg-contain bg-no-repeat bg-left"
                  style={{ backgroundImage: `url(${brandMark})` }}
                  role="img"
                  aria-label="Grunt AI"
                />
              </Link>
            </div>
            <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-gray-700 hover:text-gray-900">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="px-6 pt-6 pb-8">
            <div className="border-b border-gray-100">
              <button onClick={() => setIsMobileProductOpen(!isMobileProductOpen)} className="flex items-center justify-between w-full py-4">
                <span className="text-2xl font-semibold text-gray-900">The Product</span>
                <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${isMobileProductOpen ? 'rotate-180' : ''}`} />
              </button>
              {isMobileProductOpen && (
                <div className="pb-4 pl-4">
                  <div>
                    <button onClick={() => setMobileActiveSection(mobileActiveSection === "how-it-works" ? "" : "how-it-works")} className="flex items-center justify-between w-full py-2">
                      <span className="text-lg font-medium text-gray-700">Optimize Conversions</span>
                      <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${mobileActiveSection === "how-it-works" ? 'rotate-180' : ''}`} />
                    </button>
                    {mobileActiveSection === "how-it-works" && (
                      <div className="pl-4 mt-1 space-y-1">
                        <Link href="/how-it-works" className="block py-2" onClick={() => setIsMobileMenuOpen(false)}>
                          <span className="text-base font-medium text-gray-700">Overview</span>
                          <span className="block text-sm text-gray-400 mt-0.5">See how Grunt turns visitors into paying customers</span>
                        </Link>
                        {rightPanels["how-it-works"].map((item) => (
                          <MobileLink key={item.href + item.label} item={item} onClose={() => setIsMobileMenuOpen(false)} />
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-1">
                    <button onClick={() => setMobileActiveSection(mobileActiveSection === "studio" ? "" : "studio")} className="flex items-center justify-between w-full py-2">
                      <span className="text-lg font-medium text-gray-700">Studio</span>
                      <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${mobileActiveSection === "studio" ? 'rotate-180' : ''}`} />
                    </button>
                    {mobileActiveSection === "studio" && (
                      <div className="pl-4 mt-1 space-y-1">
                        {rightPanels["studio"].map((item) => (
                          <MobileLink key={item.href + item.label} item={item} onClose={() => setIsMobileMenuOpen(false)} />
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-1">
                    <button onClick={() => setMobileActiveSection(mobileActiveSection === "sales-assistant" ? "" : "sales-assistant")} className="flex items-center justify-between w-full py-2">
                      <span className="text-lg font-medium text-gray-700">Sales & Marketing Assistant</span>
                      <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${mobileActiveSection === "sales-assistant" ? 'rotate-180' : ''}`} />
                    </button>
                    {mobileActiveSection === "sales-assistant" && (
                      <div className="pl-4 mt-1 space-y-1">
                        {rightPanels["sales-assistant"].map((item) => (
                          <MobileLink key={item.href + item.label} item={item} onClose={() => setIsMobileMenuOpen(false)} />
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-1">
                    <button onClick={() => setMobileActiveSection(mobileActiveSection === "market-research" ? "how-it-works" : "market-research")} className="flex items-center justify-between w-full py-2">
                      <span className="text-lg font-medium text-gray-700">Market Research</span>
                      <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${mobileActiveSection === "market-research" ? 'rotate-180' : ''}`} />
                    </button>
                    {mobileActiveSection === "market-research" && (
                      <div className="pl-4 mt-1 space-y-1">
                        {rightPanels["market-research"].map((item) => (
                          <MobileLink key={item.href + item.label} item={item} onClose={() => setIsMobileMenuOpen(false)} />
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-1">
                    <button onClick={() => setMobileActiveSection(mobileActiveSection === "whatsapp-sales" ? "how-it-works" : "whatsapp-sales")} className="flex items-center justify-between w-full py-2">
                      <span className="text-lg font-medium text-gray-700">WhatsApp Sales</span>
                      <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${mobileActiveSection === "whatsapp-sales" ? 'rotate-180' : ''}`} />
                    </button>
                    {mobileActiveSection === "whatsapp-sales" && (
                      <div className="pl-4 mt-1 space-y-1">
                        {rightPanels["whatsapp-sales"].map((item) => (
                          <MobileLink key={item.href + item.label} item={item} onClose={() => setIsMobileMenuOpen(false)} />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="border-b border-gray-100">
              <button onClick={() => setIsMobilePhysicalOpen(!isMobilePhysicalOpen)} className="flex items-center justify-between w-full py-4">
                <span className="text-2xl font-semibold text-gray-900">For Physical Stores</span>
                <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${isMobilePhysicalOpen ? 'rotate-180' : ''}`} />
              </button>
              {isMobilePhysicalOpen && (
                <div className="pb-4 pl-4">
                  <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Enterprise</span>
                  <div className="mt-2 space-y-1">
                    {physicalStoreLinks.map((item) => (
                      <MobileLink key={item.href} item={item} onClose={() => setIsMobileMenuOpen(false)} />
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="border-b border-gray-100">
              <button onClick={() => setIsMobileAgenciesOpen(!isMobileAgenciesOpen)} className="flex items-center justify-between w-full py-4">
                <span className="text-2xl font-semibold text-gray-900">For Agencies</span>
                <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${isMobileAgenciesOpen ? 'rotate-180' : ''}`} />
              </button>
              {isMobileAgenciesOpen && (
                <div className="pb-4 pl-4">
                  <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Agency Tools</span>
                  <div className="mt-2 space-y-1">
                    {agencyLinks.map((item) => (
                      <MobileLink key={item.href} item={item} onClose={() => setIsMobileMenuOpen(false)} />
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link href="/case-studies" className="flex items-center justify-between py-4 border-b border-gray-100" onClick={() => setIsMobileMenuOpen(false)}>
              <span className="text-2xl font-semibold text-gray-900">Customer Stories</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </Link>

            <Link href="/tools" className="flex items-center justify-between py-4 border-b border-gray-100" onClick={() => setIsMobileMenuOpen(false)}>
              <span className="text-2xl font-semibold text-gray-900">Free Tools</span>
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
                onClick={() => { window.location.href = 'https://app.getgrunt.co/sign-up'; setIsMobileMenuOpen(false); }}
                className="w-full py-3.5 h-auto text-center font-semibold bg-primary hover:bg-primary/90 text-white rounded-xl"
              >
                Try FREE
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}