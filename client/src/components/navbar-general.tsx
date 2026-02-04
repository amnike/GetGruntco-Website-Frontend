import { Button } from "@/components/ui/button";
import { MessageSquare, ChevronDown, Menu, X, Users, Megaphone, Eye, Cog, Lightbulb, Wrench, BookOpen } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useState } from "react";

interface NavbarProps {
  onScrollToDemo?: () => void;
  onScrollToPricing?: () => void;
  onScrollToIntegrations?: () => void;
}

export function Navbar({ onScrollToDemo, onScrollToPricing, onScrollToIntegrations }: NavbarProps) {
  const [location] = useLocation();
  const [isSalesDropdownOpen, setIsSalesDropdownOpen] = useState(false);
  const [isMarketingDropdownOpen, setIsMarketingDropdownOpen] = useState(false);
  const [isResourcesDropdownOpen, setIsResourcesDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileSalesExpanded, setMobileSalesExpanded] = useState(false);
  const [mobileMarketingExpanded, setMobileMarketingExpanded] = useState(false);
  const [mobileResourcesExpanded, setMobileResourcesExpanded] = useState(false);

  const handleDemoClick = () => {
    if (location === '/') {
      onScrollToDemo?.();
    } else {
      window.location.href = '/#demo-section';
    }
  };

  return (
    <header className="bg-white shadow-sm fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4" dir="ltr">
          <div className="flex items-center space-x-2 sm:space-x-3">
            <Link href="/" className="flex items-center space-x-2 sm:space-x-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary rounded-xl flex items-center justify-center">
                <MessageSquare className="text-white w-4 h-4 sm:w-6 sm:h-6" />
              </div>
              <span className="text-lg sm:text-xl font-bold text-gray-900">Grunt AI</span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-6">
            {/* For Sales Teams Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsSalesDropdownOpen(true)}
              onMouseLeave={() => setIsSalesDropdownOpen(false)}
            >
              <Link href="/sales" className="flex items-center space-x-1 text-gray-700 hover:text-gray-900 font-medium">
                <span>For Sales Teams</span>
                <ChevronDown className="w-4 h-4" />
              </Link>
              
              {isSalesDropdownOpen && (
                <div className="absolute top-full left-0 w-80 bg-white rounded-lg shadow-lg border border-gray-200 py-3 z-50">
                  <Link href="/sales" className="flex items-start px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3 mt-0.5">
                      <Eye className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <div className="font-medium text-sm text-gray-900">Overview</div>
                      <div className="text-xs text-gray-500 leading-relaxed">Understand how Grunt helps sales teams find ready buyers</div>
                    </div>
                  </Link>
                  
                  <Link href="/sales/how-it-works" className="flex items-start px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3 mt-0.5">
                      <Cog className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <div className="font-medium text-sm text-gray-900">How It Works</div>
                      <div className="text-xs text-gray-500 leading-relaxed">Step-by-step breakdown of the AI SDR process</div>
                    </div>
                  </Link>
                  
                  <Link href="/sales/use-cases" className="flex items-start px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3 mt-0.5">
                      <Lightbulb className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <div className="font-medium text-sm text-gray-900">Use Cases</div>
                      <div className="text-xs text-gray-500 leading-relaxed">Real scenarios where sales teams use Grunt</div>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            {/* For Marketing Teams Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsMarketingDropdownOpen(true)}
              onMouseLeave={() => setIsMarketingDropdownOpen(false)}
            >
              <Link href="/marketing" className="flex items-center space-x-1 text-gray-700 hover:text-gray-900 font-medium">
                <span>For Marketing Teams</span>
                <ChevronDown className="w-4 h-4" />
              </Link>
              
              {isMarketingDropdownOpen && (
                <div className="absolute top-full left-0 w-80 bg-white rounded-lg shadow-lg border border-gray-200 py-3 z-50">
                  <Link href="/marketing" className="flex items-start px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors">
                    <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mr-3 mt-0.5">
                      <Eye className="w-4 h-4 text-purple-600" />
                    </div>
                    <div>
                      <div className="font-medium text-sm text-gray-900">Overview</div>
                      <div className="text-xs text-gray-500 leading-relaxed">Understand how Grunt helps marketing teams get real insights</div>
                    </div>
                  </Link>
                  
                  <Link href="/marketing/how-it-works" className="flex items-start px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors">
                    <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mr-3 mt-0.5">
                      <Cog className="w-4 h-4 text-purple-600" />
                    </div>
                    <div>
                      <div className="font-medium text-sm text-gray-900">How It Works</div>
                      <div className="text-xs text-gray-500 leading-relaxed">Step-by-step breakdown of customer research automation</div>
                    </div>
                  </Link>
                  
                  <Link href="/marketing/use-cases" className="flex items-start px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors">
                    <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mr-3 mt-0.5">
                      <Lightbulb className="w-4 h-4 text-purple-600" />
                    </div>
                    <div>
                      <div className="font-medium text-sm text-gray-900">Use Cases</div>
                      <div className="text-xs text-gray-500 leading-relaxed">Real scenarios where marketing teams use Grunt</div>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            {/* Case Studies */}
            <Link href="/case-studies" className="text-gray-700 hover:text-gray-900 font-medium">
              Case Studies
            </Link>

            {/* Resources Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsResourcesDropdownOpen(true)}
              onMouseLeave={() => setIsResourcesDropdownOpen(false)}
            >
              <button className="flex items-center space-x-1 text-gray-700 hover:text-gray-900 font-medium">
                <span>Resources</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              
              {isResourcesDropdownOpen && (
                <div className="absolute top-full left-0 w-72 bg-white rounded-lg shadow-lg border border-gray-200 py-3 z-50">
                  <Link href="/tools" className="flex items-start px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors">
                    <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center mr-3 mt-0.5">
                      <Wrench className="w-4 h-4 text-amber-600" />
                    </div>
                    <div>
                      <div className="font-medium text-sm text-gray-900">Free Tools</div>
                      <div className="text-xs text-gray-500 leading-relaxed">Email generators, ROI calculators, and more</div>
                    </div>
                  </Link>
                  
                  <Link href="/case-studies" className="flex items-start px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors">
                    <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center mr-3 mt-0.5">
                      <BookOpen className="w-4 h-4 text-emerald-600" />
                    </div>
                    <div>
                      <div className="font-medium text-sm text-gray-900">Case Studies</div>
                      <div className="text-xs text-gray-500 leading-relaxed">See how companies use Grunt AI</div>
                    </div>
                  </Link>
                </div>
              )}
            </div>
          </div>
          
          <div className="flex items-center space-x-2 sm:space-x-4">
            <Button 
              onClick={handleDemoClick}
              size="sm" 
              className="bg-primary hover:bg-primary/90 text-white font-semibold px-3 py-2 sm:px-4 sm:py-2 text-sm sm:text-base rounded-xl"
            >
              Get Started
            </Button>
            <button
              onClick={() => window.location.href = 'https://app.trygrunt.co/'}
              className="hidden md:inline-flex items-center justify-center h-9 px-3 sm:px-4 text-sm sm:text-base font-semibold text-gray-700 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 hover:border-gray-400 transition-colors duration-200"
            >
              Login
            </button>
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-gray-900"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
          <div className="px-4 py-3 space-y-3">
            {/* For Sales Teams Mobile */}
            <div>
              <button 
                onClick={() => setMobileSalesExpanded(!mobileSalesExpanded)}
                className="flex items-center justify-between w-full py-2"
              >
                <div className="flex items-center gap-2 font-medium text-gray-900">
                  <Users className="w-4 h-4 text-blue-600" />
                  For Sales Teams
                </div>
                <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${mobileSalesExpanded ? 'rotate-180' : ''}`} />
              </button>
              {mobileSalesExpanded && (
                <div className="pl-6 space-y-2 pb-2">
                  <Link href="/sales" className="flex items-center gap-2 py-2 text-sm text-gray-600" onClick={() => setIsMobileMenuOpen(false)}>
                    <Eye className="w-4 h-4 text-blue-600" />
                    Overview
                  </Link>
                  <Link href="/sales/how-it-works" className="flex items-center gap-2 py-2 text-sm text-gray-600" onClick={() => setIsMobileMenuOpen(false)}>
                    <Cog className="w-4 h-4 text-blue-600" />
                    How It Works
                  </Link>
                  <Link href="/sales/use-cases" className="flex items-center gap-2 py-2 text-sm text-gray-600" onClick={() => setIsMobileMenuOpen(false)}>
                    <Lightbulb className="w-4 h-4 text-blue-600" />
                    Use Cases
                  </Link>
                </div>
              )}
            </div>

            {/* For Marketing Teams Mobile */}
            <div>
              <button 
                onClick={() => setMobileMarketingExpanded(!mobileMarketingExpanded)}
                className="flex items-center justify-between w-full py-2"
              >
                <div className="flex items-center gap-2 font-medium text-gray-900">
                  <Megaphone className="w-4 h-4 text-purple-600" />
                  For Marketing Teams
                </div>
                <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${mobileMarketingExpanded ? 'rotate-180' : ''}`} />
              </button>
              {mobileMarketingExpanded && (
                <div className="pl-6 space-y-2 pb-2">
                  <Link href="/marketing" className="flex items-center gap-2 py-2 text-sm text-gray-600" onClick={() => setIsMobileMenuOpen(false)}>
                    <Eye className="w-4 h-4 text-purple-600" />
                    Overview
                  </Link>
                  <Link href="/marketing/how-it-works" className="flex items-center gap-2 py-2 text-sm text-gray-600" onClick={() => setIsMobileMenuOpen(false)}>
                    <Cog className="w-4 h-4 text-purple-600" />
                    How It Works
                  </Link>
                  <Link href="/marketing/use-cases" className="flex items-center gap-2 py-2 text-sm text-gray-600" onClick={() => setIsMobileMenuOpen(false)}>
                    <Lightbulb className="w-4 h-4 text-purple-600" />
                    Use Cases
                  </Link>
                </div>
              )}
            </div>
            
            <Link 
              href="/case-studies" 
              className="block py-2 text-gray-700 font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Case Studies
            </Link>

            {/* Resources Mobile */}
            <div>
              <button 
                onClick={() => setMobileResourcesExpanded(!mobileResourcesExpanded)}
                className="flex items-center justify-between w-full py-2"
              >
                <div className="flex items-center gap-2 font-medium text-gray-900">
                  <BookOpen className="w-4 h-4 text-amber-600" />
                  Resources
                </div>
                <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${mobileResourcesExpanded ? 'rotate-180' : ''}`} />
              </button>
              {mobileResourcesExpanded && (
                <div className="pl-6 space-y-2 pb-2">
                  <Link href="/tools" className="flex items-center gap-2 py-2 text-sm text-gray-600" onClick={() => setIsMobileMenuOpen(false)}>
                    <Wrench className="w-4 h-4 text-amber-600" />
                    Free Tools
                  </Link>
                  <Link href="/case-studies" className="flex items-center gap-2 py-2 text-sm text-gray-600" onClick={() => setIsMobileMenuOpen(false)}>
                    <BookOpen className="w-4 h-4 text-emerald-600" />
                    Case Studies
                  </Link>
                </div>
              )}
            </div>
            
            <Link 
              href="/integrations" 
              className="block py-2 text-gray-700 font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Integrations
            </Link>
            
            <button
              onClick={() => { window.location.href = 'https://app.trygrunt.co/'; setIsMobileMenuOpen(false); }}
              className="block w-full text-left py-2 text-gray-700 font-medium"
            >
              Login
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
