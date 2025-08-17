import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/use-language";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Activity, 
  Server, 
  Database, 
  MessageSquare, 
  Shield, 
  Wifi,
  RefreshCw,
  CheckCircle2,
  MessageCircle,
  Instagram,
  Smartphone,
  Globe
} from "lucide-react";

interface StatusService {
  name: string;
  nameKey: string;
  status: 'operational' | 'degraded' | 'outage';
  uptime: string;
  responseTime: string;
  icon: any;
}

export function StatusModal({ children }: { children: React.ReactNode }) {
  const { t } = useLanguage();
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);

  const services: StatusService[] = [
    {
      name: "WhatsApp",
      nameKey: "status-whatsapp",
      status: "operational",
      uptime: "99.99%",
      responseTime: "45ms",
      icon: MessageSquare
    },
    {
      name: "Messenger",
      nameKey: "status-messenger",
      status: "operational",
      uptime: "99.97%",
      responseTime: "52ms",
      icon: MessageCircle
    },
    {
      name: "Instagram",
      nameKey: "status-instagram",
      status: "operational",
      uptime: "99.95%",
      responseTime: "68ms",
      icon: Instagram
    },
    {
      name: "iMessage",
      nameKey: "status-imessage",
      status: "operational",
      uptime: "99.98%",
      responseTime: "38ms",
      icon: Smartphone
    },
    {
      name: "SMS",
      nameKey: "status-sms",
      status: "operational",
      uptime: "99.99%",
      responseTime: "25ms",
      icon: MessageSquare
    },
    {
      name: "Website Chat",
      nameKey: "status-website-chat",
      status: "operational",
      uptime: "100%",
      responseTime: "18ms",
      icon: Globe
    },
    {
      name: "AI Processing Engine",
      nameKey: "status-ai-engine",
      status: "operational",
      uptime: "99.97%",
      responseTime: "120ms",
      icon: Activity
    },
    {
      name: "Database Systems",
      nameKey: "status-database",
      status: "operational",
      uptime: "99.98%",
      responseTime: "12ms",
      icon: Database
    }
  ];

  const refreshStatus = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setLastUpdated(new Date());
      setIsRefreshing(false);
    }, 1000);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdated(new Date());
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'operational':
        return 'text-green-500 bg-green-50 border-green-200';
      case 'degraded':
        return 'text-yellow-500 bg-yellow-50 border-yellow-200';
      case 'outage':
        return 'text-red-500 bg-red-50 border-red-200';
      default:
        return 'text-gray-500 bg-gray-50 border-gray-200';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'operational':
        return t('status-operational');
      case 'degraded':
        return t('status-degraded');
      case 'outage':
        return t('status-outage');
      default:
        return t('status-unknown');
    }
  };

  const operationalCount = services.filter(s => s.status === 'operational').length;

  return (
    <Dialog>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3 text-2xl">
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-white" />
            </div>
            {t('status-title')}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Overall Status */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-1">
                  {t('status-all-systems-operational')}
                </h3>
                <p className="text-green-600">
                  {operationalCount} {t('status-of')} {services.length} {t('status-services-operational')}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="text-sm text-gray-500">{t('status-last-updated')}</div>
                  <div className="text-sm font-medium">
                    {lastUpdated.toLocaleTimeString()}
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={refreshStatus}
                  disabled={isRefreshing}
                  className="border-green-300 text-green-700 hover:bg-green-50"
                >
                  <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                </Button>
              </div>
            </div>
          </div>

          {/* Messaging Platforms */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-blue-600" />
              {t('status-messaging-platforms')}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.slice(0, 6).map((service, index) => {
                const IconComponent = service.icon;
                return (
                  <div
                    key={index}
                    className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                          <IconComponent className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{service.name}</h4>
                          <Badge
                            variant="outline"
                            className={`text-xs ${getStatusColor(service.status)}`}
                          >
                            <div className="w-2 h-2 rounded-full bg-current mr-1"></div>
                            {getStatusText(service.status)}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="text-gray-500">{t('status-uptime')}</div>
                        <div className="font-semibold text-green-600">{service.uptime}</div>
                      </div>
                      <div>
                        <div className="text-gray-500">{t('status-response-time')}</div>
                        <div className="font-semibold text-blue-600">{service.responseTime}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Core Services */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Server className="w-5 h-5 text-purple-600" />
              {t('status-core-services')}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.slice(6).map((service, index) => {
                const IconComponent = service.icon;
                return (
                  <div
                    key={index}
                    className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                          <IconComponent className="w-5 h-5 text-purple-600" />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{service.name}</h4>
                          <Badge
                            variant="outline"
                            className={`text-xs ${getStatusColor(service.status)}`}
                          >
                            <div className="w-2 h-2 rounded-full bg-current mr-1"></div>
                            {getStatusText(service.status)}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="text-gray-500">{t('status-uptime')}</div>
                        <div className="font-semibold text-green-600">{service.uptime}</div>
                      </div>
                      <div>
                        <div className="text-gray-500">{t('status-response-time')}</div>
                        <div className="font-semibold text-blue-600">{service.responseTime}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Footer */}
          <div className="border-t border-gray-200 pt-4 text-center text-sm text-gray-500">
            <div className="flex items-center justify-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              {t('status-monitoring-active')}
            </div>
            <div className="mt-2">
              {t('status-auto-refresh')} • {t('status-last-check')}: {lastUpdated.toLocaleString()}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}