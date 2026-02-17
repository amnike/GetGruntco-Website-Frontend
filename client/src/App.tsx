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
import SalesResearchEg from "@/pages/sales-research-eg";
import SalesResearchSa from "@/pages/sales-research-sa";
import SalesTeamsEg from "@/pages/sales-teams-eg";
import SalesTeamsSa from "@/pages/sales-teams-sa";
import SalesUseCasesEg from "@/pages/sales-use-cases-eg";
import SalesUseCasesSa from "@/pages/sales-use-cases-sa";
import SalesHowItWorksEg from "@/pages/sales-how-it-works-eg";
import SalesHowItWorksSa from "@/pages/sales-how-it-works-sa";
import MarketingTeamsEg from "@/pages/marketing-teams-eg";
import MarketingTeamsSa from "@/pages/marketing-teams-sa";
import MarketingUseCasesEg from "@/pages/marketing-use-cases-eg";
import MarketingUseCasesSa from "@/pages/marketing-use-cases-sa";
import MarketingHowItWorksEg from "@/pages/marketing-how-it-works-eg";
import MarketingHowItWorksSa from "@/pages/marketing-how-it-works-sa";
import ProductSDREg from "@/pages/product-sdr-eg";
import ProductSDRSa from "@/pages/product-sdr-sa";
import ProductSalesEg from "@/pages/product-sales-eg";
import ProductSalesSa from "@/pages/product-sales-sa";
import ProductResearchEg from "@/pages/product-research-eg";
import ProductResearchSa from "@/pages/product-research-sa";
import NotFound from "@/pages/not-found";

import ToolsPage from "@/pages/tools";
import ToolsPageEg from "@/pages/tools-eg";
import ToolsPageSa from "@/pages/tools-sa";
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

import ShopifyFixToolEg from "@/pages/tools-eg/shopify-fix-eg";
import BusinessNameGeneratorEg from "@/pages/tools-eg/business-name-eg";
import LogoGeneratorEg from "@/pages/tools-eg/logo-generator-eg";
import BusinessPlanGeneratorEg from "@/pages/tools-eg/business-plan-eg";
import BusinessIdeaGeneratorEg from "@/pages/tools-eg/business-idea-eg";
import FreeConsultationEg from "@/pages/tools-eg/consultation-eg";

import ShopifyFixToolSa from "@/pages/tools-sa/shopify-fix-sa";
import BusinessNameGeneratorSa from "@/pages/tools-sa/business-name-sa";
import LogoGeneratorSa from "@/pages/tools-sa/logo-generator-sa";
import BusinessPlanGeneratorSa from "@/pages/tools-sa/business-plan-sa";
import BusinessIdeaGeneratorSa from "@/pages/tools-sa/business-idea-sa";
import FreeConsultationSa from "@/pages/tools-sa/consultation-sa";

import CompareZapier from "@/pages/compare/zapier";
import CompareMake from "@/pages/compare/make";
import CompareN8N from "@/pages/compare/n8n";
import CompareRespondio from "@/pages/compare/respondio";
import CompareGoHighLevel from "@/pages/compare/gohighlevel";
import WhyGrunt from "@/pages/why-grunt";
import HowItWorks from "@/pages/how-it-works";
import WhatWeSee from "@/pages/what-we-see";
import WhatWeSeeV2 from "@/pages/what-we-see-v2";
import ShopifyPage from "@/pages/shopify";
import PricingPage from "@/pages/pricing";
import TheDifference from "@/pages/the-difference";
import TheDifferenceEg from "@/pages/the-difference-eg";
import TheDifferenceSa from "@/pages/the-difference-sa";

import CompareZapierEg from "@/pages/compare-eg/zapier";
import CompareMakeEg from "@/pages/compare-eg/make";
import CompareN8NEg from "@/pages/compare-eg/n8n";
import CompareRespondioEg from "@/pages/compare-eg/respondio";
import CompareGoHighLevelEg from "@/pages/compare-eg/gohighlevel";

import CompareZapierSa from "@/pages/compare-sa/zapier";
import CompareMakeSa from "@/pages/compare-sa/make";
import CompareN8NSa from "@/pages/compare-sa/n8n";
import CompareRespondioSa from "@/pages/compare-sa/respondio";
import CompareGoHighLevelSa from "@/pages/compare-sa/gohighlevel";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Ecommerce} />
      <Route path="/old-home" component={General} />
      <Route path="/dental" component={Landing} />
      <Route path="/restaurants" component={LandingV2} />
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
      <Route path="/why-grunt" component={WhyGrunt} />
      <Route path="/how-it-works" component={HowItWorks} />
      <Route path="/what-we-see" component={WhatWeSee} />
      <Route path="/what-we-see-v2" component={WhatWeSeeV2} />
      <Route path="/shopify" component={ShopifyPage} />
      <Route path="/pricing" component={PricingPage} />
      {/* Free Tools - English */}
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
      {/* Egyptian Arabic (Modern Masri) */}
      <Route path="/eg" component={SalesResearchEg} />
      <Route path="/eg/sales" component={SalesTeamsEg} />
      <Route path="/eg/sales/use-cases" component={SalesUseCasesEg} />
      <Route path="/eg/sales/how-it-works" component={SalesHowItWorksEg} />
      <Route path="/eg/marketing" component={MarketingTeamsEg} />
      <Route path="/eg/marketing/use-cases" component={MarketingUseCasesEg} />
      <Route path="/eg/marketing/how-it-works" component={MarketingHowItWorksEg} />
      <Route path="/eg/product/sdr" component={ProductSDREg} />
      <Route path="/eg/product/sales" component={ProductSalesEg} />
      <Route path="/eg/product/research" component={ProductResearchEg} />
      <Route path="/eg/tools" component={ToolsPageEg} />
      <Route path="/eg/tools/shopify-fix" component={ShopifyFixToolEg} />
      <Route path="/eg/tools/business-name" component={BusinessNameGeneratorEg} />
      <Route path="/eg/tools/logo-generator" component={LogoGeneratorEg} />
      <Route path="/eg/tools/business-plan" component={BusinessPlanGeneratorEg} />
      <Route path="/eg/tools/business-idea" component={BusinessIdeaGeneratorEg} />
      <Route path="/eg/tools/consultation" component={FreeConsultationEg} />
      <Route path="/eg/the-difference" component={TheDifferenceEg} />
      <Route path="/eg/compare/zapier" component={CompareZapierEg} />
      <Route path="/eg/compare/make" component={CompareMakeEg} />
      <Route path="/eg/compare/n8n" component={CompareN8NEg} />
      <Route path="/eg/compare/respond-io" component={CompareRespondioEg} />
      <Route path="/eg/compare/gohighlevel" component={CompareGoHighLevelEg} />
      {/* Saudi Khaleeji Arabic */}
      <Route path="/sa" component={SalesResearchSa} />
      <Route path="/sa/sales" component={SalesTeamsSa} />
      <Route path="/sa/sales/use-cases" component={SalesUseCasesSa} />
      <Route path="/sa/sales/how-it-works" component={SalesHowItWorksSa} />
      <Route path="/sa/marketing" component={MarketingTeamsSa} />
      <Route path="/sa/marketing/use-cases" component={MarketingUseCasesSa} />
      <Route path="/sa/marketing/how-it-works" component={MarketingHowItWorksSa} />
      <Route path="/sa/product/sdr" component={ProductSDRSa} />
      <Route path="/sa/product/sales" component={ProductSalesSa} />
      <Route path="/sa/product/research" component={ProductResearchSa} />
      <Route path="/sa/tools" component={ToolsPageSa} />
      <Route path="/sa/tools/shopify-fix" component={ShopifyFixToolSa} />
      <Route path="/sa/tools/business-name" component={BusinessNameGeneratorSa} />
      <Route path="/sa/tools/logo-generator" component={LogoGeneratorSa} />
      <Route path="/sa/tools/business-plan" component={BusinessPlanGeneratorSa} />
      <Route path="/sa/tools/business-idea" component={BusinessIdeaGeneratorSa} />
      <Route path="/sa/tools/consultation" component={FreeConsultationSa} />
      <Route path="/sa/the-difference" component={TheDifferenceSa} />
      <Route path="/sa/compare/zapier" component={CompareZapierSa} />
      <Route path="/sa/compare/make" component={CompareMakeSa} />
      <Route path="/sa/compare/n8n" component={CompareN8NSa} />
      <Route path="/sa/compare/respond-io" component={CompareRespondioSa} />
      <Route path="/sa/compare/gohighlevel" component={CompareGoHighLevelSa} />
      {/* Competitor Comparison Pages */}
      <Route path="/the-difference" component={TheDifference} />
      <Route path="/compare/zapier" component={CompareZapier} />
      <Route path="/compare/make" component={CompareMake} />
      <Route path="/compare/n8n" component={CompareN8N} />
      <Route path="/compare/respond-io" component={CompareRespondio} />
      <Route path="/compare/gohighlevel" component={CompareGoHighLevel} />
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
