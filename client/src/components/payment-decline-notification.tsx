import { AlertTriangle, XCircle, CreditCard, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";

interface PaymentDeclineNotificationProps {
  onUpdatePayment?: () => void;
  onDismiss?: () => void;
  variant?: "banner" | "modal" | "inline";
}

export function PaymentDeclineNotification({ 
  onUpdatePayment,
  onDismiss,
  variant = "banner"
}: PaymentDeclineNotificationProps) {
  
  if (variant === "banner") {
    return (
      <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6" data-testid="payment-decline-banner">
        <div className="flex items-start">
          <XCircle className="w-5 h-5 text-red-500 mt-0.5 mr-3 flex-shrink-0" />
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-1">
              <h3 className="text-sm font-semibold text-red-800">
                Payment Declined • All Services Stopped
              </h3>
              <Badge variant="destructive" className="text-xs">
                Service Interrupted
              </Badge>
            </div>
            <p className="text-sm text-red-700 mb-3">
              Your payment method was declined and all Grunt services have been temporarily suspended. 
              Update your payment method immediately to restore full service access.
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
              <Button 
                onClick={onUpdatePayment}
                className="bg-red-600 hover:bg-red-700 text-white text-sm"
                data-testid="button-update-payment"
              >
                <CreditCard className="w-4 h-4 mr-2" />
                Update Payment Method
              </Button>
              <Link to="/status">
                <Button variant="outline" className="text-sm" data-testid="link-view-status">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View Service Status
                </Button>
              </Link>
            </div>
          </div>
          {onDismiss && (
            <button 
              onClick={onDismiss}
              className="text-red-500 hover:text-red-700 ml-4"
              data-testid="button-dismiss-notification"
            >
              <XCircle className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    );
  }

  if (variant === "modal") {
    return (
      <Card className="max-w-md mx-auto border-red-200 bg-red-50" data-testid="payment-decline-modal">
        <CardHeader className="pb-3">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-red-100 rounded-full">
              <XCircle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <CardTitle className="text-lg text-red-900">Payment Declined</CardTitle>
              <CardDescription className="text-red-700">
                All services have been suspended
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="bg-white rounded-lg p-4 border border-red-200">
              <div className="flex items-center space-x-2 mb-2">
                <AlertTriangle className="w-4 h-4 text-red-500" />
                <span className="font-medium text-red-900 text-sm">Service Status</span>
              </div>
              <ul className="text-sm text-red-700 space-y-1">
                <li>• WhatsApp messaging: Disabled</li>
                <li>• AI conversations: Suspended</li>
                <li>• Dashboard access: Limited</li>
                <li>• API endpoints: Restricted</li>
              </ul>
            </div>
            
            <p className="text-sm text-red-700">
              Update your payment method to immediately restore all Grunt services and prevent data loss.
            </p>
            
            <div className="flex flex-col space-y-2">
              <Button 
                onClick={onUpdatePayment}
                className="bg-red-600 hover:bg-red-700 w-full"
                data-testid="button-update-payment-modal"
              >
                <CreditCard className="w-4 h-4 mr-2" />
                Update Payment Method
              </Button>
              <Link to="/status">
                <Button variant="outline" className="w-full" data-testid="link-view-status-modal">
                  View Detailed Service Status
                </Button>
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Inline variant
  return (
    <div className="bg-red-50 rounded-lg border border-red-200 p-4" data-testid="payment-decline-inline">
      <div className="flex items-start space-x-3">
        <XCircle className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
        <div className="flex-1">
          <h4 className="font-medium text-red-900 mb-1">
            Payment method declined - Service suspended
          </h4>
          <p className="text-sm text-red-700 mb-3">
            All Grunt services are currently stopped due to payment failure. 
            Please update your payment information to restore access.
          </p>
          <div className="flex items-center space-x-3">
            <Button 
              onClick={onUpdatePayment}
              size="sm"
              className="bg-red-600 hover:bg-red-700"
              data-testid="button-update-payment-inline"
            >
              Update Payment
            </Button>
            <Link to="/status">
              <Button variant="outline" size="sm" data-testid="link-view-status-inline">
                Service Status
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PaymentDeclineNotification;