import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { CheckCircle, DollarSign } from "lucide-react";

interface Notification {
  id: number;
  name: string;
  location: string;
  treatment: string;
  value: string;
  timeAgo: string;
}

export function LiveNotificationFeed() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const notificationData: Notification[] = [
    {
      id: 1,
      name: "Sarah M.",
      location: "Dubai, UAE",
      treatment: "Dental Implant Consultation",
      value: "$2,500",
      timeAgo: "2 minutes ago"
    },
    {
      id: 2,
      name: "Ahmed K.",
      location: "Cairo, Egypt",
      treatment: "Teeth Whitening",
      value: "$299",
      timeAgo: "4 minutes ago"
    },
    {
      id: 3,
      name: "Lisa R.",
      location: "London, UK",
      treatment: "Crown Treatment",
      value: "$800",
      timeAgo: "6 minutes ago"
    },
    {
      id: 4,
      name: "Omar H.",
      location: "Riyadh, Saudi Arabia",
      treatment: "Emergency Appointment",
      value: "$450",
      timeAgo: "8 minutes ago"
    },
    {
      id: 5,
      name: "Maria S.",
      location: "Barcelona, Spain",
      treatment: "Dental Cleaning",
      value: "$120",
      timeAgo: "11 minutes ago"
    },
    {
      id: 6,
      name: "Hassan A.",
      location: "Abu Dhabi, UAE",
      treatment: "Orthodontic Consultation",
      value: "$1,200",
      timeAgo: "13 minutes ago"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      const newNotification = notificationData[currentIndex % notificationData.length];
      
      setNotifications(prev => {
        const updated = [newNotification, ...prev].slice(0, 4);
        return updated;
      });
      
      setCurrentIndex(prev => prev + 1);
    }, 3000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-sm">
      <div className="space-y-3">
        {notifications.map((notification, index) => (
          <Card 
            key={notification.id} 
            className={`p-4 bg-white shadow-xl border-l-4 border-l-green-500 transform transition-all duration-500 ${
              index === 0 ? 'animate-slide-in' : ''
            }`}
            style={{ 
              opacity: 1 - (index * 0.2),
              transform: `scale(${1 - (index * 0.05)})` 
            }}
          >
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0">
                <CheckCircle className="w-5 h-5 text-green-500" />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-semibold text-gray-900 truncate">
                    {notification.name}
                  </p>
                  <div className="flex items-center space-x-1 text-green-600">
                    <DollarSign className="w-3 h-3" />
                    <span className="text-xs font-semibold">{notification.value}</span>
                  </div>
                </div>
                
                <p className="text-xs text-gray-600 mb-1">
                  Booked: {notification.treatment}
                </p>
                
                <div className="flex items-center justify-between">
                  <p className="text-xs text-gray-500">{notification.location}</p>
                  <p className="text-xs text-gray-400">{notification.timeAgo}</p>
                </div>
              </div>
            </div>
          </Card>
        ))}
        
        {notifications.length > 0 && (
          <div className="text-center">
            <div className="inline-flex items-center space-x-2 bg-green-500 text-white px-3 py-1 rounded-full text-xs">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              <span>Live Bookings</span>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes slide-in {
          from {
            opacity: 0;
            transform: translateX(100%) scale(0.8);
          }
          to {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }
        .animate-slide-in {
          animation: slide-in 0.5s ease-out;
        }
      `}</style>
    </div>
  );
}