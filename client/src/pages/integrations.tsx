import { useEffect, useState } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Link } from "wouter";
import { 
  ArrowRight, 
  Building2, 
  Home, 
  Stethoscope,
  Check,
  Zap,
  Link2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { 
  SiSalesforce, 
  SiHubspot, 
  SiSlack, 
  SiZoom,
  SiGoogle,
  SiZapier,
  SiNotion,
  SiAirtable,
  SiTwilio,
  SiStripe,
  SiDropbox,
  SiAsana,
  SiJira,
  SiIntercom,
  SiZendesk,
  SiMailchimp,
  SiCalendly
} from "react-icons/si";
import { FaMicrosoft } from "react-icons/fa";
import { ConsultationModal } from "@/components/consultation-modal";

type TabType = "all" | "healthcare" | "real-estate" | "assistant";

interface Integration {
  name: string;
  icon: React.ReactNode;
  category: string;
  products: ("healthcare" | "real-estate" | "assistant")[];
  description: string;
}

const integrations: Integration[] = [
  {
    name: "Salesforce",
    icon: <SiSalesforce className="w-8 h-8 text-[#00A1E0]" />,
    category: "CRM",
    products: ["healthcare", "real-estate", "assistant"],
    description: "Sync patient/client data and manage relationships"
  },
  {
    name: "HubSpot",
    icon: <SiHubspot className="w-8 h-8 text-[#FF7A59]" />,
    category: "CRM",
    products: ["healthcare", "real-estate", "assistant"],
    description: "Marketing automation and lead management"
  },
  {
    name: "Slack",
    icon: <SiSlack className="w-8 h-8 text-[#4A154B]" />,
    category: "Communication",
    products: ["assistant"],
    description: "Deploy assistant directly in team channels"
  },
  {
    name: "Microsoft Teams",
    icon: <FaMicrosoft className="w-8 h-8 text-[#5059C9]" />,
    category: "Communication",
    products: ["assistant"],
    description: "Integrate with your Microsoft 365 workspace"
  },
  {
    name: "Google Workspace",
    icon: <SiGoogle className="w-8 h-8 text-[#4285F4]" />,
    category: "Productivity",
    products: ["healthcare", "real-estate", "assistant"],
    description: "Calendar, Gmail, and Drive integration"
  },
  {
    name: "Zoom",
    icon: <SiZoom className="w-8 h-8 text-[#2D8CFF]" />,
    category: "Communication",
    products: ["healthcare", "real-estate"],
    description: "Virtual consultations and property tours"
  },
  {
    name: "Zapier",
    icon: <SiZapier className="w-8 h-8 text-[#FF4A00]" />,
    category: "Automation",
    products: ["healthcare", "real-estate", "assistant"],
    description: "Connect to 5,000+ apps automatically"
  },
  {
    name: "Twilio",
    icon: <SiTwilio className="w-8 h-8 text-[#F22F46]" />,
    category: "Communication",
    products: ["healthcare", "real-estate"],
    description: "SMS and WhatsApp messaging"
  },
  {
    name: "Stripe",
    icon: <SiStripe className="w-8 h-8 text-[#635BFF]" />,
    category: "Payments",
    products: ["healthcare", "real-estate"],
    description: "Process payments and manage subscriptions"
  },
  {
    name: "Notion",
    icon: <SiNotion className="w-8 h-8 text-gray-900" />,
    category: "Knowledge Base",
    products: ["assistant"],
    description: "Connect your company wiki and docs"
  },
  {
    name: "Airtable",
    icon: <SiAirtable className="w-8 h-8 text-[#18BFFF]" />,
    category: "Database",
    products: ["real-estate", "assistant"],
    description: "Sync property listings and databases"
  },
  {
    name: "Dropbox",
    icon: <SiDropbox className="w-8 h-8 text-[#0061FF]" />,
    category: "Storage",
    products: ["healthcare", "assistant"],
    description: "Access files and documents"
  },
  {
    name: "Asana",
    icon: <SiAsana className="w-8 h-8 text-[#F06A6A]" />,
    category: "Project Management",
    products: ["assistant"],
    description: "Track tasks and project progress"
  },
  {
    name: "Jira",
    icon: <SiJira className="w-8 h-8 text-[#0052CC]" />,
    category: "Project Management",
    products: ["assistant"],
    description: "Access tickets and development workflows"
  },
  {
    name: "Intercom",
    icon: <SiIntercom className="w-8 h-8 text-[#1F8DED]" />,
    category: "Support",
    products: ["healthcare", "real-estate"],
    description: "Customer messaging and support"
  },
  {
    name: "Zendesk",
    icon: <SiZendesk className="w-8 h-8 text-[#03363D]" />,
    category: "Support",
    products: ["healthcare", "real-estate", "assistant"],
    description: "Help desk and ticket management"
  },
  {
    name: "Mailchimp",
    icon: <SiMailchimp className="w-8 h-8 text-[#FFE01B]" />,
    category: "Marketing",
    products: ["healthcare", "real-estate"],
    description: "Email marketing campaigns"
  },
  {
    name: "Calendly",
    icon: <SiCalendly className="w-8 h-8 text-[#006BFF]" />,
    category: "Scheduling",
    products: ["healthcare", "real-estate"],
    description: "Appointment and tour scheduling"
  }
];

const industryIntegrations = {
  healthcare: [
    { name: "Dentrix", category: "Practice Management" },
    { name: "Eaglesoft", category: "Practice Management" },
    { name: "Open Dental", category: "Practice Management" },
    { name: "Curve Dental", category: "Practice Management" },
    { name: "Denticon", category: "Practice Management" },
    { name: "Epic", category: "EHR" },
    { name: "Cerner", category: "EHR" },
    { name: "athenahealth", category: "EHR" }
  ],
  realEstate: [
    { name: "MLS Systems", category: "Listings" },
    { name: "Zillow", category: "Listings" },
    { name: "Realtor.com", category: "Listings" },
    { name: "Chime", category: "CRM" },
    { name: "Follow Up Boss", category: "CRM" },
    { name: "BoomTown", category: "CRM" },
    { name: "kvCORE", category: "Platform" },
    { name: "Propertybase", category: "Platform" }
  ],
  assistant: [
    { name: "Workday", category: "HR" },
    { name: "SAP", category: "ERP" },
    { name: "Oracle", category: "ERP" },
    { name: "NetSuite", category: "ERP" },
    { name: "BambooHR", category: "HR" },
    { name: "Gusto", category: "HR" },
    { name: "Confluence", category: "Wiki" },
    { name: "SharePoint", category: "Docs" }
  ]
};

function IntegrationCard({ integration }: { integration: Integration }) {
  return (
    <div 
      className="bg-white rounded-xl p-6 border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all duration-300 group"
      data-testid={`integration-card-${integration.name.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="p-3 bg-gray-50 rounded-xl group-hover:bg-gray-100 transition-colors">
          {integration.icon}
        </div>
        <div className="flex gap-1">
          {integration.products.includes("healthcare") && (
            <div className="w-6 h-6 rounded-full bg-emerald-50 flex items-center justify-center" title="Healthcare">
              <Stethoscope className="w-3 h-3 text-emerald-600" />
            </div>
          )}
          {integration.products.includes("real-estate") && (
            <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center" title="Real Estate">
              <Home className="w-3 h-3 text-blue-600" />
            </div>
          )}
          {integration.products.includes("assistant") && (
            <div className="w-6 h-6 rounded-full bg-purple-50 flex items-center justify-center" title="Internal Assistant">
              <Building2 className="w-3 h-3 text-purple-600" />
            </div>
          )}
        </div>
      </div>
      <h3 className="font-semibold text-gray-900 mb-1">{integration.name}</h3>
      <p className="text-sm text-gray-500 mb-3">{integration.description}</p>
      <span className="text-xs font-medium text-gray-400 uppercase tracking-wide">{integration.category}</span>
    </div>
  );
}

function IndustrySpecificSection({ title, items, color }: { 
  title: string; 
  items: { name: string; category: string }[];
  color: "emerald" | "blue" | "purple";
}) {
  const colorClasses = {
    emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
    blue: "bg-blue-50 text-blue-700 border-blue-100",
    purple: "bg-purple-50 text-purple-700 border-purple-100"
  };

  return (
    <div className="bg-white rounded-2xl p-8 border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">{title}</h3>
      <div className="flex flex-wrap gap-3">
        {items.map((item, index) => (
          <div 
            key={index}
            className={`px-4 py-2 rounded-full text-sm font-medium border ${colorClasses[color]}`}
          >
            {item.name}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Integrations() {
  const [activeTab, setActiveTab] = useState<TabType>("all");

  useEffect(() => {
    document.title = "Integrations | Connect Your Favorite Tools";
  }, []);

  const filteredIntegrations = activeTab === "all" 
    ? integrations 
    : integrations.filter(i => i.products.includes(activeTab as "healthcare" | "real-estate" | "assistant"));

  const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: "all", label: "All Integrations", icon: <Link2 className="w-4 h-4" /> },
    { id: "healthcare", label: "Healthcare", icon: <Stethoscope className="w-4 h-4" /> },
    { id: "real-estate", label: "Real Estate", icon: <Home className="w-4 h-4" /> },
    { id: "assistant", label: "Internal Assistant", icon: <Building2 className="w-4 h-4" /> }
  ];

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#f5f5f5] relative">
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(0,0,0,0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0,0,0,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}
      />
      <div className="relative z-10">
        <Navbar />

        {/* Hero Section */}
        <section className="pt-32 pb-16 lg:pt-40 lg:pb-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-gray-200 mb-8">
              <Zap className="w-4 h-4 text-amber-500" />
              <span className="text-sm font-medium text-gray-600">Seamless Connections</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-gray-900 tracking-tight leading-tight mb-6">
              Integrate with the tools{" "}
              <span className="relative inline-block">
                <span className="relative z-10">you already use</span>
                <svg 
                  className="absolute -bottom-2 left-0 w-full h-4 z-0" 
                  viewBox="0 0 200 12" 
                  preserveAspectRatio="none"
                >
                  <path 
                    d="M2 8 Q 50 2, 100 7 T 198 8" 
                    stroke="#fbbf24" 
                    strokeWidth="6" 
                    strokeLinecap="round"
                    fill="none"
                    opacity="0.7"
                  />
                </svg>
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed mb-8">
              Connect your existing software stack in minutes. Our AI works with your CRM, practice management, HR systems, and more.
            </p>

            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-500" />
                <span>No-code setup</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-500" />
                <span>Enterprise-grade security</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-green-500" />
                <span>Real-time sync</span>
              </div>
            </div>
          </div>
        </section>

        {/* Tabs Section */}
        <section className="pb-8">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap justify-center gap-2 bg-white p-2 rounded-2xl border border-gray-200 inline-flex mx-auto">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all ${
                    activeTab === tab.id 
                      ? "bg-gray-900 text-white" 
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                  data-testid={`tab-${tab.id}`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Integrations Grid */}
        <section className="py-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredIntegrations.map((integration, index) => (
                <IntegrationCard key={index} integration={integration} />
              ))}
            </div>

            {/* Count indicator */}
            <div className="text-center mt-8">
              <p className="text-sm text-gray-500">
                Showing {filteredIntegrations.length} of {integrations.length} integrations
              </p>
            </div>
          </div>
        </section>

        {/* Industry-Specific Integrations */}
        <section className="py-16 lg:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-4">
                Industry-Specific{" "}
                <span className="relative inline-block">
                  <span className="relative z-10">Integrations</span>
                  <svg 
                    className="absolute -bottom-1 left-0 w-full h-3 z-0" 
                    viewBox="0 0 200 12" 
                    preserveAspectRatio="none"
                  >
                    <path 
                      d="M2 8 Q 50 2, 100 7 T 198 8" 
                      stroke="#fbbf24" 
                      strokeWidth="5" 
                      strokeLinecap="round"
                      fill="none"
                      opacity="0.7"
                    />
                  </svg>
                </span>
              </h2>
              <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                Deep integrations with the specialized software your industry relies on
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <IndustrySpecificSection 
                title="Healthcare & Dental" 
                items={industryIntegrations.healthcare}
                color="emerald"
              />
              <IndustrySpecificSection 
                title="Real Estate" 
                items={industryIntegrations.realEstate}
                color="blue"
              />
              <IndustrySpecificSection 
                title="Enterprise Systems" 
                items={industryIntegrations.assistant}
                color="purple"
              />
            </div>
          </div>
        </section>

        {/* Storyboard Section - Integration Flow */}
        <section className="py-16 lg:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-4">
                How it all connects
              </h2>
              <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                See how our AI unifies your entire tech stack into one intelligent experience
              </p>
            </div>

            {/* Storyboard Flow */}
            <div className="relative">
              {/* Connection Lines - Desktop */}
              <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-gray-200 via-amber-300 to-gray-200 -translate-y-1/2" />
              
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 relative">
                {/* Step 1: Your Data Sources */}
                <div className="bg-gray-50 rounded-2xl p-6 text-center relative z-10">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto mb-4 shadow-sm border border-gray-100">
                    <span className="text-lg font-semibold text-gray-900">1</span>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Your Data</h3>
                  <p className="text-sm text-gray-500">CRMs, ERPs, HR systems, docs</p>
                  <div className="flex justify-center gap-2 mt-4">
                    <SiSalesforce className="w-5 h-5 text-gray-400" />
                    <SiGoogle className="w-5 h-5 text-gray-400" />
                    <SiSlack className="w-5 h-5 text-gray-400" />
                  </div>
                </div>

                {/* Step 2: Secure Connection */}
                <div className="bg-gray-50 rounded-2xl p-6 text-center relative z-10">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto mb-4 shadow-sm border border-gray-100">
                    <span className="text-lg font-semibold text-gray-900">2</span>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Secure Sync</h3>
                  <p className="text-sm text-gray-500">Encrypted, compliant data transfer</p>
                  <div className="flex justify-center mt-4">
                    <div className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                      SOC 2 Compliant
                    </div>
                  </div>
                </div>

                {/* Step 3: AI Processing */}
                <div className="bg-amber-50 rounded-2xl p-6 text-center relative z-10 border-2 border-amber-200">
                  <div className="w-12 h-12 bg-amber-400 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-sm">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">AI Processing</h3>
                  <p className="text-sm text-gray-500">Understands context & relationships</p>
                  <div className="flex justify-center mt-4">
                    <div className="px-3 py-1 bg-amber-100 text-amber-700 text-xs font-medium rounded-full">
                      Real-time Analysis
                    </div>
                  </div>
                </div>

                {/* Step 4: Unified Response */}
                <div className="bg-gray-50 rounded-2xl p-6 text-center relative z-10">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto mb-4 shadow-sm border border-gray-100">
                    <span className="text-lg font-semibold text-gray-900">4</span>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Smart Response</h3>
                  <p className="text-sm text-gray-500">Accurate, contextual answers</p>
                  <div className="flex justify-center mt-4">
                    <div className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                      &lt; 2s Response
                    </div>
                  </div>
                </div>

                {/* Step 5: Your Team */}
                <div className="bg-gray-50 rounded-2xl p-6 text-center relative z-10">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto mb-4 shadow-sm border border-gray-100">
                    <span className="text-lg font-semibold text-gray-900">5</span>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Your Team</h3>
                  <p className="text-sm text-gray-500">Access via Slack, Teams, or web</p>
                  <div className="flex justify-center gap-2 mt-4">
                    <SiSlack className="w-5 h-5 text-gray-400" />
                    <FaMicrosoft className="w-5 h-5 text-gray-400" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 lg:py-28 bg-gray-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-6">
              Don't see your integration?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10">
              We're constantly adding new integrations. Let us know what you need and we'll make it happen.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <ConsultationModal>
                <Button 
                  size="lg"
                  className="bg-gray-900 text-white hover:bg-gray-800 font-semibold px-8 py-6 text-lg rounded-xl"
                  data-testid="button-request-integration"
                >
                  Request an Integration
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </ConsultationModal>
              <Link href="/">
                <Button 
                  variant="outline"
                  size="lg"
                  className="border-gray-300 text-gray-700 font-semibold px-8 py-6 text-lg rounded-xl hover:bg-white hover:text-gray-700"
                  data-testid="button-explore-products"
                >
                  Explore Products
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <FooterGeneral 
          onScrollToIntegrations={() => {}}
          onScrollToPricing={() => {}}
          onScrollToDemo={() => {}}
          onScrollToTestimonials={() => {}}
          onScrollToFAQ={() => {}}
        />
      </div>
    </div>
  );
}
