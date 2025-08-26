import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Mail, Rss, MessageSquare, X, Bell } from "lucide-react";

interface SubscribeModalProps {
  open: boolean;
  onClose: () => void;
}

export function SubscribeModal({ open, onClose }: SubscribeModalProps) {
  const [email, setEmail] = useState("");
  const [subscribeToComponents, setSubscribeToComponents] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle subscription logic here
    console.log("Subscribing:", { email, subscribeToComponents });
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] p-0">
        <DialogHeader className="p-6 pb-4">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl font-semibold">Subscribe to updates</DialogTitle>
            <Button variant="ghost" size="sm" onClick={onClose} data-testid="button-close-modal">
              <X className="w-4 h-4" />
            </Button>
          </div>
        </DialogHeader>
        
        <div className="px-6 pb-6">
          <Tabs defaultValue="email" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="email" className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>Email</span>
              </TabsTrigger>
              <TabsTrigger value="rss" className="flex items-center space-x-2">
                <Rss className="w-4 h-4" />
                <span>RSS</span>
              </TabsTrigger>
              <TabsTrigger value="slack" className="flex items-center space-x-2">
                <MessageSquare className="w-4 h-4" />
                <span>Slack</span>
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="email" className="mt-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="email" className="text-sm font-medium mb-2 block">
                    Enter your email address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="e.g. hello@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full"
                    required
                    data-testid="input-email"
                  />
                </div>
                
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="components" 
                    checked={subscribeToComponents}
                    onCheckedChange={(checked) => setSubscribeToComponents(checked as boolean)}
                    data-testid="checkbox-components"
                  />
                  <Label htmlFor="components" className="text-sm">
                    Subscribe to specific components
                  </Label>
                </div>
                
                <div className="flex items-start space-x-2 p-3 bg-gray-50 rounded-lg">
                  <Bell className="w-4 h-4 mt-0.5 text-gray-600" />
                  <p className="text-sm text-gray-600">
                    You'll receive emails for new incidents, as well as updates to existing incidents.
                  </p>
                </div>
                
                <div className="flex justify-end">
                  <Button type="submit" className="bg-gray-900 text-white hover:bg-gray-800" data-testid="button-subscribe">
                    Subscribe
                  </Button>
                </div>
              </form>
            </TabsContent>
            
            <TabsContent value="rss" className="mt-6">
              <div className="text-center py-8">
                <Rss className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="font-medium mb-2">RSS Feed</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Stay updated with our RSS feed
                </p>
                <div className="bg-gray-100 p-3 rounded text-sm font-mono">
                  https://status.grunt.com/rss
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="slack" className="mt-6">
              <div className="text-center py-8">
                <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="font-medium mb-2">Slack Integration</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Get notifications directly in your Slack workspace
                </p>
                <Button variant="outline" data-testid="button-add-to-slack">
                  Add to Slack
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}