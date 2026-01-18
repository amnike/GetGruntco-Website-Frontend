import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Loader2, CheckCircle, Eye, EyeOff, MessageSquare, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

export default function RealEstateSignup() {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [dashboardUrl, setDashboardUrl] = useState("");
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    businessName: "",
    phoneNumber: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (formData.firstName.length < 2) {
      newErrors.firstName = "First name must be at least 2 characters";
    }
    if (formData.lastName.length < 2) {
      newErrors.lastName = "Last name must be at least 2 characters";
    }
    if (!formData.email.includes("@")) {
      newErrors.email = "Please enter a valid email address";
    }
    if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }
    if (formData.businessName.length < 2) {
      newErrors.businessName = "Business name must be at least 2 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const response = await fetch("https://app.trygrunt.co/api/auth/register/real-estate-trial", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          password: formData.password,
          businessName: formData.businessName,
          ...(formData.phoneNumber && { phoneNumber: formData.phoneNumber }),
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        const redirectUrl = data.data.autoLoginUrl || data.data.dashboardUrl || "https://app.trygrunt.co/dashboard";
        setDashboardUrl(redirectUrl);
        setIsSuccess(true);
        
        toast({
          title: "Account created!",
          description: "Your 30-day free trial is ready. Redirecting to your dashboard...",
        });
        
        setTimeout(() => {
          window.location.href = redirectUrl;
        }, 2000);
      } else if (data.code === "EMAIL_EXISTS") {
        setErrors({ email: "An account with this email already exists." });
        toast({
          title: "Email already registered",
          description: "Please log in to your existing account.",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Registration failed",
          description: data.message || "Something went wrong. Please try again.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Connection error",
        description: "Unable to connect. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-3">You're all set!</h1>
            <p className="text-gray-600 mb-8">Your 30-day free trial is ready. Redirecting you to your dashboard...</p>
            <Button
              onClick={() => window.location.href = dashboardUrl}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg font-semibold"
            >
              Go to Dashboard Now
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex min-h-screen">
        {/* Left side - Form */}
        <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-20 xl:px-24 py-12">
          <div className="mx-auto w-full max-w-sm lg:max-w-md">
            <Link href="/real-estate" className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700 mb-8">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Real Estate
            </Link>
            
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                <MessageSquare className="text-white w-5 h-5" />
              </div>
              <div>
                <span className="text-xl font-bold text-gray-900">Grunt AI</span>
                <span className="text-sm text-gray-500 ml-2">for Real Estate</span>
              </div>
            </div>

            <h1 className="text-3xl font-bold text-gray-900 mb-2">Start your free trial</h1>
            <p className="text-gray-600 mb-8">30 days free. No credit card required. Cancel anytime.</p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange("firstName", e.target.value)}
                    placeholder="John"
                    className={`py-6 ${errors.firstName ? "border-red-500" : ""}`}
                  />
                  {errors.firstName && (
                    <p className="text-xs text-red-500">{errors.firstName}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange("lastName", e.target.value)}
                    placeholder="Smith"
                    className={`py-6 ${errors.lastName ? "border-red-500" : ""}`}
                  />
                  {errors.lastName && (
                    <p className="text-xs text-red-500">{errors.lastName}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Work Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  placeholder="john@smithrealty.com"
                  className={`py-6 ${errors.email ? "border-red-500" : ""}`}
                />
                {errors.email && (
                  <p className="text-xs text-red-500">{errors.email}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(e) => handleInputChange("password", e.target.value)}
                    placeholder="Min. 8 characters"
                    className={`py-6 pr-12 ${errors.password ? "border-red-500" : ""}`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-xs text-red-500">{errors.password}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="businessName">Brokerage / Business Name</Label>
                <Input
                  id="businessName"
                  value={formData.businessName}
                  onChange={(e) => handleInputChange("businessName", e.target.value)}
                  placeholder="Smith Realty"
                  className={`py-6 ${errors.businessName ? "border-red-500" : ""}`}
                />
                {errors.businessName && (
                  <p className="text-xs text-red-500">{errors.businessName}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="phoneNumber">Phone Number (optional)</Label>
                <Input
                  id="phoneNumber"
                  type="tel"
                  value={formData.phoneNumber}
                  onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
                  placeholder="(555) 123-4567"
                  className="py-6"
                />
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg font-semibold mt-6"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Creating your account...
                  </>
                ) : (
                  "Start Free Trial"
                )}
              </Button>

              <p className="text-sm text-center text-gray-500 mt-4">
                Already have an account?{" "}
                <a
                  href="https://app.trygrunt.co/login"
                  className="text-blue-600 font-medium hover:underline"
                >
                  Log in here
                </a>
              </p>
            </form>
          </div>
        </div>

        {/* Right side - Benefits */}
        <div className="hidden lg:flex lg:flex-1 bg-gray-900 text-white flex-col justify-center px-12 xl:px-20">
          <div className="max-w-lg">
            <h2 className="text-3xl font-bold mb-6">Close more deals with verified leads</h2>
            <p className="text-gray-400 text-lg mb-10">Join hundreds of agents using Grunt AI to filter tire-kickers and focus on serious buyers.</p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Verify lead identity instantly</h3>
                  <p className="text-gray-400 text-sm">Know who's real before you waste time on callbacks</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Get documents signed in minutes</h3>
                  <p className="text-gray-400 text-sm">Buyer agreements collected automatically via chat</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Book showings on autopilot</h3>
                  <p className="text-gray-400 text-sm">Leads schedule directly into your calendar</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">24/7 lead response</h3>
                  <p className="text-gray-400 text-sm">Never miss a lead, even at 2am</p>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-800">
              <p className="text-gray-500 text-sm mb-4">Trusted by agents at</p>
              <div className="flex items-center gap-6 text-gray-400">
                <span className="font-semibold">Keller Williams</span>
                <span className="font-semibold">RE/MAX</span>
                <span className="font-semibold">Coldwell Banker</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
