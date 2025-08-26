import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Calendar, ChevronLeft, ChevronRight, Clock, AlertTriangle, CheckCircle, XCircle, Activity } from "lucide-react";
import { format, subDays, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isSameMonth, addMonths, subMonths } from "date-fns";
import { Navbar } from "@/components/navbar-general";
import { SubscribeModal } from "@/components/subscribe-modal";

// Mock data for the last 1.5 years of service
const generateStatusData = () => {
  const today = new Date();
  const startDate = subDays(today, 547); // ~1.5 years ago

  // Generate realistic incidents
  const incidents = [
    {
      id: "inc-001",
      title: "WhatsApp API Rate Limiting",
      description: "Some customers experiencing delays in message delivery due to WhatsApp API rate limits during peak hours.",
      status: "resolved",
      impact: "minor",
      component: "whatsapp",
      startedAt: subDays(today, 3),
      resolvedAt: subDays(today, 3),
      duration: 45, // minutes
    },
    {
      id: "inc-002", 
      title: "Payment Processing Delayed",
      description: "Payment webhook processing experiencing intermittent delays affecting subscription renewals.",
      status: "resolved",
      impact: "major",
      component: "payments",
      startedAt: subDays(today, 12),
      resolvedAt: subDays(today, 12),
      duration: 127, // minutes
    },
    {
      id: "inc-003",
      title: "Dashboard Login Issues",
      description: "Users unable to access dashboard due to authentication service disruption.",
      status: "resolved", 
      impact: "major",
      component: "dashboard",
      startedAt: subDays(today, 28),
      resolvedAt: subDays(today, 28),
      duration: 78, // minutes
    },
    {
      id: "inc-004",
      title: "API Response Timeouts",
      description: "Elevated API response times and occasional timeouts affecting message delivery.",
      status: "resolved",
      impact: "minor",
      component: "api",
      startedAt: subDays(today, 45),
      resolvedAt: subDays(today, 44),
      duration: 340, // minutes
    },
    {
      id: "inc-005",
      title: "Third-party Integration Outage",
      description: "CRM integration services experiencing connectivity issues affecting lead synchronization.",
      status: "resolved",
      impact: "minor",
      component: "integrations",
      startedAt: subDays(today, 67),
      resolvedAt: subDays(today, 67),
      duration: 156, // minutes
    },
    {
      id: "inc-006",
      title: "Database Maintenance Window",
      description: "Scheduled database maintenance causing temporary service interruption.",
      status: "resolved",
      impact: "major",
      component: "api",
      startedAt: subDays(today, 89),
      resolvedAt: subDays(today, 89),
      duration: 95, // minutes
    },
    {
      id: "inc-007",
      title: "WhatsApp Business API Disruption",
      description: "Meta WhatsApp Business API experiencing global service disruption affecting all messaging platforms.",
      status: "resolved",
      impact: "critical",
      component: "whatsapp",
      startedAt: subDays(today, 134),
      resolvedAt: subDays(today, 134),
      duration: 267, // minutes
    },
    {
      id: "inc-008",
      title: "Payment Gateway Issues",
      description: "Stripe payment processing experiencing intermittent failures for subscription management.",
      status: "resolved",
      impact: "major",
      component: "payments", 
      startedAt: subDays(today, 178),
      resolvedAt: subDays(today, 178),
      duration: 203, // minutes
    },
    {
      id: "inc-009",
      title: "Server Migration",
      description: "Planned server infrastructure migration to improve performance and reliability.",
      status: "resolved",
      impact: "major",
      component: "api",
      startedAt: subDays(today, 234),
      resolvedAt: subDays(today, 234),
      duration: 145, // minutes
    },
    {
      id: "inc-010",
      title: "SSL Certificate Renewal",
      description: "SSL certificate renewal causing temporary connection issues for some users.",
      status: "resolved",
      impact: "minor",
      component: "dashboard",
      startedAt: subDays(today, 312),
      resolvedAt: subDays(today, 312),
      duration: 23, // minutes
    },
    {
      id: "inc-011",
      title: "AI Model Update Deployment",
      description: "Deploying improved AI conversation models causing temporary response delays.",
      status: "resolved",
      impact: "minor",
      component: "api",
      startedAt: subDays(today, 389),
      resolvedAt: subDays(today, 389),
      duration: 67, // minutes
    },
    {
      id: "inc-012",
      title: "Network Infrastructure Upgrade",
      description: "Upgrading network infrastructure to support increased traffic and improve reliability.",
      status: "resolved",
      impact: "major",
      component: "api",
      startedAt: subDays(today, 456),
      resolvedAt: subDays(today, 456),
      duration: 189, // minutes
    },
  ];

  // Generate uptime data for components
  const components = [
    {
      name: "WhatsApp Integration",
      key: "whatsapp",
      uptime: 99.87,
      incidents: incidents.filter(i => i.component === "whatsapp"),
    },
    {
      name: "API Services",
      key: "api", 
      uptime: 99.92,
      incidents: incidents.filter(i => i.component === "api"),
    },
    {
      name: "Dashboard",
      key: "dashboard",
      uptime: 99.94,
      incidents: incidents.filter(i => i.component === "dashboard"),
    },
    {
      name: "Payment Processing",
      key: "payments",
      uptime: 99.89,
      incidents: incidents.filter(i => i.component === "payments"),
    },
    {
      name: "Third-party Integrations",
      key: "integrations",
      uptime: 99.96,
      incidents: incidents.filter(i => i.component === "integrations"),
    },
  ];

  return { incidents, components };
};

const getStatusColor = (impact: string) => {
  switch (impact) {
    case "critical": return "bg-red-500";
    case "major": return "bg-orange-500";
    case "minor": return "bg-yellow-500";
    default: return "bg-green-500";
  }
};

const getStatusIcon = (impact: string) => {
  switch (impact) {
    case "critical": return <XCircle className="w-4 h-4" />;
    case "major": return <AlertTriangle className="w-4 h-4" />;
    case "minor": return <Clock className="w-4 h-4" />;
    default: return <CheckCircle className="w-4 h-4" />;
  }
};

const generateUptimeData = (incidents: any[], days: number) => {
  const data = [];
  const today = new Date();
  
  for (let i = days - 1; i >= 0; i--) {
    const date = subDays(today, i);
    const dayIncidents = incidents.filter(incident => 
      isSameDay(new Date(incident.startedAt), date)
    );
    
    let status = "operational";
    if (dayIncidents.some(i => i.impact === "critical")) {
      status = "critical";
    } else if (dayIncidents.some(i => i.impact === "major")) {
      status = "major";
    } else if (dayIncidents.some(i => i.impact === "minor")) {
      status = "minor";
    }
    
    data.push({ date, status, incidents: dayIncidents });
  }
  
  return data;
};

export default function StatusPage() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showHistory, setShowHistory] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [showSubscribeModal, setShowSubscribeModal] = useState(false);
  
  const { incidents, components } = generateStatusData();
  const recentIncidents = incidents.filter(i => 
    new Date(i.startedAt) > subDays(new Date(), 30)
  ).sort((a, b) => new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime());

  const uptimeData = generateUptimeData(incidents, 90);
  
  useEffect(() => {
    document.title = "Grunt Status - Service Status and Uptime";
  }, []);

  const getCurrentStatus = () => {
    const activeIncidents = incidents.filter(i => i.status !== "resolved");
    if (activeIncidents.length === 0) {
      return {
        status: "operational",
        message: "All systems operational",
        description: "We're not aware of any issues affecting our systems."
      };
    }
    
    const criticalIncidents = activeIncidents.filter(i => i.impact === "critical");
    const majorIncidents = activeIncidents.filter(i => i.impact === "major");
    
    if (criticalIncidents.length > 0) {
      return {
        status: "critical",
        message: "Major service disruption",
        description: "We are experiencing significant issues affecting multiple services."
      };
    } else if (majorIncidents.length > 0) {
      return {
        status: "major", 
        message: "Partial service disruption",
        description: "Some services are experiencing issues. We are working to resolve them."
      };
    } else {
      return {
        status: "minor",
        message: "Minor service issues",
        description: "We are experiencing minor issues with some services."
      };
    }
  };

  const currentStatus = getCurrentStatus();

  const renderCalendarView = () => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(currentMonth);
    const days = eachDayOfInterval({ start: monthStart, end: monthEnd });
    
    return (
      <div className="bg-white rounded-lg shadow-lg border p-8">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl font-bold text-gray-900">
            {format(currentMonth, "MMMM yyyy")}
          </h3>
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
              data-testid="button-previous-month"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
              disabled={addMonths(currentMonth, 1) > new Date()}
              data-testid="button-next-month"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
        
        <div className="grid grid-cols-7 gap-2 mb-4">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="text-center text-sm font-medium text-gray-500 p-2">
              {day}
            </div>
          ))}
        </div>
        
        <div className="grid grid-cols-7 gap-2">
          {days.map(day => {
            const dayIncidents = incidents.filter(incident => 
              isSameDay(new Date(incident.startedAt), day)
            );
            
            let statusColor = "bg-green-500";
            if (dayIncidents.some(i => i.impact === "critical")) {
              statusColor = "bg-red-500";
            } else if (dayIncidents.some(i => i.impact === "major")) {
              statusColor = "bg-orange-500";
            } else if (dayIncidents.some(i => i.impact === "minor")) {
              statusColor = "bg-yellow-500";
            }
            
            return (
              <button
                key={day.toISOString()}
                onClick={() => setSelectedDate(day)}
                className={`aspect-square p-2 text-sm rounded-lg border transition-colors
                  ${isSameDay(day, selectedDate) ? 'bg-blue-100 border-blue-500' : 'hover:bg-gray-50'}
                  ${!isSameMonth(day, currentMonth) ? 'text-gray-400' : 'text-gray-900'}
                `}
                data-testid={`calendar-day-${format(day, 'yyyy-MM-dd')}`}
              >
                <div className="flex flex-col items-center space-y-1">
                  <span>{format(day, 'd')}</span>
                  <div className={`w-2 h-2 rounded-full ${statusColor}`}></div>
                </div>
              </button>
            );
          })}
        </div>
        
        <div className="mt-6 flex items-center space-x-6 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span>Operational</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <span>Minor Issues</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-orange-500"></div>
            <span>Major Issues</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <span>Critical Issues</span>
          </div>
        </div>
      </div>
    );
  };

  const renderSelectedDateIncidents = () => {
    const selectedDateIncidents = incidents.filter(incident => 
      isSameDay(new Date(incident.startedAt), selectedDate)
    );
    
    if (selectedDateIncidents.length === 0) {
      return (
        <div className="bg-white rounded-lg shadow-lg border p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            {format(selectedDate, "MMMM d, yyyy")}
          </h3>
          <div className="flex flex-col items-center text-center space-y-4">
            <CheckCircle className="w-12 h-12 text-green-600" />
            <div>
              <h4 className="text-lg font-medium text-green-700 mb-1">Perfect Day!</h4>
              <p className="text-green-600">No incidents reported on this date</p>
            </div>
          </div>
        </div>
      );
    }
    
    return (
      <div className="bg-white rounded-lg shadow-lg border p-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-6">
          {format(selectedDate, "MMMM d, yyyy")}
        </h3>
        <div className="space-y-6">
          {selectedDateIncidents.map(incident => (
            <div key={incident.id} className="border-l-4 border-orange-500 pl-6 py-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    {getStatusIcon(incident.impact)}
                    <h4 className="font-medium">{incident.title}</h4>
                    <Badge variant={incident.impact === "critical" ? "destructive" : 
                                   incident.impact === "major" ? "secondary" : "outline"}>
                      {incident.impact}
                    </Badge>
                  </div>
                  <p className="text-gray-600 text-sm mb-2">{incident.description}</p>
                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    <span>Started: {format(new Date(incident.startedAt), "HH:mm")}</span>
                    {incident.resolvedAt && (
                      <span>Resolved: {format(new Date(incident.resolvedAt), "HH:mm")}</span>
                    )}
                    <span>Duration: {incident.duration}m</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  if (showHistory) {
    return (
      <div className="min-h-screen bg-white">
        <div className="border-b bg-white sticky top-0 z-10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold">Grunt</h1>
              <Button 
                onClick={() => setShowSubscribeModal(true)}
                variant="outline"
                className="bg-gray-100 hover:bg-gray-200 text-gray-800"
                data-testid="button-subscribe-updates"
              >
                Subscribe to updates
              </Button>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Breadcrumb */}
          <div className="mb-8">
            <div className="flex items-center text-sm text-gray-500 mb-4">
              <button 
                onClick={() => setShowHistory(false)}
                className="text-gray-500 hover:text-gray-700"
                data-testid="button-back-to-status"
              >
                Grunt
              </button>
              <span className="mx-2">/</span>
              <span>History</span>
            </div>
          </div>

          {/* History Navigation */}
          <div className="mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 sm:mb-0">History</h2>
              <div className="flex items-center space-x-2 text-gray-600">
                <Button variant="ghost" size="sm">
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <span className="text-sm">{format(subMonths(new Date(), 3), "MMM yyyy")} - {format(new Date(), "MMM yyyy")}</span>
                <Button variant="ghost" size="sm">
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Timeline View */}
          <div className="space-y-8">
            {/* Current Month */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-6">{format(new Date(), "MMMM")}</h3>
              <div className="space-y-4">
                {recentIncidents.slice(0, 3).map((incident, index) => {
                  const dayOfMonth = format(new Date(incident.startedAt), "d");
                  const dayName = format(new Date(incident.startedAt), "EEE");
                  const time = format(new Date(incident.startedAt), "h:mm a");
                  
                  return (
                    <div key={incident.id} className="flex items-start space-x-4 py-4">
                      <div className="flex-shrink-0 text-right w-16">
                        <div className="text-2xl font-bold text-gray-900">{dayOfMonth}</div>
                        <div className="text-xs text-gray-500 uppercase">{dayName}</div>
                      </div>
                      <div className={`w-1 h-16 rounded-full ${
                        incident.impact === "critical" ? "bg-red-500" :
                        incident.impact === "major" ? "bg-orange-500" :
                        "bg-yellow-500"
                      }`} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-medium text-gray-900 mb-1">{incident.title}</h4>
                            {incident.status === "resolved" ? (
                              <p className="text-sm text-gray-500 mb-2">This incident has been resolved.</p>
                            ) : (
                              <p className="text-sm text-gray-600 mb-2">{incident.description}</p>
                            )}
                          </div>
                          <span className="text-sm text-gray-500 ml-4">{time}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Previous Months */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-6">{format(subMonths(new Date(), 1), "MMMM")}</h3>
              <div className="space-y-4">
                {incidents.slice(3, 8).map((incident, index) => {
                  const dayOfMonth = format(new Date(incident.startedAt), "d");
                  const dayName = format(new Date(incident.startedAt), "EEE");
                  const time = format(new Date(incident.startedAt), "h:mm a");
                  
                  return (
                    <div key={incident.id} className="flex items-start space-x-4 py-4">
                      <div className="flex-shrink-0 text-right w-16">
                        <div className="text-2xl font-bold text-gray-900">{dayOfMonth}</div>
                        <div className="text-xs text-gray-500 uppercase">{dayName}</div>
                      </div>
                      <div className={`w-1 h-16 rounded-full ${
                        incident.impact === "critical" ? "bg-red-500" :
                        incident.impact === "major" ? "bg-orange-500" :
                        "bg-yellow-500"
                      }`} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-medium text-gray-900 mb-1">{incident.title}</h4>
                            <p className="text-sm text-gray-500 mb-2">This incident has been resolved.</p>
                          </div>
                          <span className="text-sm text-gray-500 ml-4">{time}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <SubscribeModal open={showSubscribeModal} onClose={() => setShowSubscribeModal(false)} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Grunt</h1>
          <p className="text-xl text-gray-600 mb-6">Service status and uptime monitoring</p>
          <Button 
            onClick={() => setShowSubscribeModal(true)}
            variant="outline"
            className="bg-white hover:bg-gray-50"
            data-testid="button-subscribe-updates"
          >
            Subscribe to updates
          </Button>
        </div>

        {/* Current Status */}
        <div className={`mb-12 rounded-lg border-2 p-6 ${
          currentStatus.status === "operational" 
            ? "bg-green-50 border-green-300" 
            : currentStatus.status === "critical" 
            ? "bg-red-50 border-red-300" 
            : currentStatus.status === "major" 
            ? "bg-orange-50 border-orange-300" 
            : "bg-yellow-50 border-yellow-300"
        }`}>
          <div className="flex items-center space-x-3">
            {currentStatus.status === "operational" ? (
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
            ) : currentStatus.status === "critical" ? (
              <XCircle className="w-6 h-6 text-red-600 flex-shrink-0" />
            ) : currentStatus.status === "major" ? (
              <AlertTriangle className="w-6 h-6 text-orange-600 flex-shrink-0" />
            ) : (
              <Clock className="w-6 h-6 text-yellow-600 flex-shrink-0" />
            )}
            <div>
              <h2 className={`text-lg font-semibold mb-1 ${
                currentStatus.status === "operational" ? "text-green-800" : "text-gray-900"
              }`}>
                {currentStatus.message}
              </h2>
              <p className={`text-sm ${
                currentStatus.status === "operational" ? "text-green-700" : "text-gray-600"
              }`}>
                {currentStatus.description}
              </p>
            </div>
          </div>
        </div>

        {/* System Status */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">System Status</h3>
            <div className="text-gray-500">Last 90 days uptime monitoring</div>
          </div>
          
          <Card className="shadow-lg">
            <CardContent className="py-8 px-8">
              {components.map((component, index) => (
                <div key={component.key}>
                  <div className="flex items-center justify-between py-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-2">
                          <Activity className="w-4 h-4 text-gray-400" />
                          <span className="font-medium">{component.name}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span className="text-sm text-green-600">{component.uptime}% uptime</span>
                        </div>
                      </div>
                      
                      {/* Uptime bars */}
                      <div className="mt-3 flex space-x-1">
                        {uptimeData.map((day, dayIndex) => {
                          const hasIncident = day.incidents.some(i => i.component === component.key);
                          return (
                            <div
                              key={dayIndex}
                              className={`h-8 w-1 rounded-full ${
                                hasIncident ? getStatusColor(day.status) : "bg-green-500"
                              }`}
                              title={format(day.date, "MMM d, yyyy")}
                              data-testid={`uptime-bar-${component.key}-${dayIndex}`}
                            />
                          );
                        })}
                      </div>
                    </div>
                  </div>
                  {index < components.length - 1 && <Separator />}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* View History Button */}
        <div className="flex justify-center mb-12">
          <Button 
            onClick={() => setShowHistory(true)}
            className="flex items-center space-x-2 bg-primary hover:bg-primary-dark text-white px-8 py-3 text-lg"
            data-testid="button-view-history"
          >
            <Calendar className="w-5 h-5" />
            <span>View History</span>
          </Button>
        </div>

        {/* Recent Incidents */}
        {recentIncidents.length > 0 && (
          <div>
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Recent Incidents</h3>
              <p className="text-gray-500">Last 30 days incident history</p>
            </div>
            <div className="space-y-6">
              {recentIncidents.map(incident => (
                <Card key={incident.id} className="shadow-lg">
                  <CardContent className="py-6 px-8">
                    <div className="flex items-start space-x-4">
                      <div className={`w-3 h-3 rounded-full mt-2 ${getStatusColor(incident.impact)}`} />
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h4 className="font-medium">{incident.title}</h4>
                          <Badge variant={incident.impact === "critical" ? "destructive" : 
                                         incident.impact === "major" ? "secondary" : "outline"}>
                            {incident.impact}
                          </Badge>
                          <Badge variant="outline">{incident.component}</Badge>
                        </div>
                        <p className="text-gray-600 text-sm mb-3">{incident.description}</p>
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <span>{format(new Date(incident.startedAt), "MMM d, yyyy 'at' HH:mm")}</span>
                          {incident.resolvedAt && (
                            <>
                              <span>•</span>
                              <span>Resolved in {incident.duration} minutes</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        <SubscribeModal open={showSubscribeModal} onClose={() => setShowSubscribeModal(false)} />

        {/* Footer */}
        <div className="mt-16 pt-8 border-t text-center">
          <div className="max-w-2xl mx-auto">
            <p className="text-gray-600 font-medium mb-2">Powered by Grunt Status</p>
            <p className="text-sm text-gray-500 leading-relaxed">
              Availability metrics are reported at an aggregate level across all tiers, models and API features. 
              Individual customer availability may vary depending on their subscription tier and specific model and API features in use.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}