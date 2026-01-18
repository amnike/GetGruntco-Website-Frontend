import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Users, FileText, Calendar, Check, Upload, Eye, Clock, 
  ChevronRight, RotateCcw, Plus, Search, Filter
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";

type Lead = {
  id: string;
  initials: string;
  name: string;
  property: string;
  status: "pending" | "reviewing" | "verified";
  phone: string;
  email: string;
};

type Document = {
  id: string;
  name: string;
  status: "pending" | "uploading" | "ready";
  progress?: number;
};

type TimeSlot = {
  id: string;
  time: string;
  available: boolean;
  booked?: string;
};

const initialLeads: Lead[] = [
  { id: "1", initials: "JD", name: "James Davis", property: "142 Oak Street", status: "pending", phone: "+1 555-0123", email: "james@email.com" },
  { id: "2", initials: "SK", name: "Sarah Kim", property: "88 Pine Avenue", status: "pending", phone: "+1 555-0456", email: "sarah@email.com" },
  { id: "3", initials: "MR", name: "Mike Ross", property: "25 Elm Drive", status: "pending", phone: "+1 555-0789", email: "mike@email.com" },
];

const initialDocuments: Document[] = [
  { id: "1", name: "buyer_agreement.pdf", status: "ready" },
  { id: "2", name: "disclosure_form.pdf", status: "ready" },
];

const initialTimeSlots: TimeSlot[] = [
  { id: "1", time: "9:00 AM", available: true },
  { id: "2", time: "10:00 AM", available: true },
  { id: "3", time: "11:00 AM", available: true },
  { id: "4", time: "2:00 PM", available: true },
  { id: "5", time: "3:00 PM", available: true },
  { id: "6", time: "4:00 PM", available: true },
];

export function RealEstateConsolePlaygroundSection() {
  const [activeTab, setActiveTab] = useState<"leads" | "documents" | "schedule">("leads");
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [documents, setDocuments] = useState<Document[]>(initialDocuments);
  const [timeSlots, setTimeSlots] = useState<TimeSlot[]>(initialTimeSlots);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [activityLog, setActivityLog] = useState<string[]>([]);

  const addToLog = (message: string) => {
    setActivityLog(prev => [message, ...prev].slice(0, 5));
  };

  const handleVerifyLead = (leadId: string) => {
    setLeads(prev => prev.map(lead => {
      if (lead.id === leadId) {
        if (lead.status === "pending") {
          addToLog(`Started reviewing ${lead.name}`);
          return { ...lead, status: "reviewing" as const };
        } else if (lead.status === "reviewing") {
          addToLog(`Verified ${lead.name}`);
          return { ...lead, status: "verified" as const };
        }
      }
      return lead;
    }));
  };

  const handleUploadDocument = () => {
    const newDoc: Document = {
      id: Date.now().toString(),
      name: `new_document_${documents.length + 1}.pdf`,
      status: "uploading",
      progress: 0,
    };
    setDocuments(prev => [...prev, newDoc]);
    addToLog(`Uploading ${newDoc.name}...`);

    let progress = 0;
    const interval = setInterval(() => {
      progress += 20;
      setDocuments(prev => prev.map(doc => 
        doc.id === newDoc.id ? { ...doc, progress } : doc
      ));
      if (progress >= 100) {
        clearInterval(interval);
        setDocuments(prev => prev.map(doc => 
          doc.id === newDoc.id ? { ...doc, status: "ready" as const, progress: undefined } : doc
        ));
        addToLog(`${newDoc.name} uploaded successfully`);
      }
    }, 300);
  };

  const handleBookSlot = (slotId: string) => {
    const verifiedLead = leads.find(l => l.status === "verified");
    if (!verifiedLead) {
      addToLog("Verify a lead first to book a slot");
      return;
    }
    
    setTimeSlots(prev => prev.map(slot => 
      slot.id === slotId ? { ...slot, available: false, booked: verifiedLead.name } : slot
    ));
    addToLog(`Booked ${timeSlots.find(s => s.id === slotId)?.time} for ${verifiedLead.name}`);
  };

  const handleReset = () => {
    setLeads(initialLeads);
    setDocuments(initialDocuments);
    setTimeSlots(initialTimeSlots);
    setSelectedLead(null);
    setActivityLog([]);
  };

  const getStatusBadge = (status: Lead["status"]) => {
    switch (status) {
      case "verified":
        return <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Verified</Badge>;
      case "reviewing":
        return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">Reviewing</Badge>;
      default:
        return <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100">Pending</Badge>;
    }
  };

  const verifiedCount = leads.filter(l => l.status === "verified").length;
  const pendingCount = leads.filter(l => l.status === "pending").length;
  const bookedCount = timeSlots.filter(s => !s.available).length;

  return (
    <section className="py-24 lg:py-32 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 relative overflow-hidden" data-testid="section-console-playground">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
                           radial-gradient(circle at 80% 50%, rgba(16, 185, 129, 0.1) 0%, transparent 50%)`
        }} />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm text-blue-400 uppercase tracking-widest mb-4" data-testid="text-playground-label">Interactive Demo</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white tracking-tight mb-6">
            Your command center.<br />
            <span className="text-slate-400">Try it yourself.</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Click around to see how easy it is to verify leads, upload documents, and schedule viewings—all from one dashboard.
          </p>
        </div>

        {/* Console Card */}
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl overflow-hidden border border-white/20 max-w-4xl mx-auto select-none" data-testid="console-playground">
          {/* Browser Chrome */}
          <div className="bg-slate-100 px-4 py-3 flex items-center gap-3 border-b border-slate-200">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
            </div>
            <div className="flex-1 flex justify-center">
              <div className="bg-white rounded-lg px-4 py-1.5 text-sm text-slate-500 border border-slate-200 flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500" />
                dashboard.salesagent.ai
              </div>
            </div>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={handleReset}
              className="text-slate-500 hover:text-slate-700"
              data-testid="button-reset"
            >
              <RotateCcw className="w-4 h-4 mr-1" />
              Reset
            </Button>
          </div>

          {/* Dashboard Content */}
          <div className="flex flex-col lg:flex-row min-h-[400px] lg:min-h-[500px]">
            {/* Mobile Tab Bar */}
            <div className="lg:hidden flex border-b border-slate-200 bg-slate-50">
              {[
                { id: "leads" as const, label: "Leads", icon: Users, count: leads.length },
                { id: "documents" as const, label: "Docs", icon: FileText, count: documents.length },
                { id: "schedule" as const, label: "Schedule", icon: Calendar, count: bookedCount },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-3 text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? "bg-white text-slate-900 border-b-2 border-slate-900"
                      : "text-slate-500"
                  }`}
                  data-testid={`tab-mobile-${tab.id}`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                  <span className={`text-xs px-1.5 py-0.5 rounded ${
                    activeTab === tab.id ? "bg-slate-900 text-white" : "bg-slate-200"
                  }`}>
                    {tab.count}
                  </span>
                </button>
              ))}
            </div>

            {/* Desktop Sidebar */}
            <div className="hidden lg:block w-48 bg-slate-50 border-r border-slate-200 p-4">
              <div className="space-y-1">
                {[
                  { id: "leads" as const, label: "Lead Queue", icon: Users, count: leads.length },
                  { id: "documents" as const, label: "Documents", icon: FileText, count: documents.length },
                  { id: "schedule" as const, label: "Schedule", icon: Calendar, count: bookedCount },
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      activeTab === tab.id
                        ? "bg-slate-900 text-white"
                        : "text-slate-600 hover:bg-slate-100"
                    }`}
                    data-testid={`tab-${tab.id}`}
                  >
                    <tab.icon className="w-4 h-4" />
                    <span className="flex-1 text-left">{tab.label}</span>
                    <span className={`text-xs px-1.5 py-0.5 rounded ${
                      activeTab === tab.id ? "bg-white/20" : "bg-slate-200"
                    }`}>
                      {tab.count}
                    </span>
                  </button>
                ))}
              </div>

              {/* Stats */}
              <div className="mt-8 pt-6 border-t border-slate-200">
                <p className="text-xs text-slate-500 uppercase tracking-wide mb-3">Quick Stats</p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">Verified</span>
                    <span className="text-sm font-medium text-green-600">{verifiedCount}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">Pending</span>
                    <span className="text-sm font-medium text-amber-600">{pendingCount}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">Booked</span>
                    <span className="text-sm font-medium text-blue-600">{bookedCount}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 p-4 lg:p-6">
              <AnimatePresence mode="wait">
                {/* Leads Tab */}
                {activeTab === "leads" && (
                  <motion.div
                    key="leads"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-slate-900">Lead Verification Queue</h3>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" className="text-slate-500">
                          <Search className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm" className="text-slate-500">
                          <Filter className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Desktop Table View */}
                    <div className="hidden lg:block bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
                      <div className="grid grid-cols-5 gap-4 px-4 py-3 bg-slate-100 text-xs text-slate-500 font-medium uppercase tracking-wide">
                        <span>Lead</span>
                        <span>Property</span>
                        <span>Status</span>
                        <span>Contact</span>
                        <span>Action</span>
                      </div>

                      {leads.map((lead, i) => (
                        <motion.div
                          key={lead.id}
                          className="grid grid-cols-5 gap-4 px-4 py-3 border-t border-slate-100 items-center hover:bg-slate-50 cursor-pointer"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.05 }}
                          onClick={() => setSelectedLead(selectedLead?.id === lead.id ? null : lead)}
                          data-testid={`lead-row-${lead.id}`}
                        >
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center">
                              <span className="text-xs font-medium text-slate-600">{lead.initials}</span>
                            </div>
                            <span className="text-sm font-medium text-slate-900">{lead.name}</span>
                          </div>
                          <span className="text-sm text-slate-600 truncate">{lead.property}</span>
                          <div>{getStatusBadge(lead.status)}</div>
                          <span className="text-sm text-slate-500">{lead.phone}</span>
                          <div>
                            <Button
                              size="sm"
                              variant={lead.status === "verified" ? "ghost" : "default"}
                              disabled={lead.status === "verified"}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleVerifyLead(lead.id);
                              }}
                              className={lead.status === "verified" ? "text-green-600" : ""}
                              data-testid={`verify-button-${lead.id}`}
                            >
                              {lead.status === "verified" ? (
                                <>
                                  <Check className="w-4 h-4 mr-1" />
                                  Done
                                </>
                              ) : lead.status === "reviewing" ? (
                                <>
                                  <Check className="w-4 h-4 mr-1" />
                                  Verify
                                </>
                              ) : (
                                <>
                                  <Eye className="w-4 h-4 mr-1" />
                                  Review
                                </>
                              )}
                            </Button>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    {/* Mobile Card View */}
                    <div className="lg:hidden space-y-3">
                      {leads.map((lead, i) => (
                        <motion.div
                          key={lead.id}
                          className="bg-slate-50 rounded-xl border border-slate-200 p-4 cursor-pointer"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.05 }}
                          onClick={() => setSelectedLead(selectedLead?.id === lead.id ? null : lead)}
                          data-testid={`lead-card-${lead.id}`}
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center">
                                <span className="text-sm font-medium text-slate-600">{lead.initials}</span>
                              </div>
                              <div>
                                <p className="font-medium text-slate-900">{lead.name}</p>
                                <p className="text-sm text-slate-500">{lead.property}</p>
                              </div>
                            </div>
                            {getStatusBadge(lead.status)}
                          </div>
                          <div className="flex items-center justify-between pt-3 border-t border-slate-200">
                            <span className="text-sm text-slate-500">{lead.phone}</span>
                            <Button
                              size="sm"
                              variant={lead.status === "verified" ? "ghost" : "default"}
                              disabled={lead.status === "verified"}
                              onClick={() => handleVerifyLead(lead.id)}
                              className={lead.status === "verified" ? "text-green-600" : ""}
                              data-testid={`verify-button-mobile-${lead.id}`}
                            >
                              {lead.status === "verified" ? (
                                <>
                                  <Check className="w-4 h-4 mr-1" />
                                  Done
                                </>
                              ) : lead.status === "reviewing" ? (
                                <>
                                  <Check className="w-4 h-4 mr-1" />
                                  Verify
                                </>
                              ) : (
                                <>
                                  <Eye className="w-4 h-4 mr-1" />
                                  Review
                                </>
                              )}
                            </Button>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    {/* Lead Detail Panel */}
                    <AnimatePresence>
                      {selectedLead && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-4 bg-slate-50 rounded-xl border border-slate-200 p-4"
                        >
                          <div className="flex items-center gap-4 mb-4">
                            <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center">
                              <span className="text-lg font-medium text-slate-600">{selectedLead.initials}</span>
                            </div>
                            <div>
                              <h4 className="font-semibold text-slate-900">{selectedLead.name}</h4>
                              <p className="text-sm text-slate-500">{selectedLead.email}</p>
                            </div>
                            {getStatusBadge(selectedLead.status)}
                          </div>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="text-slate-500">Property Interest:</span>
                              <span className="ml-2 text-slate-900">{selectedLead.property}</span>
                            </div>
                            <div>
                              <span className="text-slate-500">Phone:</span>
                              <span className="ml-2 text-slate-900">{selectedLead.phone}</span>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )}

                {/* Documents Tab */}
                {activeTab === "documents" && (
                  <motion.div
                    key="documents"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-slate-900">Document Center</h3>
                      <Button 
                        size="sm" 
                        onClick={handleUploadDocument}
                        data-testid="button-upload"
                      >
                        <Plus className="w-4 h-4 mr-1" />
                        Upload New
                      </Button>
                    </div>

                    {/* Upload Zone */}
                    <motion.div 
                      className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center mb-6 cursor-pointer hover:border-blue-400 hover:bg-blue-50/50 transition-colors"
                      onClick={handleUploadDocument}
                      whileHover={{ scale: 1.01 }}
                      data-testid="upload-zone"
                    >
                      <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                      <p className="text-sm text-slate-600 mb-1">Drop documents here or click to upload</p>
                      <p className="text-xs text-slate-400">PDF, DOC up to 10MB</p>
                    </motion.div>

                    {/* Document List */}
                    <div className="space-y-3">
                      {documents.map((doc, i) => (
                        <motion.div
                          key={doc.id}
                          className="flex items-center gap-3 bg-slate-50 rounded-lg p-3 border border-slate-200"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.05 }}
                          data-testid={`document-${doc.id}`}
                        >
                          <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                            <FileText className="w-5 h-5 text-blue-600" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-slate-900">{doc.name}</p>
                            {doc.status === "uploading" ? (
                              <div className="mt-1">
                                <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                                  <motion.div 
                                    className="h-full bg-blue-500 rounded-full"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${doc.progress}%` }}
                                  />
                                </div>
                              </div>
                            ) : (
                              <p className="text-xs text-slate-500">Ready to send</p>
                            )}
                          </div>
                          {doc.status === "ready" && (
                            <Check className="w-5 h-5 text-green-500" />
                          )}
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Schedule Tab */}
                {activeTab === "schedule" && (
                  <motion.div
                    key="schedule"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-slate-900">Schedule Viewings</h3>
                      <span className="text-sm text-slate-500">Saturday, Dec 28</span>
                    </div>

                    {verifiedCount === 0 && (
                      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-4 text-center">
                        <p className="text-sm text-amber-700">Verify a lead first to book a viewing slot</p>
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-3">
                      {timeSlots.map((slot, i) => (
                        <motion.button
                          key={slot.id}
                          className={`p-4 rounded-xl border text-left transition-all ${
                            slot.available
                              ? "bg-white border-slate-200 hover:border-blue-400 hover:shadow-md cursor-pointer"
                              : "bg-green-50 border-green-200 cursor-default"
                          }`}
                          onClick={() => slot.available && handleBookSlot(slot.id)}
                          disabled={!slot.available || verifiedCount === 0}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.05 }}
                          whileHover={slot.available && verifiedCount > 0 ? { scale: 1.02 } : {}}
                          data-testid={`slot-${slot.id}`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Clock className="w-4 h-4 text-slate-400" />
                              <span className="text-sm font-medium text-slate-900">{slot.time}</span>
                            </div>
                            {slot.available ? (
                              <Badge variant="outline" className="text-green-600 border-green-200">Available</Badge>
                            ) : (
                              <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Booked</Badge>
                            )}
                          </div>
                          {slot.booked && (
                            <p className="text-xs text-slate-500 mt-2">Viewing with {slot.booked}</p>
                          )}
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Activity Log */}
              {activityLog.length > 0 && (
                <motion.div 
                  className="mt-6 pt-4 border-t border-slate-200"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <p className="text-xs text-slate-500 uppercase tracking-wide mb-2">Recent Activity</p>
                  <div className="space-y-1">
                    {activityLog.map((log, i) => (
                      <motion.div
                        key={i}
                        className="flex items-center gap-2 text-sm text-slate-600"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                      >
                        <ChevronRight className="w-3 h-3 text-slate-400" />
                        {log}
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-slate-400 mb-4">Ready to experience the full platform?</p>
          <Link href="/real-estate/signup">
            <Button 
              size="lg" 
              className="bg-white text-slate-900 hover:bg-slate-100"
              data-testid="button-get-started"
            >
              Get Started Free
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
