import { Switch, Route, useLocation } from "wouter";
import { useEffect } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/hooks/use-language";
import { RegionProvider } from "@/hooks/use-region";
import FacebookPixel from "@/components/facebook-pixel";
import { GeoRedirect } from "@/components/geo-redirect";

declare global {
  interface Window {
    mixpanel: any;
  }
}

function ScrollToTop() {
  const [location] = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
    
    if (window.mixpanel) {
      window.mixpanel.track_pageview({ page: location });
    }
  }, [location]);
  
  return null;
}
// ── PITCH MODE (temporary) ── REVERT: delete this import + the Pitch route below, then uncomment the original `<Route path="/" component={Ecommerce} />` line
import Pitch from "@/pages/pitch";
import Landing from "@/pages/landing";
import LandingV2 from "@/pages/landing-v2";
import RealEstate from "@/pages/real-estate";
import General from "@/pages/general";
import HelpCenter from "@/pages/help-center";
import Checkout from "@/pages/checkout";
import CheckoutV2 from "@/pages/checkout-v2";
import StatusPage from "@/pages/status";

import Resellers from "@/pages/resellers";
import Privacy from "@/pages/privacy";
import Terms from "@/pages/terms";
import HealthCare from "@/pages/health-care";
import CaseStudyHeartland from "@/pages/case-study-heartland";
import CaseStudySadler from "@/pages/case-study-sadler";
import CaseStudyBrightSmile from "@/pages/case-study-bright-smile";
import CaseStudyMetroHealth from "@/pages/case-study-metro-health";
import CaseStudyDigicel from "@/pages/case-study-digicel";
import CaseStudyAirline from "@/pages/case-study-airline";
import CaseStudies from "@/pages/case-studies";
import CaseStudyGrupoExito from "@/pages/case-study-grupo-exito";
import CaseStudyCaribbeanFoods from "@/pages/case-study-caribbean-foods";
import CaseStudySupermercadosNacional from "@/pages/case-study-supermercados-nacional";
import CaseStudyAzureBay from "@/pages/case-study-azure-bay";
import CaseStudySagicor from "@/pages/case-study-atlantic-financial";
import CaseStudyFlorDeCana from "@/pages/case-study-flor-de-cana";
import CaseStudyMapleDental from "@/pages/case-study-maple-dental";
import CaseStudyFrankBody from "@/pages/case-study-frank-body";
import CaseStudyLush from "@/pages/case-study-lush";
import CaseStudyUniqlo from "@/pages/case-study-uniqlo";
import CaseStudyLululemon from "@/pages/case-study-lululemon";
import CaseStudyAritzia from "@/pages/case-study-aritzia";
import CaseStudyLuseta from "@/pages/case-study-luseta";
import ResearcherPage from "@/pages/researcher";
import ResearcherEnterprise from "@/pages/researcher-enterprise";
import FounderStory from "@/pages/founder-story";
import UnifiedService from "@/pages/unified-service";
import Integrations from "@/pages/integrations";
import RealEstateSignup from "@/pages/real-estate-signup";
import SalesResearch from "@/pages/sales-research";
import MarketingTeams from "@/pages/marketing-teams";
import SalesTeams from "@/pages/sales-teams";
import SalesHowItWorks from "@/pages/sales-how-it-works";
import SalesUseCases from "@/pages/sales-use-cases";
import MarketingHowItWorks from "@/pages/marketing-how-it-works";
import MarketingUseCases from "@/pages/marketing-use-cases";
import Marketplace from "@/pages/marketplace";
import ProductResearch from "@/pages/product-research";
import ProductSales from "@/pages/product-sales";
import ProductSDR from "@/pages/product-sdr";
import Ecommerce from "@/pages/ecommerce";
import HomeV2 from "@/pages/home-v2";
import Version2 from "@/pages/version2";
import MarketResearch from "@/pages/market-research";
import Research from "@/pages/research";
import BuildApp from "@/pages/build-app";
import CoffeeShop from "@/pages/coffee-shop";
import CoffeeShopAr from "@/pages/coffee-shop-ar";
import WebsiteLogo from "@/pages/website-logo";
import Conversions from "@/pages/conversions";
import NotFound from "@/pages/not-found";

import ToolsPage from "@/pages/tools";
import ColdEmailGenerator from "@/pages/tools/cold-email";
import WhatsAppTemplates from "@/pages/tools/whatsapp-templates";
import SalesPitchGenerator from "@/pages/tools/sales-pitch";
import FollowUpSequences from "@/pages/tools/follow-up";
import ROICalculator from "@/pages/tools/roi-calculator";
import LeadScoringCalculator from "@/pages/tools/lead-scoring";
import ShopifyFixTool from "@/pages/tools/shopify-fix";
import BusinessNameGenerator from "@/pages/tools/business-name";
import LogoGenerator from "@/pages/tools/logo-generator";
import BusinessPlanGenerator from "@/pages/tools/business-plan";
import BusinessIdeaGenerator from "@/pages/tools/business-idea";
import FreeConsultation from "@/pages/tools/consultation";
import SignDocument from "@/pages/tools/sign-document";
import WebsiteDesign from "@/pages/tools/website-design";

import WhatsAppSalesPage from "@/pages/product/sales";
import AgencyCloseDeals from "@/pages/agencies/close-deals";
import AgencyWhatsAppSales from "@/pages/agencies/whatsapp-sales";
import AgencyWhatsAppMarketing from "@/pages/agencies/whatsapp-marketing";
import CompareIndex from "@/pages/compare/index";
import CompareZapier from "@/pages/compare/zapier";
import CompareMake from "@/pages/compare/make";
import CompareN8N from "@/pages/compare/n8n";
import CompareRespondio from "@/pages/compare/respondio";
import CompareGoHighLevel from "@/pages/compare/gohighlevel";
import CompareHotjarClarity from "@/pages/compare/hotjar-clarity";
import WhyGrunt from "@/pages/why-grunt";
import HowItWorks from "@/pages/how-it-works";
import WhatWeSee from "@/pages/what-we-see";
import WhatWeSeeV2 from "@/pages/what-we-see-v2";
import TheDifference from "@/pages/the-difference";
import ShopifyPage from "@/pages/shopify";
import PricingPage from "@/pages/pricing";
import AdMakeMoreSales from "@/pages/ad-make-more-sales";
import AdFlyingBlind from "@/pages/ad-flying-blind";
import AdFigureOutWhy from "@/pages/ad-figure-out-why";
import Careers from "@/pages/careers";
import ProductEducatorJob from "@/pages/careers/product-educator";
import BusinessDeveloperJob from "@/pages/careers/business-developer";
import VideoContentCreatorJob from "@/pages/careers/video-content-creator";
import Contact from "@/pages/contact";
import BlogIndex from "@/pages/blog/index";
import BlogBrandStory from "@/pages/blog/what-is-a-brand-story";
import Studio from "@/pages/studio";
import BuildAnApp from "@/pages/build-an-app";
import StartBusiness from "@/pages/start-business";
import GrowBusiness from "@/pages/grow-business";
import ForAgencies from "@/pages/for-agencies";
import WebsiteDifference from "@/pages/website-difference";
import GetLogoWebsite from "@/pages/get-logo-website";
import Restaurants from "@/pages/restaurants";
import Salons from "@/pages/salons";
import GetSales from "@/pages/get-sales";
import CreateAds from "@/pages/create-ads";

function Router() {
  return (
    <Switch>
      {/* ── PITCH MODE: original line below is benched, remove `Pitch` route + restore Ecommerce route to revert ── */}
      <Route path="/" component={Pitch} />
      {/* <Route path="/" component={Ecommerce} /> */}
      <Route path="/optimize-conversions" component={Version2} />
      <Route path="/stop-losing-sales" component={Version2} />
      <Route path="/version2" component={Version2} />
      <Route path="/home-v2" component={HomeV2} />
      <Route path="/old-home" component={General} />
      <Route path="/dental" component={Landing} />
      <Route path="/restaurants" component={Restaurants} />
      <Route path="/salons" component={Salons} />
      <Route path="/get-sales" component={GetSales} />
      <Route path="/create-ads" component={CreateAds} />
      <Route path="/real-estate" component={RealEstate} />
      <Route path="/help-center" component={HelpCenter} />
      <Route path="/checkout" component={Checkout} />
      <Route path="/checkout-v2" component={CheckoutV2} />
      <Route path="/re-checkout" component={Checkout} />
      <Route path="/resellers" component={Resellers} />
      <Route path="/status" component={StatusPage} />
      <Route path="/privacy" component={Privacy} />
      <Route path="/terms" component={Terms} />
      <Route path="/health-care" component={HealthCare} />
      <Route path="/case-studies" component={CaseStudies} />
      <Route path="/case-study/heartland-dental" component={CaseStudyHeartland} />
      <Route path="/case-study/sadler" component={CaseStudySadler} />
      <Route path="/case-study/bright-smile" component={CaseStudyBrightSmile} />
      <Route path="/case-study/metro-health" component={CaseStudyMetroHealth} />
      <Route path="/case-study/digicel" component={CaseStudyDigicel} />
      <Route path="/case-study/airline-boarding" component={CaseStudyAirline} />
      <Route path="/case-study/grupo-exito" component={CaseStudyGrupoExito} />
      <Route path="/case-study/caribbean-foods" component={CaseStudyCaribbeanFoods} />
      <Route path="/case-study/supermercados-nacional" component={CaseStudySupermercadosNacional} />
      <Route path="/case-study/azure-bay" component={CaseStudyAzureBay} />
      <Route path="/case-study/sagicor" component={CaseStudySagicor} />
      <Route path="/case-study/flor-de-cana" component={CaseStudyFlorDeCana} />
      <Route path="/case-study/maple-dental" component={CaseStudyMapleDental} />
      <Route path="/case-study/frank-body" component={CaseStudyFrankBody} />
      <Route path="/case-study/lush" component={CaseStudyLush} />
      <Route path="/case-study/uniqlo" component={CaseStudyUniqlo} />
      <Route path="/case-study/lululemon" component={CaseStudyLululemon} />
      <Route path="/case-study/aritzia" component={CaseStudyAritzia} />
      <Route path="/case-study/luseta" component={CaseStudyLuseta} />
      <Route path="/researcher" component={ResearcherPage} />
      <Route path="/researcher/enterprise" component={ResearcherEnterprise} />
      <Route path="/founder" component={FounderStory} />
      <Route path="/assistant" component={UnifiedService} />
      <Route path="/integrations" component={Integrations} />
      <Route path="/real-estate/signup" component={RealEstateSignup} />
      <Route path="/marketing" component={MarketingTeams} />
      <Route path="/marketing/how-it-works" component={MarketingHowItWorks} />
      <Route path="/marketing/use-cases" component={MarketingUseCases} />
      <Route path="/sales" component={SalesTeams} />
      <Route path="/sales/how-it-works" component={SalesHowItWorks} />
      <Route path="/sales/use-cases" component={SalesUseCases} />
      <Route path="/marketplace" component={Marketplace} />
      <Route path="/product/research" component={ProductResearch} />
      <Route path="/product/sales" component={ProductSales} />
      <Route path="/product/sdr" component={ProductSDR} />
      <Route path="/ecommerce" component={Ecommerce} />
      <Route path="/market-research" component={MarketResearch} />
      <Route path="/research" component={Research} />
      <Route path="/build-app" component={BuildApp} />
      <Route path="/coffee-shop" component={CoffeeShop} />
      <Route path="/ar/coffee-shop" component={CoffeeShopAr} />
      <Route path="/website-logo" component={WebsiteLogo} />
      <Route path="/conversions" component={Conversions} />
      <Route path="/why-grunt" component={WhyGrunt} />
      <Route path="/how-it-works" component={HowItWorks} />
      <Route path="/what-we-see" component={WhatWeSee} />
      <Route path="/what-we-see-v2" component={WhatWeSeeV2} />
      <Route path="/increase-your-sales" component={WhatWeSeeV2} />
      <Route path="/get-logo-website" component={GetLogoWebsite} />
      <Route path="/shopify" component={ShopifyPage} />
      <Route path="/pricing" component={PricingPage} />
      <Route path="/tools" component={ToolsPage} />
      <Route path="/tools/cold-email" component={ColdEmailGenerator} />
      <Route path="/tools/whatsapp-templates" component={WhatsAppTemplates} />
      <Route path="/tools/sales-pitch" component={SalesPitchGenerator} />
      <Route path="/tools/follow-up" component={FollowUpSequences} />
      <Route path="/tools/roi-calculator" component={ROICalculator} />
      <Route path="/tools/lead-scoring" component={LeadScoringCalculator} />
      <Route path="/tools/shopify-fix" component={ShopifyFixTool} />
      <Route path="/tools/business-name" component={BusinessNameGenerator} />
      <Route path="/tools/logo-generator" component={LogoGenerator} />
      <Route path="/tools/business-plan" component={BusinessPlanGenerator} />
      <Route path="/tools/business-idea" component={BusinessIdeaGenerator} />
      <Route path="/tools/consultation" component={FreeConsultation} />
      <Route path="/tools/sign-document" component={SignDocument} />
      <Route path="/tools/website-design" component={WebsiteDesign} />
      {/* Competitor Comparison Pages */}
      <Route path="/product/sales" component={WhatsAppSalesPage} />
      <Route path="/agencies/close-deals" component={AgencyCloseDeals} />
      <Route path="/agencies/whatsapp-sales" component={AgencyWhatsAppSales} />
      <Route path="/agencies/whatsapp-marketing" component={AgencyWhatsAppMarketing} />
      <Route path="/compare" component={CompareIndex} />
      <Route path="/the-difference" component={TheDifference} />
      <Route path="/compare/zapier" component={CompareZapier} />
      <Route path="/compare/make" component={CompareMake} />
      <Route path="/compare/n8n" component={CompareN8N} />
      <Route path="/compare/respond-io" component={CompareRespondio} />
      <Route path="/compare/gohighlevel" component={CompareGoHighLevel} />
      <Route path="/compare/hotjar-clarity" component={CompareHotjarClarity} />
      <Route path="/ad/make-more-sales" component={AdMakeMoreSales} />
      <Route path="/ad/flying-blind" component={AdFlyingBlind} />
      <Route path="/ad/figure-out-why" component={AdFigureOutWhy} />
      <Route path="/careers" component={Careers} />
      <Route path="/careers/product-educator" component={ProductEducatorJob} />
      <Route path="/careers/business-developer" component={BusinessDeveloperJob} />
      <Route path="/careers/video-content-creator" component={VideoContentCreatorJob} />
      <Route path="/contact" component={Contact} />
      <Route path="/studio" component={Studio} />
      <Route path="/build-an-app" component={BuildAnApp} />
      <Route path="/start-business" component={StartBusiness} />
      <Route path="/grow-business" component={GrowBusiness} />
      <Route path="/for-agencies" component={ForAgencies} />
      <Route path="/website-difference" component={WebsiteDifference} />
      <Route path="/blog" component={BlogIndex} />
      <Route path="/blog/what-is-a-brand-story" component={BlogBrandStory} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const pixelId = import.meta.env.VITE_FACEBOOK_PIXEL_ID;
  
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <RegionProvider>
          <TooltipProvider>
            <Toaster />
            {pixelId && <FacebookPixel pixelId={pixelId} />}
            <GeoRedirect />
            <ScrollToTop />
            <Router />
          </TooltipProvider>
        </RegionProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
}

export default App;
