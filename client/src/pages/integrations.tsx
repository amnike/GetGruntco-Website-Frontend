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
  Search
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface Integration {
  name: string;
  domain: string;
  category: string;
  bgColor: string;
}

const integrations: Integration[] = [
  // Healthcare - Dental Practice Management (15)
  { name: "Dentrix", domain: "dentrix.com", category: "Practice management software", bgColor: "bg-blue-600" },
  { name: "Eaglesoft", domain: "pattersondental.com", category: "Practice management software", bgColor: "bg-blue-500" },
  { name: "Open Dental", domain: "opendental.com", category: "Open-source practice management", bgColor: "bg-green-600" },
  { name: "Curve Dental", domain: "curvedental.com", category: "Cloud practice management", bgColor: "bg-purple-600" },
  { name: "Denticon", domain: "denticon.com", category: "Multi-location practice software", bgColor: "bg-indigo-600" },
  { name: "SoftDent", domain: "caaboralsurgery.com", category: "Practice management software", bgColor: "bg-cyan-600" },
  { name: "ACE Dental", domain: "acedentalsoft.com", category: "Practice management software", bgColor: "bg-emerald-600" },
  { name: "tab32", domain: "tab32.com", category: "Cloud practice management", bgColor: "bg-sky-600" },
  { name: "ClearDent", domain: "cleardent.com", category: "Practice management software", bgColor: "bg-violet-600" },
  { name: "MaxiDent", domain: "maxident.ca", category: "Practice management software", bgColor: "bg-fuchsia-600" },
  { name: "Dentrix Ascend", domain: "dentrixascend.com", category: "Cloud practice management", bgColor: "bg-blue-700" },
  { name: "Jarvis Analytics", domain: "jarvisanalytics.com", category: "Practice analytics platform", bgColor: "bg-amber-600" },
  { name: "DentiMax", domain: "dentimax.com", category: "Practice management software", bgColor: "bg-lime-600" },
  { name: "Dovetail", domain: "dovetail.com", category: "Practice management software", bgColor: "bg-orange-600" },
  { name: "Dentally", domain: "dentally.co", category: "Cloud practice management", bgColor: "bg-teal-600" },

  // Healthcare - EHR/EMR (15)
  { name: "Epic", domain: "epic.com", category: "Electronic health records", bgColor: "bg-red-600" },
  { name: "Cerner", domain: "cerner.com", category: "Electronic health records", bgColor: "bg-orange-600" },
  { name: "athenahealth", domain: "athenahealth.com", category: "Cloud-based health records", bgColor: "bg-emerald-600" },
  { name: "Allscripts", domain: "allscripts.com", category: "Electronic health records", bgColor: "bg-blue-700" },
  { name: "NextGen", domain: "nextgen.com", category: "Healthcare IT solutions", bgColor: "bg-teal-700" },
  { name: "DrChrono", domain: "drchrono.com", category: "Medical practice software", bgColor: "bg-pink-600" },
  { name: "Practice Fusion", domain: "practicefusion.com", category: "Cloud-based health records", bgColor: "bg-amber-600" },
  { name: "Kareo", domain: "kareo.com", category: "Medical billing & scheduling", bgColor: "bg-lime-600" },
  { name: "eClinicalWorks", domain: "eclinicalworks.com", category: "Healthcare IT platform", bgColor: "bg-indigo-700" },
  { name: "Greenway Health", domain: "greenwayhealth.com", category: "Electronic health records", bgColor: "bg-green-700" },
  { name: "Meditech", domain: "meditech.com", category: "Hospital information system", bgColor: "bg-blue-800" },
  { name: "ModMed", domain: "modmed.com", category: "Specialty medical software", bgColor: "bg-purple-700" },
  { name: "CureMD", domain: "curemd.com", category: "Cloud medical platform", bgColor: "bg-cyan-700" },
  { name: "AdvancedMD", domain: "advancedmd.com", category: "Practice management suite", bgColor: "bg-violet-700" },
  { name: "Veradigm", domain: "veradigm.com", category: "Healthcare data network", bgColor: "bg-slate-700" },

  // Healthcare - Imaging (8)
  { name: "Carestream", domain: "carestream.com", category: "Dental imaging systems", bgColor: "bg-cyan-600" },
  { name: "Dexis", domain: "dexis.com", category: "Digital X-ray sensors", bgColor: "bg-sky-600" },
  { name: "Pearl", domain: "hellopearl.com", category: "Diagnostic imaging analysis", bgColor: "bg-violet-600" },
  { name: "Apteryx", domain: "apteryx.com", category: "Dental imaging software", bgColor: "bg-blue-600" },
  { name: "Schick", domain: "schickbyenvistausa.com", category: "Digital radiography", bgColor: "bg-indigo-600" },
  { name: "Sirona", domain: "dentsplysirona.com", category: "Dental imaging equipment", bgColor: "bg-purple-600" },
  { name: "Patterson Imaging", domain: "pattersondental.com", category: "Imaging solutions", bgColor: "bg-teal-600" },
  { name: "Planmeca", domain: "planmeca.com", category: "3D imaging systems", bgColor: "bg-emerald-600" },

  // Healthcare - Patient Communication (10)
  { name: "Lighthouse 360", domain: "lh360.com", category: "Patient messaging platform", bgColor: "bg-amber-600" },
  { name: "Weave", domain: "getweave.com", category: "Patient communication system", bgColor: "bg-blue-600" },
  { name: "Podium", domain: "podium.com", category: "Customer messaging platform", bgColor: "bg-indigo-600" },
  { name: "Solutionreach", domain: "solutionreach.com", category: "Patient engagement software", bgColor: "bg-green-600" },
  { name: "RevenueWell", domain: "revenuewell.com", category: "Patient marketing platform", bgColor: "bg-emerald-600" },
  { name: "Demandforce", domain: "demandforce.com", category: "Automated patient marketing", bgColor: "bg-orange-600" },
  { name: "Relatient", domain: "relatient.com", category: "Patient scheduling system", bgColor: "bg-purple-600" },
  { name: "Luma Health", domain: "lumahealth.io", category: "Patient success platform", bgColor: "bg-pink-600" },
  { name: "Phreesia", domain: "phreesia.com", category: "Patient intake software", bgColor: "bg-cyan-600" },
  { name: "Klara", domain: "klara.com", category: "Patient messaging app", bgColor: "bg-teal-600" },

  // Real Estate - CRM (15)
  { name: "Follow Up Boss", domain: "followupboss.com", category: "Lead management for agents", bgColor: "bg-indigo-700" },
  { name: "Chime", domain: "chime.me", category: "Agent CRM & marketing", bgColor: "bg-purple-700" },
  { name: "kvCORE", domain: "kvcore.com", category: "Real estate business platform", bgColor: "bg-gray-800" },
  { name: "CINC", domain: "cincpro.com", category: "Lead generation & CRM", bgColor: "bg-blue-700" },
  { name: "Real Geeks", domain: "realgeeks.com", category: "Websites & lead generation", bgColor: "bg-green-700" },
  { name: "LionDesk", domain: "liondesk.com", category: "Agent CRM & texting", bgColor: "bg-amber-700" },
  { name: "Top Producer", domain: "topproducer.com", category: "Agent CRM & farming tools", bgColor: "bg-red-700" },
  { name: "BoomTown", domain: "boomtownroi.com", category: "Lead generation platform", bgColor: "bg-orange-700" },
  { name: "Propertybase", domain: "propertybase.com", category: "Salesforce-built CRM", bgColor: "bg-slate-700" },
  { name: "Wise Agent", domain: "wiseagent.com", category: "Contact management CRM", bgColor: "bg-teal-700" },
  { name: "Contactually", domain: "contactually.com", category: "Relationship management", bgColor: "bg-cyan-700" },
  { name: "Zurple", domain: "zurple.com", category: "Lead nurturing automation", bgColor: "bg-violet-700" },
  { name: "RealtyJuggler", domain: "realtyjuggler.com", category: "Simple agent CRM", bgColor: "bg-pink-700" },
  { name: "Realvolve", domain: "realvolve.com", category: "Workflow automation CRM", bgColor: "bg-emerald-700" },
  { name: "Firepoint", domain: "firepoint.net", category: "Lead routing platform", bgColor: "bg-rose-700" },

  // Real Estate - Listings (10)
  { name: "MLS Systems", domain: "mls.com", category: "Property listing database", bgColor: "bg-green-700" },
  { name: "Zillow", domain: "zillow.com", category: "Property marketplace", bgColor: "bg-blue-700" },
  { name: "Redfin", domain: "redfin.com", category: "Home buying platform", bgColor: "bg-red-700" },
  { name: "Realtor.com", domain: "realtor.com", category: "Home search portal", bgColor: "bg-orange-700" },
  { name: "Trulia", domain: "trulia.com", category: "Home & neighborhood info", bgColor: "bg-teal-700" },
  { name: "Homes.com", domain: "homes.com", category: "Property search platform", bgColor: "bg-purple-700" },
  { name: "LoopNet", domain: "loopnet.com", category: "Commercial property listings", bgColor: "bg-slate-800" },
  { name: "CoStar", domain: "costar.com", category: "Commercial real estate data", bgColor: "bg-indigo-800" },
  { name: "Apartments.com", domain: "apartments.com", category: "Rental listing marketplace", bgColor: "bg-cyan-800" },
  { name: "Rent.com", domain: "rent.com", category: "Apartment finder service", bgColor: "bg-amber-800" },

  // Real Estate - Transaction (10)
  { name: "DocuSign", domain: "docusign.com", category: "Electronic signature platform", bgColor: "bg-blue-800" },
  { name: "DotLoop", domain: "dotloop.com", category: "Transaction management", bgColor: "bg-green-800" },
  { name: "SkySlope", domain: "skyslope.com", category: "Transaction & compliance", bgColor: "bg-sky-800" },
  { name: "zipLogix", domain: "ziplogix.com", category: "Real estate forms software", bgColor: "bg-purple-800" },
  { name: "Form Simplicity", domain: "formsimplicity.com", category: "Digital forms & signatures", bgColor: "bg-orange-800" },
  { name: "Paperless Pipeline", domain: "paperlesspipeline.com", category: "Brokerage management", bgColor: "bg-teal-800" },
  { name: "RealScout", domain: "realscout.com", category: "Home search collaboration", bgColor: "bg-indigo-800" },
  { name: "HelloSign", domain: "hellosign.com", category: "Electronic signature service", bgColor: "bg-rose-800" },
  { name: "Qualia", domain: "qualia.com", category: "Title & closing platform", bgColor: "bg-slate-800" },
  { name: "Notarize", domain: "notarize.com", category: "Online notarization service", bgColor: "bg-violet-800" },

  // Real Estate - Lead Gen (8)
  { name: "Zillow Premier Agent", domain: "zillow.com", category: "Buyer lead generation", bgColor: "bg-blue-700" },
  { name: "Opcity", domain: "opcity.com", category: "Referral lead network", bgColor: "bg-green-700" },
  { name: "REDX", domain: "theredx.com", category: "Expired & FSBO leads", bgColor: "bg-red-700" },
  { name: "Vulcan7", domain: "vulcan7.com", category: "Prospecting data platform", bgColor: "bg-orange-700" },
  { name: "Cole Realty", domain: "coleinformation.com", category: "Homeowner data provider", bgColor: "bg-amber-700" },
  { name: "BoldLeads", domain: "boldleads.com", category: "Seller lead generation", bgColor: "bg-purple-700" },
  { name: "Ylopo", domain: "ylopo.com", category: "Digital marketing platform", bgColor: "bg-cyan-700" },
  { name: "Curaytor", domain: "curaytor.com", category: "Marketing & websites", bgColor: "bg-pink-700" },

  // Internal Assistant - Knowledge Base (10)
  { name: "Notion", domain: "notion.so", category: "Docs & wikis for teams", bgColor: "bg-gray-900" },
  { name: "Confluence", domain: "atlassian.com", category: "Team wiki by Atlassian", bgColor: "bg-blue-800" },
  { name: "GitBook", domain: "gitbook.com", category: "Technical documentation", bgColor: "bg-blue-700" },
  { name: "Guru", domain: "getguru.com", category: "Company knowledge base", bgColor: "bg-green-700" },
  { name: "Tettra", domain: "tettra.com", category: "Internal wiki for teams", bgColor: "bg-purple-700" },
  { name: "Slite", domain: "slite.com", category: "Team knowledge sharing", bgColor: "bg-indigo-700" },
  { name: "Nuclino", domain: "nuclino.com", category: "Collaborative workspace", bgColor: "bg-cyan-700" },
  { name: "Bloomfire", domain: "bloomfire.com", category: "Enterprise knowledge sharing", bgColor: "bg-orange-700" },
  { name: "Coda", domain: "coda.io", category: "Docs that work like apps", bgColor: "bg-rose-700" },
  { name: "Slab", domain: "slab.com", category: "Modern team knowledge base", bgColor: "bg-teal-700" },

  // Internal Assistant - HR (12)
  { name: "Workday", domain: "workday.com", category: "Enterprise HR platform", bgColor: "bg-orange-700" },
  { name: "BambooHR", domain: "bamboohr.com", category: "HR software for SMBs", bgColor: "bg-green-800" },
  { name: "Gusto", domain: "gusto.com", category: "Payroll & benefits", bgColor: "bg-emerald-700" },
  { name: "ADP", domain: "adp.com", category: "Payroll & workforce mgmt", bgColor: "bg-red-700" },
  { name: "Paylocity", domain: "paylocity.com", category: "Cloud payroll software", bgColor: "bg-blue-700" },
  { name: "Rippling", domain: "rippling.com", category: "HR, IT & finance platform", bgColor: "bg-purple-700" },
  { name: "Namely", domain: "namely.com", category: "Mid-size company HR", bgColor: "bg-indigo-700" },
  { name: "Personio", domain: "personio.com", category: "People operations platform", bgColor: "bg-teal-700" },
  { name: "Justworks", domain: "justworks.com", category: "Payroll & compliance", bgColor: "bg-cyan-700" },
  { name: "Bob (HiBob)", domain: "hibob.com", category: "People management platform", bgColor: "bg-pink-700" },
  { name: "Lever", domain: "lever.co", category: "Talent acquisition software", bgColor: "bg-amber-700" },
  { name: "Greenhouse", domain: "greenhouse.io", category: "Hiring & recruiting platform", bgColor: "bg-green-700" },

  // Internal Assistant - ERP (6)
  { name: "SAP", domain: "sap.com", category: "Enterprise resource planning", bgColor: "bg-blue-900" },
  { name: "Oracle", domain: "oracle.com", category: "Enterprise cloud applications", bgColor: "bg-red-800" },
  { name: "NetSuite", domain: "netsuite.com", category: "Cloud business management", bgColor: "bg-gray-900" },
  { name: "Microsoft Dynamics", domain: "microsoft.com", category: "Business applications suite", bgColor: "bg-blue-800" },
  { name: "Sage", domain: "sage.com", category: "Accounting & business mgmt", bgColor: "bg-green-900" },
  { name: "Odoo", domain: "odoo.com", category: "Open-source business apps", bgColor: "bg-purple-900" },

  // Cross-Platform - CRM (10)
  { name: "Salesforce", domain: "salesforce.com", category: "Customer relationship mgmt", bgColor: "bg-[#00A1E0]" },
  { name: "HubSpot", domain: "hubspot.com", category: "Marketing, sales & service", bgColor: "bg-[#FF7A59]" },
  { name: "Pipedrive", domain: "pipedrive.com", category: "Sales pipeline CRM", bgColor: "bg-green-700" },
  { name: "Zoho CRM", domain: "zoho.com", category: "Sales automation platform", bgColor: "bg-red-700" },
  { name: "Freshsales", domain: "freshworks.com", category: "Sales CRM by Freshworks", bgColor: "bg-orange-700" },
  { name: "Copper", domain: "copper.com", category: "CRM built for Google", bgColor: "bg-amber-700" },
  { name: "Insightly", domain: "insightly.com", category: "CRM & project management", bgColor: "bg-blue-700" },
  { name: "Keap", domain: "keap.com", category: "Small business CRM", bgColor: "bg-green-800" },
  { name: "Monday CRM", domain: "monday.com", category: "Sales & CRM platform", bgColor: "bg-rose-700" },
  { name: "Close", domain: "close.com", category: "Sales CRM for startups", bgColor: "bg-indigo-700" },

  // Cross-Platform - Communication (12)
  { name: "Slack", domain: "slack.com", category: "Team messaging platform", bgColor: "bg-[#4A154B]" },
  { name: "Microsoft Teams", domain: "microsoft.com", category: "Collaboration & meetings", bgColor: "bg-[#5059C9]" },
  { name: "Zoom", domain: "zoom.us", category: "Video conferencing", bgColor: "bg-[#2D8CFF]" },
  { name: "Google Meet", domain: "google.com", category: "Video meetings by Google", bgColor: "bg-green-700" },
  { name: "Webex", domain: "webex.com", category: "Enterprise video meetings", bgColor: "bg-blue-800" },
  { name: "Discord", domain: "discord.com", category: "Community chat platform", bgColor: "bg-[#5865F2]" },
  { name: "RingCentral", domain: "ringcentral.com", category: "Business phone system", bgColor: "bg-orange-700" },
  { name: "Vonage", domain: "vonage.com", category: "Cloud communications", bgColor: "bg-purple-700" },
  { name: "Dialpad", domain: "dialpad.com", category: "Business communications", bgColor: "bg-indigo-700" },
  { name: "Twilio", domain: "twilio.com", category: "Communications APIs", bgColor: "bg-[#F22F46]" },
  { name: "Aircall", domain: "aircall.io", category: "Cloud call center", bgColor: "bg-green-800" },
  { name: "Loom", domain: "loom.com", category: "Async video messaging", bgColor: "bg-purple-800" },

  // Cross-Platform - Email & Marketing (12)
  { name: "Gmail", domain: "google.com", category: "Email by Google", bgColor: "bg-[#EA4335]" },
  { name: "Outlook", domain: "microsoft.com", category: "Email by Microsoft", bgColor: "bg-[#0078D4]" },
  { name: "Mailchimp", domain: "mailchimp.com", category: "Email marketing platform", bgColor: "bg-[#FFE01B]" },
  { name: "SendGrid", domain: "sendgrid.com", category: "Transactional email API", bgColor: "bg-blue-700" },
  { name: "Constant Contact", domain: "constantcontact.com", category: "Email marketing service", bgColor: "bg-blue-800" },
  { name: "ActiveCampaign", domain: "activecampaign.com", category: "Marketing automation", bgColor: "bg-blue-900" },
  { name: "Klaviyo", domain: "klaviyo.com", category: "Ecommerce marketing", bgColor: "bg-green-800" },
  { name: "ConvertKit", domain: "convertkit.com", category: "Creator email marketing", bgColor: "bg-rose-700" },
  { name: "Brevo", domain: "brevo.com", category: "Marketing & CRM platform", bgColor: "bg-blue-700" },
  { name: "Drip", domain: "drip.com", category: "Ecommerce email marketing", bgColor: "bg-purple-700" },
  { name: "Campaign Monitor", domain: "campaignmonitor.com", category: "Email campaign builder", bgColor: "bg-cyan-700" },
  { name: "GetResponse", domain: "getresponse.com", category: "Email marketing software", bgColor: "bg-blue-600" },

  // Cross-Platform - Scheduling (8)
  { name: "Calendly", domain: "calendly.com", category: "Appointment scheduling", bgColor: "bg-[#006BFF]" },
  { name: "Acuity", domain: "acuityscheduling.com", category: "Client scheduling software", bgColor: "bg-gray-800" },
  { name: "Doodle", domain: "doodle.com", category: "Group scheduling polls", bgColor: "bg-green-700" },
  { name: "Cal.com", domain: "cal.com", category: "Open-source scheduling", bgColor: "bg-gray-900" },
  { name: "HoneyBook", domain: "honeybook.com", category: "Client management & booking", bgColor: "bg-orange-700" },
  { name: "Setmore", domain: "setmore.com", category: "Online booking software", bgColor: "bg-blue-700" },
  { name: "Google Calendar", domain: "google.com", category: "Calendar by Google", bgColor: "bg-[#4285F4]" },
  { name: "Outlook Calendar", domain: "microsoft.com", category: "Calendar by Microsoft", bgColor: "bg-[#0078D4]" },

  // Cross-Platform - Payments & Accounting (12)
  { name: "Stripe", domain: "stripe.com", category: "Online payment processing", bgColor: "bg-[#635BFF]" },
  { name: "Square", domain: "squareup.com", category: "Payments & point of sale", bgColor: "bg-gray-900" },
  { name: "PayPal", domain: "paypal.com", category: "Online payments platform", bgColor: "bg-[#003087]" },
  { name: "QuickBooks", domain: "quickbooks.intuit.com", category: "Small business accounting", bgColor: "bg-[#2CA01C]" },
  { name: "Xero", domain: "xero.com", category: "Cloud accounting software", bgColor: "bg-[#13B5EA]" },
  { name: "FreshBooks", domain: "freshbooks.com", category: "Invoicing & accounting", bgColor: "bg-blue-700" },
  { name: "Wave", domain: "waveapps.com", category: "Free accounting software", bgColor: "bg-blue-800" },
  { name: "Bill.com", domain: "bill.com", category: "Accounts payable/receivable", bgColor: "bg-green-800" },
  { name: "Expensify", domain: "expensify.com", category: "Expense management", bgColor: "bg-green-700" },
  { name: "Brex", domain: "brex.com", category: "Corporate cards & spend", bgColor: "bg-orange-700" },
  { name: "Ramp", domain: "ramp.com", category: "Corporate spend platform", bgColor: "bg-green-900" },
  { name: "Divvy", domain: "divvy.co", category: "Expense management cards", bgColor: "bg-purple-700" },

  // Cross-Platform - Project Management (10)
  { name: "Asana", domain: "asana.com", category: "Work management platform", bgColor: "bg-[#F06A6A]" },
  { name: "Jira", domain: "atlassian.com", category: "Issue & project tracking", bgColor: "bg-[#0052CC]" },
  { name: "Monday.com", domain: "monday.com", category: "Work operating system", bgColor: "bg-rose-700" },
  { name: "Trello", domain: "trello.com", category: "Visual project boards", bgColor: "bg-[#0079BF]" },
  { name: "Linear", domain: "linear.app", category: "Issue tracking for teams", bgColor: "bg-indigo-700" },
  { name: "ClickUp", domain: "clickup.com", category: "All-in-one productivity", bgColor: "bg-purple-700" },
  { name: "Basecamp", domain: "basecamp.com", category: "Project management tool", bgColor: "bg-amber-700" },
  { name: "Wrike", domain: "wrike.com", category: "Collaborative work mgmt", bgColor: "bg-green-700" },
  { name: "Smartsheet", domain: "smartsheet.com", category: "Work management platform", bgColor: "bg-blue-800" },
  { name: "TeamWork", domain: "teamwork.com", category: "Client work management", bgColor: "bg-purple-800" },

  // Cross-Platform - Automation (8)
  { name: "Zapier", domain: "zapier.com", category: "App integration platform", bgColor: "bg-[#FF4A00]" },
  { name: "Make", domain: "make.com", category: "Visual workflow builder", bgColor: "bg-purple-700" },
  { name: "n8n", domain: "n8n.io", category: "Open-source automation", bgColor: "bg-rose-700" },
  { name: "Workato", domain: "workato.com", category: "Enterprise automation", bgColor: "bg-blue-700" },
  { name: "Tray.io", domain: "tray.io", category: "Low-code automation", bgColor: "bg-cyan-700" },
  { name: "Power Automate", domain: "microsoft.com", category: "Microsoft workflow builder", bgColor: "bg-blue-800" },
  { name: "IFTTT", domain: "ifttt.com", category: "If-this-then-that triggers", bgColor: "bg-gray-900" },
  { name: "Parabola", domain: "parabola.io", category: "No-code data workflows", bgColor: "bg-indigo-700" },

  // Cross-Platform - Support (8)
  { name: "Zendesk", domain: "zendesk.com", category: "Customer service platform", bgColor: "bg-[#03363D]" },
  { name: "Intercom", domain: "intercom.com", category: "Customer messaging", bgColor: "bg-[#1F8DED]" },
  { name: "Freshdesk", domain: "freshworks.com", category: "Help desk software", bgColor: "bg-green-700" },
  { name: "Help Scout", domain: "helpscout.com", category: "Shared inbox & help desk", bgColor: "bg-blue-700" },
  { name: "Front", domain: "front.com", category: "Team email management", bgColor: "bg-pink-700" },
  { name: "Crisp", domain: "crisp.chat", category: "Business messaging platform", bgColor: "bg-purple-700" },
  { name: "Drift", domain: "drift.com", category: "Conversational marketing", bgColor: "bg-blue-800" },
  { name: "LiveChat", domain: "livechat.com", category: "Website chat software", bgColor: "bg-orange-700" },

  // Cross-Platform - Storage & Files (8)
  { name: "Dropbox", domain: "dropbox.com", category: "Cloud file storage", bgColor: "bg-[#0061FF]" },
  { name: "Google Drive", domain: "google.com", category: "Cloud storage by Google", bgColor: "bg-green-700" },
  { name: "OneDrive", domain: "microsoft.com", category: "Cloud storage by Microsoft", bgColor: "bg-blue-700" },
  { name: "Box", domain: "box.com", category: "Enterprise file sharing", bgColor: "bg-blue-800" },
  { name: "Airtable", domain: "airtable.com", category: "Spreadsheet-database hybrid", bgColor: "bg-[#18BFFF]" },
  { name: "Google Sheets", domain: "google.com", category: "Spreadsheets by Google", bgColor: "bg-[#0F9D58]" },
  { name: "Excel", domain: "microsoft.com", category: "Spreadsheets by Microsoft", bgColor: "bg-green-800" },
  { name: "Smartsheet", domain: "smartsheet.com", category: "Spreadsheet work mgmt", bgColor: "bg-blue-900" },

  // Cross-Platform - Social Media (8)
  { name: "LinkedIn", domain: "linkedin.com", category: "Professional networking", bgColor: "bg-[#0077B5]" },
  { name: "Facebook", domain: "facebook.com", category: "Social networking platform", bgColor: "bg-[#1877F2]" },
  { name: "Instagram", domain: "instagram.com", category: "Photo & video sharing", bgColor: "bg-gradient-to-br from-purple-600 to-pink-500" },
  { name: "Twitter/X", domain: "x.com", category: "Microblogging platform", bgColor: "bg-gray-900" },
  { name: "WhatsApp", domain: "whatsapp.com", category: "Messaging by Meta", bgColor: "bg-[#25D366]" },
  { name: "Facebook Messenger", domain: "messenger.com", category: "Chat by Meta", bgColor: "bg-[#0084FF]" },
  { name: "Hootsuite", domain: "hootsuite.com", category: "Social media management", bgColor: "bg-gray-800" },
  { name: "Buffer", domain: "buffer.com", category: "Social publishing tool", bgColor: "bg-blue-700" }
];

const ITEMS_PER_PAGE = 24;

function IntegrationLogo({ integration }: { integration: Integration }) {
  const [imgError, setImgError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  const logoUrl = `https://img.logo.dev/${integration.domain}?token=pk_X-1ZO13GSgeOoUrIuJ6GMQ`;
  const initials = integration.name.slice(0, 2).toUpperCase();
  
  if (imgError) {
    return (
      <div className={`w-10 h-10 ${integration.bgColor} rounded-xl flex items-center justify-center flex-shrink-0`}>
        <span className="text-white font-semibold text-sm">{initials}</span>
      </div>
    );
  }
  
  return (
    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-white border border-gray-100 overflow-hidden relative">
      {isLoading && (
        <div className={`absolute inset-0 ${integration.bgColor} flex items-center justify-center`}>
          <span className="text-white font-semibold text-sm">{initials}</span>
        </div>
      )}
      <img
        src={logoUrl}
        alt={`${integration.name} logo`}
        className={`w-8 h-8 object-contain ${isLoading ? 'opacity-0' : 'opacity-100'}`}
        loading="lazy"
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setImgError(true);
          setIsLoading(false);
        }}
      />
    </div>
  );
}

function IntegrationCard({ integration }: { integration: Integration }) {
  return (
    <div 
      className="bg-white rounded-xl p-4 border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-200 flex items-center gap-3"
      data-testid={`integration-card-${integration.name.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <IntegrationLogo integration={integration} />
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

  const filteredIntegrations = integrations.filter(integration => 
    integration.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    integration.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPages = Math.ceil(filteredIntegrations.length / ITEMS_PER_PAGE);
  const startIndex = currentPage * ITEMS_PER_PAGE;
  const paginatedIntegrations = filteredIntegrations.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <section className="pt-24 pb-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Link2 className="w-4 h-4" />
              <span>215+ Integrations</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Works with tools you already use
            </h1>
            
            <p className="text-xl text-gray-600 mb-8">
              Grunt connects to your existing software. No switching systems, no data migration, no learning curve.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/demo">
                <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-white gap-2" data-testid="link-request-demo">
                  Request Demo
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white rounded-2xl p-6 border border-gray-200">
              <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center mb-4">
                <Stethoscope className="w-6 h-6 text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Healthcare</h3>
              <p className="text-gray-600 mb-4">Practice management, EHR, imaging, and patient communication tools.</p>
              <p className="text-sm text-teal-600 font-medium">48 integrations</p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-200">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <Home className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Real Estate</h3>
              <p className="text-gray-600 mb-4">CRM, listings, transaction management, and lead generation platforms.</p>
              <p className="text-sm text-blue-600 font-medium">43 integrations</p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-200">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                <Building2 className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Enterprise</h3>
              <p className="text-gray-600 mb-4">Knowledge bases, HR systems, ERP, and cross-platform business tools.</p>
              <p className="text-sm text-purple-600 font-medium">124 integrations</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">All Integrations</h2>
          
          <div className="max-w-md mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search integrations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                data-testid="input-search-integrations"
              />
            </div>
          </div>

          <p className="text-center text-gray-500 text-sm mb-6">
            {filteredIntegrations.length} integrations available
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {paginatedIntegrations.map((integration, index) => (
              <IntegrationCard key={index} integration={integration} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-4 mt-8">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.max(0, prev - 1))}
                disabled={currentPage === 0}
                className="gap-1"
                data-testid="button-prev-page"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </Button>
              
              <span className="text-sm text-gray-600">
                Page {currentPage + 1} of {totalPages}
              </span>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.min(totalPages - 1, prev + 1))}
                disabled={currentPage === totalPages - 1}
                className="gap-1"
                data-testid="button-next-page"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-3xl p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Don't see your software?
            </h2>
            <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
              We're adding new integrations every week. Let us know what you need and we'll prioritize it.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/demo">
                <Button size="lg" className="bg-white text-indigo-600 hover:bg-gray-100 gap-2" data-testid="link-request-integration">
                  Request an Integration
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-12">How Integrations Work</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">One-Click Connect</h3>
              <p className="text-gray-600">
                Connect your existing software with a single click. No IT team needed.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Link2 className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Real-Time Sync</h3>
              <p className="text-gray-600">
                Data flows automatically between Grunt and your tools. Always up to date.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Verified Actions</h3>
              <p className="text-gray-600">
                Every booking, update, and notification is logged and verifiable.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FooterGeneral />
    </div>
  );
}
