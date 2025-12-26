import { Shield, CheckCircle, Eye, MessageSquare, Settings, Zap } from "lucide-react";

export function TrustSectionHealthcare() {
  return (
    <section className="py-16 sm:py-20 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Built for Healthcare
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Enterprise-grade security and control, designed for patient communication
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Message Quality + HIPAA */}
          <div className="space-y-6">
            {/* Human-Like Messages Mock UI */}
            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 select-none">
              <div className="flex items-center gap-2 mb-4">
                <MessageSquare className="w-5 h-5 text-primary" />
                <span className="font-semibold text-gray-900">Message Preview</span>
              </div>
              
              <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-medium text-primary">AI</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-700 text-sm leading-relaxed">
                      Hi Sarah! This is Dr. Chen's office. We noticed you were considering the crown for tooth #14. 
                      Just wanted to check in — your insurance covers 80%, so your portion would be around $320. 
                      Would Tuesday or Thursday work better for you?
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-xs text-gray-400">Sent via SMS</span>
                      <span className="text-xs text-green-600 flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" />
                        Delivered
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1.5 text-gray-600">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Sounds like your staff</span>
                </div>
                <div className="flex items-center gap-1.5 text-gray-600">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Personalized context</span>
                </div>
              </div>
            </div>

            {/* HIPAA Compliance */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">HIPAA Compliant</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    End-to-end encryption, BAA included, SOC 2 Type II certified
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs bg-white px-2.5 py-1 rounded-full text-blue-700 font-medium shadow-sm">
                      BAA Included
                    </span>
                    <span className="text-xs bg-white px-2.5 py-1 rounded-full text-blue-700 font-medium shadow-sm">
                      SOC 2 Type II
                    </span>
                    <span className="text-xs bg-white px-2.5 py-1 rounded-full text-blue-700 font-medium shadow-sm">
                      256-bit Encryption
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Control Panel + Integrations */}
          <div className="space-y-6">
            {/* Approval Control Mock UI */}
            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 select-none">
              <div className="flex items-center gap-2 mb-4">
                <Eye className="w-5 h-5 text-primary" />
                <span className="font-semibold text-gray-900">You Approve Everything</span>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                {/* Control Panel Header */}
                <div className="px-4 py-3 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">Outbound Queue</span>
                  <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">3 pending</span>
                </div>
                
                {/* Message Queue Items */}
                <div className="divide-y divide-gray-50">
                  <div className="px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                        <span className="text-xs font-medium text-gray-600">JM</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">John Martinez</p>
                        <p className="text-xs text-gray-500">Crown follow-up</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="text-xs bg-green-100 text-green-700 px-3 py-1.5 rounded-lg font-medium hover:bg-green-200 transition-colors">
                        Approve
                      </button>
                      <button className="text-xs bg-gray-100 text-gray-600 px-3 py-1.5 rounded-lg font-medium hover:bg-gray-200 transition-colors">
                        Edit
                      </button>
                    </div>
                  </div>
                  <div className="px-4 py-3 flex items-center justify-between opacity-60">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                        <span className="text-xs font-medium text-gray-600">LP</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">Lisa Park</p>
                        <p className="text-xs text-gray-500">Insurance clarification</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-400">Approve</span>
                      <span className="text-xs text-gray-400">Edit</span>
                    </div>
                  </div>
                </div>

                {/* Auto-approve toggle */}
                <div className="px-4 py-3 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Settings className="w-4 h-4 text-gray-400" />
                    <span className="text-xs text-gray-600">Auto-approve trusted templates</span>
                  </div>
                  <div className="w-8 h-5 bg-primary rounded-full relative">
                    <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Integrations */}
            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 select-none">
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-5 h-5 text-primary" />
                <span className="font-semibold text-gray-900">Works with Your PMS</span>
              </div>
              
              <div className="grid grid-cols-3 gap-3">
                {[
                  { name: "Dentrix", color: "bg-blue-600" },
                  { name: "Eaglesoft", color: "bg-teal-600" },
                  { name: "Open Dental", color: "bg-orange-500" },
                  { name: "Curve", color: "bg-purple-600" },
                  { name: "Dolphin", color: "bg-cyan-600" },
                  { name: "Practice-Web", color: "bg-green-600" },
                ].map((pms) => (
                  <div 
                    key={pms.name}
                    className="bg-white rounded-lg px-3 py-2.5 text-center shadow-sm border border-gray-100"
                  >
                    <div className={`w-6 h-6 ${pms.color} rounded mx-auto mb-1.5 flex items-center justify-center`}>
                      <span className="text-white text-xs font-bold">{pms.name[0]}</span>
                    </div>
                    <span className="text-xs text-gray-700 font-medium">{pms.name}</span>
                  </div>
                ))}
              </div>
              
              <p className="text-xs text-gray-500 text-center mt-4">
                + 40 more integrations available
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
