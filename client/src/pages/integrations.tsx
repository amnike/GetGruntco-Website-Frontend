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
  Clipboard,
  Shield,
  Briefcase,
  BarChart,
  Settings,
  Globe,
  Smartphone,
  Clock,
  DollarSign,
  UserCheck,
  Headphones,
  BookOpen,
  FolderOpen,
  Video,
  PenTool,
  Bot,
  Layers,
  Box,
  FileCheck,
  Target,
  TrendingUp,
  Award,
  Heart,
  Smile,
  Truck,
  ShoppingCart,
  Key,
  Cloud,
  Cpu,
  MonitorSmartphone,
  Megaphone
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
  SiQuickbooks,
  SiLinkedin,
  SiFacebook,
  SiInstagram,
  SiDiscord,
  SiTrello,
  SiConfluence,
  SiLoom
} from "react-icons/si";
import { FaMicrosoft, FaTooth, FaHospital, FaNotesMedical, FaUserMd, FaFileMedical, FaHeartbeat, FaXRay, FaPaypal, FaWhatsapp, FaBrain } from "react-icons/fa";

interface Integration {
  name: string;
  icon: React.ReactNode;
  category: string;
  bgColor: string;
  domain?: string;
}

const domainMap: Record<string, string> = {
  "Dentrix": "dentrix.com",
  "Eaglesoft": "pattersondental.com", 
  "Open Dental": "opendental.com",
  "Curve Dental": "curvedental.com",
  "Denticon": "planetdds.com",
  "tab32": "tab32.com",
  "Dentally": "dentally.co",
  "Epic": "epic.com",
  "Cerner": "cerner.com",
  "athenahealth": "athenahealth.com",
  "Allscripts": "allscripts.com",
  "NextGen": "nextgen.com",
  "DrChrono": "drchrono.com",
  "Kareo": "kareo.com",
  "eClinicalWorks": "eclinicalworks.com",
  "Greenway Health": "greenwayhealth.com",
  "Meditech": "meditech.com",
  "ModMed": "modmed.com",
  "AdvancedMD": "advancedmd.com",
  "Carestream": "carestream.com",
  "Dexis": "dexis.com",
  "Pearl": "hellopearl.com",
  "Planmeca": "planmeca.com",
  "Weave": "getweave.com",
  "Podium": "podium.com",
  "Solutionreach": "solutionreach.com",
  "Luma Health": "lumahealth.io",
  "Phreesia": "phreesia.com",
  "Klara": "klara.com",
  "Follow Up Boss": "followupboss.com",
  "Chime": "chime.me",
  "kvCORE": "kvcore.com",
  "CINC": "cincpro.com",
  "Real Geeks": "realgeeks.com",
  "LionDesk": "liondesk.com",
  "Top Producer": "topproducer.com",
  "BoomTown": "boomtownroi.com",
  "Propertybase": "propertybase.com",
  "Wise Agent": "wiseagent.com",
  "Zillow": "zillow.com",
  "Redfin": "redfin.com",
  "Realtor.com": "realtor.com",
  "Trulia": "trulia.com",
  "LoopNet": "loopnet.com",
  "CoStar": "costar.com",
  "Apartments.com": "apartments.com",
  "DocuSign": "docusign.com",
  "DotLoop": "dotloop.com",
  "SkySlope": "skyslope.com",
  "HelloSign": "hellosign.com",
  "Qualia": "qualia.com",
  "Notarize": "notarize.com",
  "Notion": "notion.so",
  "Confluence": "atlassian.com",
  "GitBook": "gitbook.com",
  "Guru": "getguru.com",
  "Coda": "coda.io",
  "Slab": "slab.com",
  "Workday": "workday.com",
  "BambooHR": "bamboohr.com",
  "Gusto": "gusto.com",
  "ADP": "adp.com",
  "Paylocity": "paylocity.com",
  "Rippling": "rippling.com",
  "Personio": "personio.com",
  "Justworks": "justworks.com",
  "Lever": "lever.co",
  "Greenhouse": "greenhouse.io",
  "SAP": "sap.com",
  "Oracle": "oracle.com",
  "NetSuite": "netsuite.com",
  "Sage": "sage.com",
  "Odoo": "odoo.com",
  "Salesforce": "salesforce.com",
  "HubSpot": "hubspot.com",
  "Pipedrive": "pipedrive.com",
  "Zoho CRM": "zoho.com",
  "Freshsales": "freshworks.com",
  "Copper": "copper.com",
  "Insightly": "insightly.com",
  "Keap": "keap.com",
  "Monday CRM": "monday.com",
  "Close": "close.com",
  "Slack": "slack.com",
  "Microsoft Teams": "microsoft.com",
  "Zoom": "zoom.us",
  "Google Meet": "meet.google.com",
  "Webex": "webex.com",
  "Discord": "discord.com",
  "RingCentral": "ringcentral.com",
  "Vonage": "vonage.com",
  "Dialpad": "dialpad.com",
  "Twilio": "twilio.com",
  "Aircall": "aircall.io",
  "Loom": "loom.com",
  "Gmail": "gmail.com",
  "Outlook": "outlook.com",
  "Mailchimp": "mailchimp.com",
  "SendGrid": "sendgrid.com",
  "Constant Contact": "constantcontact.com",
  "ActiveCampaign": "activecampaign.com",
  "Klaviyo": "klaviyo.com",
  "ConvertKit": "convertkit.com",
  "Brevo": "brevo.com",
  "Calendly": "calendly.com",
  "Acuity": "acuityscheduling.com",
  "Doodle": "doodle.com",
  "Cal.com": "cal.com",
  "HoneyBook": "honeybook.com",
  "Stripe": "stripe.com",
  "Square": "squareup.com",
  "PayPal": "paypal.com",
  "QuickBooks": "quickbooks.intuit.com",
  "Xero": "xero.com",
  "FreshBooks": "freshbooks.com",
  "Expensify": "expensify.com",
  "Brex": "brex.com",
  "Ramp": "ramp.com",
  "Asana": "asana.com",
  "Jira": "jira.atlassian.com",
  "Monday.com": "monday.com",
  "Trello": "trello.com",
  "Linear": "linear.app",
  "ClickUp": "clickup.com",
  "Basecamp": "basecamp.com",
  "Wrike": "wrike.com",
  "Smartsheet": "smartsheet.com",
  "Zapier": "zapier.com",
  "Make": "make.com",
  "n8n": "n8n.io",
  "Workato": "workato.com",
  "IFTTT": "ifttt.com",
  "Zendesk": "zendesk.com",
  "Intercom": "intercom.com",
  "Freshdesk": "freshdesk.com",
  "Help Scout": "helpscout.com",
  "Front": "front.com",
  "Crisp": "crisp.chat",
  "Drift": "drift.com",
  "LiveChat": "livechat.com",
  "Dropbox": "dropbox.com",
  "Google Drive": "drive.google.com",
  "OneDrive": "onedrive.com",
  "Box": "box.com",
  "Airtable": "airtable.com",
  "Google Sheets": "sheets.google.com",
  "LinkedIn": "linkedin.com",
  "Facebook": "facebook.com",
  "Instagram": "instagram.com",
  "Twitter/X": "x.com",
  "WhatsApp": "whatsapp.com",
  "Facebook Messenger": "messenger.com",
  "Hootsuite": "hootsuite.com",
  "Buffer": "buffer.com"
};

const integrations: Integration[] = [
  // Healthcare - Dental Practice Management (15)
  { name: "Dentrix", icon: <FaTooth className="w-5 h-5 text-white" />, category: "Practice management software", bgColor: "bg-teal-500" },
  { name: "Eaglesoft", icon: <FaTooth className="w-5 h-5 text-white" />, category: "Practice management software", bgColor: "bg-blue-500" },
  { name: "Open Dental", icon: <FaTooth className="w-5 h-5 text-white" />, category: "Open-source practice management", bgColor: "bg-green-500" },
  { name: "Curve Dental", icon: <FaTooth className="w-5 h-5 text-white" />, category: "Cloud practice management", bgColor: "bg-purple-500" },
  { name: "Denticon", icon: <FaTooth className="w-5 h-5 text-white" />, category: "Multi-location practice software", bgColor: "bg-indigo-500" },
  { name: "SoftDent", icon: <FaTooth className="w-5 h-5 text-white" />, category: "Practice management software", bgColor: "bg-cyan-500" },
  { name: "ACE Dental", icon: <FaTooth className="w-5 h-5 text-white" />, category: "Practice management software", bgColor: "bg-emerald-500" },
  { name: "tab32", icon: <FaTooth className="w-5 h-5 text-white" />, category: "Cloud practice management", bgColor: "bg-sky-500" },
  { name: "ClearDent", icon: <FaTooth className="w-5 h-5 text-white" />, category: "Practice management software", bgColor: "bg-violet-500" },
  { name: "MaxiDent", icon: <FaTooth className="w-5 h-5 text-white" />, category: "Practice management software", bgColor: "bg-fuchsia-500" },
  { name: "Dentrix Ascend", icon: <FaTooth className="w-5 h-5 text-white" />, category: "Cloud practice management", bgColor: "bg-rose-500" },
  { name: "Jarvis Analytics", icon: <BarChart className="w-5 h-5 text-white" />, category: "Practice analytics platform", bgColor: "bg-amber-500" },
  { name: "DentiMax", icon: <FaTooth className="w-5 h-5 text-white" />, category: "Practice management software", bgColor: "bg-lime-500" },
  { name: "Dovetail", icon: <FaTooth className="w-5 h-5 text-white" />, category: "Practice management software", bgColor: "bg-orange-500" },
  { name: "Dentally", icon: <FaTooth className="w-5 h-5 text-white" />, category: "Cloud practice management", bgColor: "bg-red-400" },

  // Healthcare - EHR/EMR (15)
  { name: "Epic", icon: <FaHospital className="w-5 h-5 text-white" />, category: "Electronic health records", bgColor: "bg-red-500" },
  { name: "Cerner", icon: <FaHospital className="w-5 h-5 text-white" />, category: "Electronic health records", bgColor: "bg-orange-500" },
  { name: "athenahealth", icon: <FaNotesMedical className="w-5 h-5 text-white" />, category: "Cloud-based health records", bgColor: "bg-emerald-500" },
  { name: "Allscripts", icon: <FaFileMedical className="w-5 h-5 text-white" />, category: "Electronic health records", bgColor: "bg-blue-600" },
  { name: "NextGen", icon: <FaUserMd className="w-5 h-5 text-white" />, category: "Healthcare IT solutions", bgColor: "bg-teal-600" },
  { name: "DrChrono", icon: <FaHeartbeat className="w-5 h-5 text-white" />, category: "Medical practice software", bgColor: "bg-pink-500" },
  { name: "Practice Fusion", icon: <FaNotesMedical className="w-5 h-5 text-white" />, category: "Cloud-based health records", bgColor: "bg-amber-500" },
  { name: "Kareo", icon: <Clipboard className="w-5 h-5 text-white" />, category: "Medical billing & scheduling", bgColor: "bg-lime-500" },
  { name: "eClinicalWorks", icon: <FaHospital className="w-5 h-5 text-white" />, category: "Healthcare IT platform", bgColor: "bg-indigo-600" },
  { name: "Greenway Health", icon: <FaHeartbeat className="w-5 h-5 text-white" />, category: "Electronic health records", bgColor: "bg-green-600" },
  { name: "Meditech", icon: <FaHospital className="w-5 h-5 text-white" />, category: "Hospital information system", bgColor: "bg-blue-700" },
  { name: "ModMed", icon: <FaUserMd className="w-5 h-5 text-white" />, category: "Specialty medical software", bgColor: "bg-purple-600" },
  { name: "CureMD", icon: <FaNotesMedical className="w-5 h-5 text-white" />, category: "Cloud medical platform", bgColor: "bg-cyan-600" },
  { name: "AdvancedMD", icon: <FaFileMedical className="w-5 h-5 text-white" />, category: "Practice management suite", bgColor: "bg-violet-600" },
  { name: "Veradigm", icon: <FaHospital className="w-5 h-5 text-white" />, category: "Healthcare data network", bgColor: "bg-slate-600" },

  // Healthcare - Imaging (8)
  { name: "Carestream", icon: <FaXRay className="w-5 h-5 text-white" />, category: "Dental imaging systems", bgColor: "bg-cyan-500" },
  { name: "Dexis", icon: <FaXRay className="w-5 h-5 text-white" />, category: "Digital X-ray sensors", bgColor: "bg-sky-500" },
  { name: "Pearl", icon: <Activity className="w-5 h-5 text-white" />, category: "Diagnostic imaging analysis", bgColor: "bg-violet-500" },
  { name: "Apteryx", icon: <FaXRay className="w-5 h-5 text-white" />, category: "Dental imaging software", bgColor: "bg-blue-500" },
  { name: "Schick", icon: <FaXRay className="w-5 h-5 text-white" />, category: "Digital radiography", bgColor: "bg-indigo-500" },
  { name: "Sirona", icon: <FaXRay className="w-5 h-5 text-white" />, category: "Dental imaging equipment", bgColor: "bg-purple-500" },
  { name: "Patterson Imaging", icon: <FaXRay className="w-5 h-5 text-white" />, category: "Imaging solutions", bgColor: "bg-teal-500" },
  { name: "Planmeca", icon: <FaXRay className="w-5 h-5 text-white" />, category: "3D imaging systems", bgColor: "bg-emerald-500" },

  // Healthcare - Patient Communication (10)
  { name: "Lighthouse 360", icon: <MessageSquare className="w-5 h-5 text-white" />, category: "Patient messaging platform", bgColor: "bg-amber-500" },
  { name: "Weave", icon: <Phone className="w-5 h-5 text-white" />, category: "Patient communication system", bgColor: "bg-blue-500" },
  { name: "Podium", icon: <MessageSquare className="w-5 h-5 text-white" />, category: "Customer messaging platform", bgColor: "bg-indigo-500" },
  { name: "Solutionreach", icon: <MessageSquare className="w-5 h-5 text-white" />, category: "Patient engagement software", bgColor: "bg-green-500" },
  { name: "RevenueWell", icon: <DollarSign className="w-5 h-5 text-white" />, category: "Patient marketing platform", bgColor: "bg-emerald-500" },
  { name: "Demandforce", icon: <Megaphone className="w-5 h-5 text-white" />, category: "Automated patient marketing", bgColor: "bg-orange-500" },
  { name: "Relatient", icon: <Users className="w-5 h-5 text-white" />, category: "Patient scheduling system", bgColor: "bg-purple-500" },
  { name: "Luma Health", icon: <Heart className="w-5 h-5 text-white" />, category: "Patient success platform", bgColor: "bg-pink-500" },
  { name: "Phreesia", icon: <Smartphone className="w-5 h-5 text-white" />, category: "Patient intake software", bgColor: "bg-cyan-500" },
  { name: "Klara", icon: <MessageSquare className="w-5 h-5 text-white" />, category: "Patient messaging app", bgColor: "bg-teal-500" },

  // Real Estate - CRM (15)
  { name: "Follow Up Boss", icon: <Users className="w-5 h-5 text-white" />, category: "Lead management for agents", bgColor: "bg-indigo-600" },
  { name: "Chime", icon: <MessageSquare className="w-5 h-5 text-white" />, category: "Agent CRM & marketing", bgColor: "bg-purple-600" },
  { name: "kvCORE", icon: <Database className="w-5 h-5 text-white" />, category: "Real estate business platform", bgColor: "bg-gray-700" },
  { name: "CINC", icon: <Target className="w-5 h-5 text-white" />, category: "Lead generation & CRM", bgColor: "bg-blue-600" },
  { name: "Real Geeks", icon: <Home className="w-5 h-5 text-white" />, category: "Websites & lead generation", bgColor: "bg-green-600" },
  { name: "LionDesk", icon: <Briefcase className="w-5 h-5 text-white" />, category: "Agent CRM & texting", bgColor: "bg-amber-600" },
  { name: "Top Producer", icon: <Award className="w-5 h-5 text-white" />, category: "Agent CRM & farming tools", bgColor: "bg-red-600" },
  { name: "BoomTown", icon: <TrendingUp className="w-5 h-5 text-white" />, category: "Lead generation platform", bgColor: "bg-orange-600" },
  { name: "Propertybase", icon: <Building2 className="w-5 h-5 text-white" />, category: "Salesforce-built CRM", bgColor: "bg-slate-600" },
  { name: "Wise Agent", icon: <UserCheck className="w-5 h-5 text-white" />, category: "Contact management CRM", bgColor: "bg-teal-600" },
  { name: "Contactually", icon: <Users className="w-5 h-5 text-white" />, category: "Relationship management", bgColor: "bg-cyan-600" },
  { name: "Zurple", icon: <Bot className="w-5 h-5 text-white" />, category: "Lead nurturing automation", bgColor: "bg-violet-600" },
  { name: "RealtyJuggler", icon: <Layers className="w-5 h-5 text-white" />, category: "Simple agent CRM", bgColor: "bg-pink-600" },
  { name: "Realvolve", icon: <Settings className="w-5 h-5 text-white" />, category: "Workflow automation CRM", bgColor: "bg-emerald-600" },
  { name: "Firepoint", icon: <Zap className="w-5 h-5 text-white" />, category: "Lead routing platform", bgColor: "bg-rose-600" },

  // Real Estate - Listings (10)
  { name: "MLS Systems", icon: <Home className="w-5 h-5 text-white" />, category: "Property listing database", bgColor: "bg-green-600" },
  { name: "Zillow", icon: <Home className="w-5 h-5 text-white" />, category: "Property marketplace", bgColor: "bg-blue-600" },
  { name: "Redfin", icon: <Home className="w-5 h-5 text-white" />, category: "Home buying platform", bgColor: "bg-red-600" },
  { name: "Realtor.com", icon: <Home className="w-5 h-5 text-white" />, category: "Home search portal", bgColor: "bg-orange-600" },
  { name: "Trulia", icon: <Home className="w-5 h-5 text-white" />, category: "Home & neighborhood info", bgColor: "bg-teal-600" },
  { name: "Homes.com", icon: <Home className="w-5 h-5 text-white" />, category: "Property search platform", bgColor: "bg-purple-600" },
  { name: "LoopNet", icon: <Building2 className="w-5 h-5 text-white" />, category: "Commercial property listings", bgColor: "bg-slate-700" },
  { name: "CoStar", icon: <Building2 className="w-5 h-5 text-white" />, category: "Commercial real estate data", bgColor: "bg-indigo-700" },
  { name: "Apartments.com", icon: <Building2 className="w-5 h-5 text-white" />, category: "Rental listing marketplace", bgColor: "bg-cyan-700" },
  { name: "Rent.com", icon: <Key className="w-5 h-5 text-white" />, category: "Apartment finder service", bgColor: "bg-amber-700" },

  // Real Estate - Transaction (10)
  { name: "DocuSign", icon: <FileCheck className="w-5 h-5 text-white" />, category: "Electronic signature platform", bgColor: "bg-blue-700" },
  { name: "DotLoop", icon: <FileText className="w-5 h-5 text-white" />, category: "Transaction management", bgColor: "bg-green-700" },
  { name: "SkySlope", icon: <Cloud className="w-5 h-5 text-white" />, category: "Transaction & compliance", bgColor: "bg-sky-700" },
  { name: "zipLogix", icon: <FileText className="w-5 h-5 text-white" />, category: "Real estate forms software", bgColor: "bg-purple-700" },
  { name: "Form Simplicity", icon: <FileText className="w-5 h-5 text-white" />, category: "Digital forms & signatures", bgColor: "bg-orange-700" },
  { name: "Paperless Pipeline", icon: <FolderOpen className="w-5 h-5 text-white" />, category: "Brokerage management", bgColor: "bg-teal-700" },
  { name: "RealScout", icon: <Search className="w-5 h-5 text-white" />, category: "Home search collaboration", bgColor: "bg-indigo-700" },
  { name: "HelloSign", icon: <PenTool className="w-5 h-5 text-white" />, category: "Electronic signature service", bgColor: "bg-rose-700" },
  { name: "Qualia", icon: <Shield className="w-5 h-5 text-white" />, category: "Title & closing platform", bgColor: "bg-slate-700" },
  { name: "Notarize", icon: <FileCheck className="w-5 h-5 text-white" />, category: "Online notarization service", bgColor: "bg-violet-700" },

  // Real Estate - Lead Gen (8)
  { name: "Zillow Premier Agent", icon: <Award className="w-5 h-5 text-white" />, category: "Buyer lead generation", bgColor: "bg-blue-600" },
  { name: "Opcity", icon: <Target className="w-5 h-5 text-white" />, category: "Referral lead network", bgColor: "bg-green-600" },
  { name: "REDX", icon: <Phone className="w-5 h-5 text-white" />, category: "Expired & FSBO leads", bgColor: "bg-red-600" },
  { name: "Vulcan7", icon: <Database className="w-5 h-5 text-white" />, category: "Prospecting data platform", bgColor: "bg-orange-600" },
  { name: "Cole Realty", icon: <Users className="w-5 h-5 text-white" />, category: "Homeowner data provider", bgColor: "bg-amber-600" },
  { name: "BoldLeads", icon: <Megaphone className="w-5 h-5 text-white" />, category: "Seller lead generation", bgColor: "bg-purple-600" },
  { name: "Ylopo", icon: <Bot className="w-5 h-5 text-white" />, category: "Digital marketing platform", bgColor: "bg-cyan-600" },
  { name: "Curaytor", icon: <TrendingUp className="w-5 h-5 text-white" />, category: "Marketing & websites", bgColor: "bg-pink-600" },

  // Internal Assistant - Knowledge Base (10)
  { name: "Notion", icon: <SiNotion className="w-5 h-5 text-white" />, category: "Docs & wikis for teams", bgColor: "bg-gray-900" },
  { name: "Confluence", icon: <SiConfluence className="w-5 h-5 text-white" />, category: "Team wiki by Atlassian", bgColor: "bg-blue-700" },
  { name: "GitBook", icon: <BookOpen className="w-5 h-5 text-white" />, category: "Technical documentation", bgColor: "bg-blue-600" },
  { name: "Guru", icon: <FaBrain className="w-5 h-5 text-white" />, category: "Company knowledge base", bgColor: "bg-green-600" },
  { name: "Tettra", icon: <FileText className="w-5 h-5 text-white" />, category: "Internal wiki for teams", bgColor: "bg-purple-600" },
  { name: "Slite", icon: <FileText className="w-5 h-5 text-white" />, category: "Team knowledge sharing", bgColor: "bg-indigo-600" },
  { name: "Nuclino", icon: <Layers className="w-5 h-5 text-white" />, category: "Collaborative workspace", bgColor: "bg-cyan-600" },
  { name: "Bloomfire", icon: <Zap className="w-5 h-5 text-white" />, category: "Enterprise knowledge sharing", bgColor: "bg-orange-600" },
  { name: "Coda", icon: <FileText className="w-5 h-5 text-white" />, category: "Docs that work like apps", bgColor: "bg-rose-600" },
  { name: "Slab", icon: <BookOpen className="w-5 h-5 text-white" />, category: "Modern team knowledge base", bgColor: "bg-teal-600" },

  // Internal Assistant - HR (12)
  { name: "Workday", icon: <Users className="w-5 h-5 text-white" />, category: "Enterprise HR platform", bgColor: "bg-orange-600" },
  { name: "BambooHR", icon: <Users className="w-5 h-5 text-white" />, category: "HR software for SMBs", bgColor: "bg-green-700" },
  { name: "Gusto", icon: <DollarSign className="w-5 h-5 text-white" />, category: "Payroll & benefits", bgColor: "bg-emerald-600" },
  { name: "ADP", icon: <Users className="w-5 h-5 text-white" />, category: "Payroll & workforce mgmt", bgColor: "bg-red-600" },
  { name: "Paylocity", icon: <DollarSign className="w-5 h-5 text-white" />, category: "Cloud payroll software", bgColor: "bg-blue-600" },
  { name: "Rippling", icon: <Settings className="w-5 h-5 text-white" />, category: "HR, IT & finance platform", bgColor: "bg-purple-600" },
  { name: "Namely", icon: <Users className="w-5 h-5 text-white" />, category: "Mid-size company HR", bgColor: "bg-indigo-600" },
  { name: "Personio", icon: <Users className="w-5 h-5 text-white" />, category: "People operations platform", bgColor: "bg-teal-600" },
  { name: "Justworks", icon: <Shield className="w-5 h-5 text-white" />, category: "Payroll & compliance", bgColor: "bg-cyan-600" },
  { name: "Bob (HiBob)", icon: <Smile className="w-5 h-5 text-white" />, category: "People management platform", bgColor: "bg-pink-600" },
  { name: "Lever", icon: <Users className="w-5 h-5 text-white" />, category: "Talent acquisition software", bgColor: "bg-amber-600" },
  { name: "Greenhouse", icon: <Users className="w-5 h-5 text-white" />, category: "Hiring & recruiting platform", bgColor: "bg-green-600" },

  // Internal Assistant - ERP (6)
  { name: "SAP", icon: <Database className="w-5 h-5 text-white" />, category: "Enterprise resource planning", bgColor: "bg-blue-800" },
  { name: "Oracle", icon: <Database className="w-5 h-5 text-white" />, category: "Enterprise cloud applications", bgColor: "bg-red-700" },
  { name: "NetSuite", icon: <Cloud className="w-5 h-5 text-white" />, category: "Cloud business management", bgColor: "bg-gray-800" },
  { name: "Microsoft Dynamics", icon: <FaMicrosoft className="w-5 h-5 text-white" />, category: "Business applications suite", bgColor: "bg-blue-700" },
  { name: "Sage", icon: <BarChart className="w-5 h-5 text-white" />, category: "Accounting & business mgmt", bgColor: "bg-green-800" },
  { name: "Odoo", icon: <Box className="w-5 h-5 text-white" />, category: "Open-source business apps", bgColor: "bg-purple-800" },

  // Cross-Platform - CRM (10)
  { name: "Salesforce", icon: <SiSalesforce className="w-5 h-5 text-white" />, category: "Customer relationship mgmt", bgColor: "bg-[#00A1E0]" },
  { name: "HubSpot", icon: <SiHubspot className="w-5 h-5 text-white" />, category: "Marketing, sales & service", bgColor: "bg-[#FF7A59]" },
  { name: "Pipedrive", icon: <TrendingUp className="w-5 h-5 text-white" />, category: "Sales pipeline CRM", bgColor: "bg-green-600" },
  { name: "Zoho CRM", icon: <Users className="w-5 h-5 text-white" />, category: "Sales automation platform", bgColor: "bg-red-600" },
  { name: "Freshsales", icon: <Users className="w-5 h-5 text-white" />, category: "Sales CRM by Freshworks", bgColor: "bg-orange-600" },
  { name: "Copper", icon: <SiGoogle className="w-5 h-5 text-white" />, category: "CRM built for Google", bgColor: "bg-amber-600" },
  { name: "Insightly", icon: <Users className="w-5 h-5 text-white" />, category: "CRM & project management", bgColor: "bg-blue-600" },
  { name: "Keap", icon: <Zap className="w-5 h-5 text-white" />, category: "Small business CRM", bgColor: "bg-green-700" },
  { name: "Monday CRM", icon: <BarChart className="w-5 h-5 text-white" />, category: "Sales & CRM platform", bgColor: "bg-rose-600" },
  { name: "Close", icon: <Phone className="w-5 h-5 text-white" />, category: "Sales CRM for startups", bgColor: "bg-indigo-600" },

  // Cross-Platform - Communication (12)
  { name: "Slack", icon: <SiSlack className="w-5 h-5 text-white" />, category: "Team messaging platform", bgColor: "bg-[#4A154B]" },
  { name: "Microsoft Teams", icon: <FaMicrosoft className="w-5 h-5 text-white" />, category: "Collaboration & meetings", bgColor: "bg-[#5059C9]" },
  { name: "Zoom", icon: <SiZoom className="w-5 h-5 text-white" />, category: "Video conferencing", bgColor: "bg-[#2D8CFF]" },
  { name: "Google Meet", icon: <Video className="w-5 h-5 text-white" />, category: "Video meetings by Google", bgColor: "bg-green-600" },
  { name: "Webex", icon: <Video className="w-5 h-5 text-white" />, category: "Enterprise video meetings", bgColor: "bg-blue-700" },
  { name: "Discord", icon: <SiDiscord className="w-5 h-5 text-white" />, category: "Community chat platform", bgColor: "bg-[#5865F2]" },
  { name: "RingCentral", icon: <Phone className="w-5 h-5 text-white" />, category: "Business phone system", bgColor: "bg-orange-600" },
  { name: "Vonage", icon: <Phone className="w-5 h-5 text-white" />, category: "Cloud communications", bgColor: "bg-purple-600" },
  { name: "Dialpad", icon: <Phone className="w-5 h-5 text-white" />, category: "Business communications", bgColor: "bg-indigo-600" },
  { name: "Twilio", icon: <SiTwilio className="w-5 h-5 text-white" />, category: "Communications APIs", bgColor: "bg-[#F22F46]" },
  { name: "Aircall", icon: <Phone className="w-5 h-5 text-white" />, category: "Cloud call center", bgColor: "bg-green-700" },
  { name: "Loom", icon: <SiLoom className="w-5 h-5 text-white" />, category: "Async video messaging", bgColor: "bg-purple-700" },

  // Cross-Platform - Email & Marketing (12)
  { name: "Gmail", icon: <Mail className="w-5 h-5 text-white" />, category: "Email by Google", bgColor: "bg-[#EA4335]" },
  { name: "Outlook", icon: <FaMicrosoft className="w-5 h-5 text-white" />, category: "Email by Microsoft", bgColor: "bg-[#0078D4]" },
  { name: "Mailchimp", icon: <SiMailchimp className="w-5 h-5 text-white" />, category: "Email marketing platform", bgColor: "bg-[#FFE01B]" },
  { name: "SendGrid", icon: <Mail className="w-5 h-5 text-white" />, category: "Transactional email API", bgColor: "bg-blue-600" },
  { name: "Constant Contact", icon: <Mail className="w-5 h-5 text-white" />, category: "Email marketing service", bgColor: "bg-blue-700" },
  { name: "ActiveCampaign", icon: <Zap className="w-5 h-5 text-white" />, category: "Marketing automation", bgColor: "bg-blue-800" },
  { name: "Klaviyo", icon: <Mail className="w-5 h-5 text-white" />, category: "Ecommerce marketing", bgColor: "bg-green-700" },
  { name: "ConvertKit", icon: <Mail className="w-5 h-5 text-white" />, category: "Creator email marketing", bgColor: "bg-rose-600" },
  { name: "Brevo", icon: <Mail className="w-5 h-5 text-white" />, category: "Marketing & CRM platform", bgColor: "bg-blue-600" },
  { name: "Drip", icon: <Mail className="w-5 h-5 text-white" />, category: "Ecommerce email marketing", bgColor: "bg-purple-600" },
  { name: "Campaign Monitor", icon: <Mail className="w-5 h-5 text-white" />, category: "Email campaign builder", bgColor: "bg-cyan-600" },
  { name: "GetResponse", icon: <Mail className="w-5 h-5 text-white" />, category: "Email marketing software", bgColor: "bg-blue-500" },

  // Cross-Platform - Scheduling (8)
  { name: "Calendly", icon: <SiCalendly className="w-5 h-5 text-white" />, category: "Appointment scheduling", bgColor: "bg-[#006BFF]" },
  { name: "Acuity", icon: <Calendar className="w-5 h-5 text-white" />, category: "Client scheduling software", bgColor: "bg-gray-700" },
  { name: "Doodle", icon: <Calendar className="w-5 h-5 text-white" />, category: "Group scheduling polls", bgColor: "bg-green-600" },
  { name: "Cal.com", icon: <Calendar className="w-5 h-5 text-white" />, category: "Open-source scheduling", bgColor: "bg-gray-900" },
  { name: "HoneyBook", icon: <Calendar className="w-5 h-5 text-white" />, category: "Client management & booking", bgColor: "bg-orange-600" },
  { name: "Setmore", icon: <Calendar className="w-5 h-5 text-white" />, category: "Online booking software", bgColor: "bg-blue-600" },
  { name: "Google Calendar", icon: <Calendar className="w-5 h-5 text-white" />, category: "Calendar by Google", bgColor: "bg-[#4285F4]" },
  { name: "Outlook Calendar", icon: <Calendar className="w-5 h-5 text-white" />, category: "Calendar by Microsoft", bgColor: "bg-[#0078D4]" },

  // Cross-Platform - Payments & Accounting (12)
  { name: "Stripe", icon: <SiStripe className="w-5 h-5 text-white" />, category: "Online payment processing", bgColor: "bg-[#635BFF]" },
  { name: "Square", icon: <CreditCard className="w-5 h-5 text-white" />, category: "Payments & point of sale", bgColor: "bg-gray-900" },
  { name: "PayPal", icon: <FaPaypal className="w-5 h-5 text-white" />, category: "Online payments platform", bgColor: "bg-[#003087]" },
  { name: "QuickBooks", icon: <SiQuickbooks className="w-5 h-5 text-white" />, category: "Small business accounting", bgColor: "bg-[#2CA01C]" },
  { name: "Xero", icon: <BarChart className="w-5 h-5 text-white" />, category: "Cloud accounting software", bgColor: "bg-[#13B5EA]" },
  { name: "FreshBooks", icon: <FileText className="w-5 h-5 text-white" />, category: "Invoicing & accounting", bgColor: "bg-blue-600" },
  { name: "Wave", icon: <DollarSign className="w-5 h-5 text-white" />, category: "Free accounting software", bgColor: "bg-blue-700" },
  { name: "Bill.com", icon: <FileText className="w-5 h-5 text-white" />, category: "Accounts payable/receivable", bgColor: "bg-green-700" },
  { name: "Expensify", icon: <CreditCard className="w-5 h-5 text-white" />, category: "Expense management", bgColor: "bg-green-600" },
  { name: "Brex", icon: <CreditCard className="w-5 h-5 text-white" />, category: "Corporate cards & spend", bgColor: "bg-orange-600" },
  { name: "Ramp", icon: <CreditCard className="w-5 h-5 text-white" />, category: "Corporate spend platform", bgColor: "bg-green-800" },
  { name: "Divvy", icon: <CreditCard className="w-5 h-5 text-white" />, category: "Expense management cards", bgColor: "bg-purple-600" },

  // Cross-Platform - Project Management (10)
  { name: "Asana", icon: <SiAsana className="w-5 h-5 text-white" />, category: "Work management platform", bgColor: "bg-[#F06A6A]" },
  { name: "Jira", icon: <SiJira className="w-5 h-5 text-white" />, category: "Issue & project tracking", bgColor: "bg-[#0052CC]" },
  { name: "Monday.com", icon: <BarChart className="w-5 h-5 text-white" />, category: "Work operating system", bgColor: "bg-rose-600" },
  { name: "Trello", icon: <SiTrello className="w-5 h-5 text-white" />, category: "Visual project boards", bgColor: "bg-[#0079BF]" },
  { name: "Linear", icon: <Layers className="w-5 h-5 text-white" />, category: "Issue tracking for teams", bgColor: "bg-indigo-600" },
  { name: "ClickUp", icon: <Target className="w-5 h-5 text-white" />, category: "All-in-one productivity", bgColor: "bg-purple-600" },
  { name: "Basecamp", icon: <FolderOpen className="w-5 h-5 text-white" />, category: "Project management tool", bgColor: "bg-amber-600" },
  { name: "Wrike", icon: <Layers className="w-5 h-5 text-white" />, category: "Collaborative work mgmt", bgColor: "bg-green-600" },
  { name: "Smartsheet", icon: <BarChart className="w-5 h-5 text-white" />, category: "Work management platform", bgColor: "bg-blue-700" },
  { name: "TeamWork", icon: <Users className="w-5 h-5 text-white" />, category: "Client work management", bgColor: "bg-purple-700" },

  // Cross-Platform - Automation (8)
  { name: "Zapier", icon: <SiZapier className="w-5 h-5 text-white" />, category: "App integration platform", bgColor: "bg-[#FF4A00]" },
  { name: "Make", icon: <Zap className="w-5 h-5 text-white" />, category: "Visual workflow builder", bgColor: "bg-purple-600" },
  { name: "n8n", icon: <Zap className="w-5 h-5 text-white" />, category: "Open-source automation", bgColor: "bg-rose-600" },
  { name: "Workato", icon: <Zap className="w-5 h-5 text-white" />, category: "Enterprise automation", bgColor: "bg-blue-600" },
  { name: "Tray.io", icon: <Zap className="w-5 h-5 text-white" />, category: "Low-code automation", bgColor: "bg-cyan-600" },
  { name: "Power Automate", icon: <FaMicrosoft className="w-5 h-5 text-white" />, category: "Microsoft workflow builder", bgColor: "bg-blue-700" },
  { name: "IFTTT", icon: <Zap className="w-5 h-5 text-white" />, category: "If-this-then-that triggers", bgColor: "bg-gray-900" },
  { name: "Parabola", icon: <Settings className="w-5 h-5 text-white" />, category: "No-code data workflows", bgColor: "bg-indigo-600" },

  // Cross-Platform - Support (8)
  { name: "Zendesk", icon: <SiZendesk className="w-5 h-5 text-white" />, category: "Customer service platform", bgColor: "bg-[#03363D]" },
  { name: "Intercom", icon: <SiIntercom className="w-5 h-5 text-white" />, category: "Customer messaging", bgColor: "bg-[#1F8DED]" },
  { name: "Freshdesk", icon: <Headphones className="w-5 h-5 text-white" />, category: "Help desk software", bgColor: "bg-green-600" },
  { name: "Help Scout", icon: <Headphones className="w-5 h-5 text-white" />, category: "Shared inbox & help desk", bgColor: "bg-blue-600" },
  { name: "Front", icon: <Mail className="w-5 h-5 text-white" />, category: "Team email management", bgColor: "bg-pink-600" },
  { name: "Crisp", icon: <MessageSquare className="w-5 h-5 text-white" />, category: "Business messaging platform", bgColor: "bg-purple-600" },
  { name: "Drift", icon: <MessageSquare className="w-5 h-5 text-white" />, category: "Conversational marketing", bgColor: "bg-blue-700" },
  { name: "LiveChat", icon: <MessageSquare className="w-5 h-5 text-white" />, category: "Website chat software", bgColor: "bg-orange-600" },

  // Cross-Platform - Storage & Files (8)
  { name: "Dropbox", icon: <SiDropbox className="w-5 h-5 text-white" />, category: "Cloud file storage", bgColor: "bg-[#0061FF]" },
  { name: "Google Drive", icon: <Cloud className="w-5 h-5 text-white" />, category: "Cloud storage by Google", bgColor: "bg-green-600" },
  { name: "OneDrive", icon: <FaMicrosoft className="w-5 h-5 text-white" />, category: "Cloud storage by Microsoft", bgColor: "bg-blue-600" },
  { name: "Box", icon: <Box className="w-5 h-5 text-white" />, category: "Enterprise file sharing", bgColor: "bg-blue-700" },
  { name: "Airtable", icon: <SiAirtable className="w-5 h-5 text-white" />, category: "Spreadsheet-database hybrid", bgColor: "bg-[#18BFFF]" },
  { name: "Google Sheets", icon: <FileText className="w-5 h-5 text-white" />, category: "Spreadsheets by Google", bgColor: "bg-[#0F9D58]" },
  { name: "Excel", icon: <FaMicrosoft className="w-5 h-5 text-white" />, category: "Spreadsheets by Microsoft", bgColor: "bg-green-700" },
  { name: "Smartsheet", icon: <BarChart className="w-5 h-5 text-white" />, category: "Spreadsheet work mgmt", bgColor: "bg-blue-800" },

  // Cross-Platform - Social Media (8)
  { name: "LinkedIn", icon: <SiLinkedin className="w-5 h-5 text-white" />, category: "Professional networking", bgColor: "bg-[#0077B5]" },
  { name: "Facebook", icon: <SiFacebook className="w-5 h-5 text-white" />, category: "Social networking platform", bgColor: "bg-[#1877F2]" },
  { name: "Instagram", icon: <SiInstagram className="w-5 h-5 text-white" />, category: "Photo & video sharing", bgColor: "bg-gradient-to-br from-purple-600 to-pink-500" },
  { name: "Twitter/X", icon: <Globe className="w-5 h-5 text-white" />, category: "Microblogging platform", bgColor: "bg-gray-900" },
  { name: "WhatsApp", icon: <FaWhatsapp className="w-5 h-5 text-white" />, category: "Messaging by Meta", bgColor: "bg-[#25D366]" },
  { name: "Facebook Messenger", icon: <MessageSquare className="w-5 h-5 text-white" />, category: "Chat by Meta", bgColor: "bg-[#0084FF]" },
  { name: "Hootsuite", icon: <Globe className="w-5 h-5 text-white" />, category: "Social media management", bgColor: "bg-gray-800" },
  { name: "Buffer", icon: <BarChart className="w-5 h-5 text-white" />, category: "Social publishing tool", bgColor: "bg-blue-600" }
];

const ITEMS_PER_PAGE = 24;

function IntegrationCard({ integration }: { integration: Integration }) {
  const [logoError, setLogoError] = useState(false);
  const domain = domainMap[integration.name];
  const logoUrl = domain ? `https://logos.apistemic.com/domain:${domain}` : null;

  return (
    <div 
      className="bg-white rounded-xl p-4 border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-200 flex items-center gap-3"
      data-testid={`integration-card-${integration.name.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className={`w-10 h-10 ${!logoUrl || logoError ? integration.bgColor : 'bg-white border border-gray-100'} rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden`}>
        {logoUrl && !logoError ? (
          <img loading="lazy" decoding="async"
            src={logoUrl}
            alt={integration.name}
            className="w-7 h-7 object-contain"
            onError={() => setLogoError(true)}
          />
        ) : (
          integration.icon
        )}
      </div>
      <div className="min-w-0">
        <h3 className="font-medium text-gray-900 text-sm truncate">{integration.name}</h3>
        <p className="text-xs text-gray-400 truncate">{integration.category}</p>
      </div>
    </div>
  );
}

export default function Integrations() {
  const [currentPage, setCurrentPage] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    document.title = "Grunt - Integrations | Connect Your Favorite Tools";
  }, []);

  useEffect(() => {
    setCurrentPage(0);
  }, [searchQuery]);

  const filteredIntegrations = integrations.filter(i => {
    return searchQuery === "" || 
      i.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      i.category.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const totalPages = Math.ceil(filteredIntegrations.length / ITEMS_PER_PAGE);
  const paginatedIntegrations = filteredIntegrations.slice(
    currentPage * ITEMS_PER_PAGE,
    (currentPage + 1) * ITEMS_PER_PAGE
  );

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
              Works with tools{" "}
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
              Connect your existing software in minutes. Grunt works with your CRM, practice management system, HR tools, and more.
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

        {/* Integrations Grid */}
        <section className="py-8">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Search Bar */}
            <div className="flex justify-center mb-8">
              <div className="relative w-full max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search integrations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gray-200 focus:border-gray-300"
                  data-testid="input-search-integrations"
                />
              </div>
            </div>

            {/* Count */}
            <p className="text-center text-gray-500 text-sm mb-6">
              {filteredIntegrations.length} integrations available
            </p>

            {/* Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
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
                  Page {currentPage + 1} of {totalPages}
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
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-semibold text-gray-900 mb-4">
              Don't see your tool?
            </h2>
            <p className="text-lg text-gray-500 mb-8">
              We're always adding new integrations. Let us know what you need.
            </p>
            <Link href="/health-care">
              <Button size="lg" className="bg-gray-900 hover:bg-gray-800 text-white">
                Talk to Us
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </section>

        <FooterGeneral />
      </div>
    </div>
  );
}
