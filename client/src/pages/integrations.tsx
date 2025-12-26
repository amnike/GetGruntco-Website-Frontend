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
  Link2,
  ChevronLeft,
  ChevronRight,
  Search,
  Calendar,
  CreditCard,
  FileText,
  MessageSquare,
  Database,
  Users,
  Mail,
  Phone,
  Activity,
  Clipboard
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
  SiCalendly,
  SiQuickbooks
} from "react-icons/si";
import { FaMicrosoft, FaTooth, FaHospital, FaNotesMedical, FaUserMd, FaFileMedical, FaHeartbeat, FaXRay, FaPrescriptionBottle } from "react-icons/fa";
import { ConsultationModal } from "@/components/consultation-modal";

type TabType = "all" | "healthcare" | "real-estate" | "assistant";

interface Integration {
  name: string;
  icon: React.ReactNode;
  category: string;
  products: ("healthcare" | "real-estate" | "assistant")[];
  bgColor: string;
}

const integrations: Integration[] = [
  // Healthcare & Dental Practice Management
  {
    name: "Dentrix",
    icon: <FaTooth className="w-6 h-6 text-white" />,
    category: "Dental Practice Management",
    products: ["healthcare"],
    bgColor: "bg-teal-500"
  },
  {
    name: "Eaglesoft",
    icon: <FaTooth className="w-6 h-6 text-white" />,
    category: "Dental Practice Management",
    products: ["healthcare"],
    bgColor: "bg-blue-500"
  },
  {
    name: "Open Dental",
    icon: <FaTooth className="w-6 h-6 text-white" />,
    category: "Dental Practice Management",
    products: ["healthcare"],
    bgColor: "bg-green-500"
  },
  {
    name: "Curve Dental",
    icon: <FaTooth className="w-6 h-6 text-white" />,
    category: "Dental Practice Management",
    products: ["healthcare"],
    bgColor: "bg-purple-500"
  },
  {
    name: "Denticon",
    icon: <FaTooth className="w-6 h-6 text-white" />,
    category: "Dental Practice Management",
    products: ["healthcare"],
    bgColor: "bg-indigo-500"
  },
  {
    name: "Carestream",
    icon: <FaXRay className="w-6 h-6 text-white" />,
    category: "Dental Imaging",
    products: ["healthcare"],
    bgColor: "bg-cyan-500"
  },
  {
    name: "Dexis",
    icon: <FaXRay className="w-6 h-6 text-white" />,
    category: "Dental Imaging",
    products: ["healthcare"],
    bgColor: "bg-sky-500"
  },
  {
    name: "Pearl",
    icon: <Activity className="w-6 h-6 text-white" />,
    category: "Dental AI",
    products: ["healthcare"],
    bgColor: "bg-violet-500"
  },
  // Healthcare EHR/EMR
  {
    name: "Epic",
    icon: <FaHospital className="w-6 h-6 text-white" />,
    category: "EHR/EMR",
    products: ["healthcare"],
    bgColor: "bg-red-500"
  },
  {
    name: "Cerner",
    icon: <FaHospital className="w-6 h-6 text-white" />,
    category: "EHR/EMR",
    products: ["healthcare"],
    bgColor: "bg-orange-500"
  },
  {
    name: "athenahealth",
    icon: <FaNotesMedical className="w-6 h-6 text-white" />,
    category: "EHR/EMR",
    products: ["healthcare"],
    bgColor: "bg-emerald-500"
  },
  {
    name: "Allscripts",
    icon: <FaFileMedical className="w-6 h-6 text-white" />,
    category: "EHR/EMR",
    products: ["healthcare"],
    bgColor: "bg-blue-600"
  },
  {
    name: "NextGen",
    icon: <FaUserMd className="w-6 h-6 text-white" />,
    category: "EHR/EMR",
    products: ["healthcare"],
    bgColor: "bg-teal-600"
  },
  {
    name: "DrChrono",
    icon: <FaHeartbeat className="w-6 h-6 text-white" />,
    category: "EHR/EMR",
    products: ["healthcare"],
    bgColor: "bg-pink-500"
  },
  {
    name: "Practice Fusion",
    icon: <FaNotesMedical className="w-6 h-6 text-white" />,
    category: "EHR/EMR",
    products: ["healthcare"],
    bgColor: "bg-amber-500"
  },
  {
    name: "Kareo",
    icon: <Clipboard className="w-6 h-6 text-white" />,
    category: "Practice Management",
    products: ["healthcare"],
    bgColor: "bg-lime-500"
  },
  // CRM & Sales
  {
    name: "Salesforce",
    icon: <SiSalesforce className="w-6 h-6 text-white" />,
    category: "CRM",
    products: ["healthcare", "real-estate", "assistant"],
    bgColor: "bg-[#00A1E0]"
  },
  {
    name: "HubSpot",
    icon: <SiHubspot className="w-6 h-6 text-white" />,
    category: "CRM",
    products: ["healthcare", "real-estate", "assistant"],
    bgColor: "bg-[#FF7A59]"
  },
  // Communication
  {
    name: "Slack",
    icon: <SiSlack className="w-6 h-6 text-white" />,
    category: "Communication",
    products: ["assistant"],
    bgColor: "bg-[#4A154B]"
  },
  {
    name: "Microsoft Teams",
    icon: <FaMicrosoft className="w-6 h-6 text-white" />,
    category: "Communication",
    products: ["assistant"],
    bgColor: "bg-[#5059C9]"
  },
  {
    name: "Zoom",
    icon: <SiZoom className="w-6 h-6 text-white" />,
    category: "Video Conferencing",
    products: ["healthcare", "real-estate"],
    bgColor: "bg-[#2D8CFF]"
  },
  {
    name: "Twilio",
    icon: <SiTwilio className="w-6 h-6 text-white" />,
    category: "SMS & WhatsApp",
    products: ["healthcare", "real-estate"],
    bgColor: "bg-[#F22F46]"
  },
  // Google & Microsoft
  {
    name: "Google Calendar",
    icon: <Calendar className="w-6 h-6 text-white" />,
    category: "Calendar, Google",
    products: ["healthcare", "real-estate", "assistant"],
    bgColor: "bg-[#4285F4]"
  },
  {
    name: "Gmail",
    icon: <Mail className="w-6 h-6 text-white" />,
    category: "Email, Google",
    products: ["healthcare", "real-estate", "assistant"],
    bgColor: "bg-[#EA4335]"
  },
  {
    name: "Google Sheets",
    icon: <SiGoogle className="w-6 h-6 text-white" />,
    category: "Google, Spreadsheets",
    products: ["healthcare", "real-estate", "assistant"],
    bgColor: "bg-[#0F9D58]"
  },
  // Scheduling
  {
    name: "Calendly",
    icon: <SiCalendly className="w-6 h-6 text-white" />,
    category: "Scheduling",
    products: ["healthcare", "real-estate"],
    bgColor: "bg-[#006BFF]"
  },
  // Payments
  {
    name: "Stripe",
    icon: <SiStripe className="w-6 h-6 text-white" />,
    category: "Payments",
    products: ["healthcare", "real-estate"],
    bgColor: "bg-[#635BFF]"
  },
  {
    name: "QuickBooks",
    icon: <SiQuickbooks className="w-6 h-6 text-white" />,
    category: "Accounting",
    products: ["healthcare", "real-estate", "assistant"],
    bgColor: "bg-[#2CA01C]"
  },
  // Automation
  {
    name: "Zapier",
    icon: <SiZapier className="w-6 h-6 text-white" />,
    category: "Automation",
    products: ["healthcare", "real-estate", "assistant"],
    bgColor: "bg-[#FF4A00]"
  },
  // Real Estate Specific
  {
    name: "MLS Systems",
    icon: <Home className="w-6 h-6 text-white" />,
    category: "Listings",
    products: ["real-estate"],
    bgColor: "bg-green-600"
  },
  {
    name: "Zillow",
    icon: <Home className="w-6 h-6 text-white" />,
    category: "Listings",
    products: ["real-estate"],
    bgColor: "bg-blue-600"
  },
  {
    name: "Follow Up Boss",
    icon: <Users className="w-6 h-6 text-white" />,
    category: "Real Estate CRM",
    products: ["real-estate"],
    bgColor: "bg-indigo-600"
  },
  {
    name: "Chime",
    icon: <MessageSquare className="w-6 h-6 text-white" />,
    category: "Real Estate CRM",
    products: ["real-estate"],
    bgColor: "bg-purple-600"
  },
  {
    name: "kvCORE",
    icon: <Database className="w-6 h-6 text-white" />,
    category: "Real Estate Platform",
    products: ["real-estate"],
    bgColor: "bg-gray-700"
  },
  // Enterprise/Assistant
  {
    name: "Notion",
    icon: <SiNotion className="w-6 h-6 text-white" />,
    category: "Knowledge Base",
    products: ["assistant"],
    bgColor: "bg-gray-900"
  },
  {
    name: "Confluence",
    icon: <FileText className="w-6 h-6 text-white" />,
    category: "Wiki",
    products: ["assistant"],
    bgColor: "bg-blue-700"
  },
  {
    name: "Airtable",
    icon: <SiAirtable className="w-6 h-6 text-white" />,
    category: "Database",
    products: ["real-estate", "assistant"],
    bgColor: "bg-[#18BFFF]"
  },
  {
    name: "Dropbox",
    icon: <SiDropbox className="w-6 h-6 text-white" />,
    category: "Storage",
    products: ["healthcare", "assistant"],
    bgColor: "bg-[#0061FF]"
  },
  {
    name: "Asana",
    icon: <SiAsana className="w-6 h-6 text-white" />,
    category: "Project Management",
    products: ["assistant"],
    bgColor: "bg-[#F06A6A]"
  },
  {
    name: "Jira",
    icon: <SiJira className="w-6 h-6 text-white" />,
    category: "Project Management",
    products: ["assistant"],
    bgColor: "bg-[#0052CC]"
  },
  // Support
  {
    name: "Intercom",
    icon: <SiIntercom className="w-6 h-6 text-white" />,
    category: "Support",
    products: ["healthcare", "real-estate"],
    bgColor: "bg-[#1F8DED]"
  },
  {
    name: "Zendesk",
    icon: <SiZendesk className="w-6 h-6 text-white" />,
    category: "Support",
    products: ["healthcare", "real-estate", "assistant"],
    bgColor: "bg-[#03363D]"
  },
  // Marketing
  {
    name: "Mailchimp",
    icon: <SiMailchimp className="w-6 h-6 text-white" />,
    category: "Email Marketing",
    products: ["healthcare", "real-estate"],
    bgColor: "bg-[#FFE01B]"
  },
  // HR/Enterprise
  {
    name: "Workday",
    icon: <Users className="w-6 h-6 text-white" />,
    category: "HR",
    products: ["assistant"],
    bgColor: "bg-orange-600"
  },
  {
    name: "BambooHR",
    icon: <Users className="w-6 h-6 text-white" />,
    category: "HR",
    products: ["assistant"],
    bgColor: "bg-green-700"
  },
  {
    name: "SAP",
    icon: <Database className="w-6 h-6 text-white" />,
    category: "ERP",
    products: ["assistant"],
    bgColor: "bg-blue-800"
  },
  {
    name: "Oracle",
    icon: <Database className="w-6 h-6 text-white" />,
    category: "ERP",
    products: ["assistant"],
    bgColor: "bg-red-700"
  }
];

const ITEMS_PER_PAGE = 9;

function IntegrationCard({ integration }: { integration: Integration }) {
  return (
    <div 
      className="bg-white rounded-xl p-4 border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-200 flex items-center gap-4"
      data-testid={`integration-card-${integration.name.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className={`w-12 h-12 ${integration.bgColor} rounded-xl flex items-center justify-center flex-shrink-0`}>
        {integration.icon}
      </div>
      <div className="min-w-0">
        <h3 className="font-semibold text-gray-900 text-sm">{integration.name}</h3>
        <p className="text-xs text-gray-500 truncate">{integration.category}</p>
      </div>
    </div>
  );
}

export default function Integrations() {
  const [activeTab, setActiveTab] = useState<TabType>("all");
  const [currentPage, setCurrentPage] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    document.title = "Grunt AI - Integrations | Connect Your Favorite Tools";
  }, []);

  useEffect(() => {
    setCurrentPage(0);
  }, [activeTab, searchQuery]);

  const filteredIntegrations = integrations.filter(i => {
    const matchesTab = activeTab === "all" || i.products.includes(activeTab as "healthcare" | "real-estate" | "assistant");
    const matchesSearch = searchQuery === "" || 
      i.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      i.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const totalPages = Math.ceil(filteredIntegrations.length / ITEMS_PER_PAGE);
  const paginatedIntegrations = filteredIntegrations.slice(
    currentPage * ITEMS_PER_PAGE,
    (currentPage + 1) * ITEMS_PER_PAGE
  );

  const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: "all", label: "All Integrations", icon: <Link2 className="w-4 h-4" /> },
    { id: "healthcare", label: "Healthcare & Dental", icon: <Stethoscope className="w-4 h-4" /> },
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
        <section className="pt-32 pb-12 lg:pt-40 lg:pb-16">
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
            <div className="flex justify-center">
              <div className="flex flex-wrap justify-center gap-2 bg-white p-2 rounded-2xl border border-gray-200">
                {tabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      activeTab === tab.id 
                        ? "bg-gray-900 text-white" 
                        : "text-gray-600 hover:bg-gray-100"
                    }`}
                    data-testid={`tab-${tab.id}`}
                  >
                    {tab.icon}
                    <span className="hidden sm:inline">{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Integrations Grid */}
        <section className="py-8">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Search Bar */}
            <div className="flex justify-center mb-8">
              <div className="relative w-full max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search for pairing apps"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gray-200 focus:border-gray-300"
                  data-testid="input-search-integrations"
                />
              </div>
            </div>

            {/* Pick an app text */}
            <p className="text-center text-gray-500 text-sm mb-6">
              Or pick an app to pair with
            </p>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {paginatedIntegrations.map((integration, index) => (
                <IntegrationCard key={index} integration={integration} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-8">
                <button
                  onClick={() => setCurrentPage(p => Math.max(0, p - 1))}
                  disabled={currentPage === 0}
                  className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  data-testid="button-prev-page"
                >
                  <ChevronLeft className="w-5 h-5 text-gray-600" />
                </button>
                <span className="text-sm text-gray-500 mx-2">
                  {currentPage + 1} / {totalPages}
                </span>
                <button
                  onClick={() => setCurrentPage(p => Math.min(totalPages - 1, p + 1))}
                  disabled={currentPage === totalPages - 1}
                  className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  data-testid="button-next-page"
                >
                  <ChevronRight className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            )}

            {/* Count indicator */}
            <div className="text-center mt-6">
              <p className="text-sm text-gray-400">
                {filteredIntegrations.length} integrations available
              </p>
            </div>
          </div>
        </section>

        {/* Storyboard Section - Integration Flow */}
        <section className="py-16 lg:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-4">
                How it all{" "}
                <span className="relative inline-block">
                  <span className="relative z-10">connects</span>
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
                See how our AI unifies your entire tech stack into one intelligent experience
              </p>
            </div>

            {/* Storyboard Flow */}
            <div className="relative">
              {/* Connection Lines - Desktop */}
              <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-gray-200 via-amber-300 to-gray-200 -translate-y-1/2" />
              
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 relative">
                {/* Step 1: Your Data Sources */}
                <div className="bg-gray-50 rounded-2xl p-6 text-center relative z-10">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto mb-4 shadow-sm border border-gray-100">
                    <span className="text-lg font-semibold text-gray-900">1</span>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2 text-sm">Your Data</h3>
                  <p className="text-xs text-gray-500">CRMs, EHRs, practice systems</p>
                  <div className="flex justify-center gap-2 mt-4">
                    <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center">
                      <FaTooth className="w-4 h-4 text-white" />
                    </div>
                    <div className="w-8 h-8 bg-[#00A1E0] rounded-lg flex items-center justify-center">
                      <SiSalesforce className="w-4 h-4 text-white" />
                    </div>
                    <div className="w-8 h-8 bg-[#4A154B] rounded-lg flex items-center justify-center">
                      <SiSlack className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>

                {/* Step 2: Secure Connection */}
                <div className="bg-gray-50 rounded-2xl p-6 text-center relative z-10">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto mb-4 shadow-sm border border-gray-100">
                    <span className="text-lg font-semibold text-gray-900">2</span>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2 text-sm">Secure Sync</h3>
                  <p className="text-xs text-gray-500">HIPAA compliant transfer</p>
                  <div className="flex justify-center mt-4">
                    <div className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                      SOC 2 + HIPAA
                    </div>
                  </div>
                </div>

                {/* Step 3: AI Processing */}
                <div className="bg-amber-50 rounded-2xl p-6 text-center relative z-10 border-2 border-amber-200">
                  <div className="w-12 h-12 bg-amber-400 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-sm">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2 text-sm">AI Processing</h3>
                  <p className="text-xs text-gray-500">Understands context</p>
                  <div className="flex justify-center mt-4">
                    <div className="px-3 py-1 bg-amber-100 text-amber-700 text-xs font-medium rounded-full">
                      Real-time
                    </div>
                  </div>
                </div>

                {/* Step 4: Unified Response */}
                <div className="bg-gray-50 rounded-2xl p-6 text-center relative z-10">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto mb-4 shadow-sm border border-gray-100">
                    <span className="text-lg font-semibold text-gray-900">4</span>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2 text-sm">Smart Response</h3>
                  <p className="text-xs text-gray-500">Accurate answers</p>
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
                  <h3 className="font-semibold text-gray-900 mb-2 text-sm">Your Team</h3>
                  <p className="text-xs text-gray-500">Slack, Teams, or web</p>
                  <div className="flex justify-center gap-2 mt-4">
                    <div className="w-8 h-8 bg-[#4A154B] rounded-lg flex items-center justify-center">
                      <SiSlack className="w-4 h-4 text-white" />
                    </div>
                    <div className="w-8 h-8 bg-[#5059C9] rounded-lg flex items-center justify-center">
                      <FaMicrosoft className="w-4 h-4 text-white" />
                    </div>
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
