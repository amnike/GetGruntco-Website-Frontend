import { useEffect } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Link } from "wouter";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import founderImage from "@assets/image_1766712698942.png";

export default function FounderStory() {
  useEffect(() => {
    document.title = "Founder Story | Grunt AI by Move Technologies";
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-white">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 sm:pt-40 pb-20 sm:pb-32">
        <div className="max-w-5xl mx-auto px-6 sm:px-8">
          <div className="grid lg:grid-cols-5 gap-16 items-start">
            <div className="lg:col-span-3 order-2 lg:order-1">
              <p className="text-sm uppercase tracking-widest text-gray-400 mb-6">
                About the Founder
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light text-gray-900 leading-[1.1] mb-8">
                Nick
              </h1>
              <p className="text-xl text-gray-500 leading-relaxed max-w-xl">
                Founder & CEO, Grunt AI
              </p>
            </div>
            <div className="lg:col-span-2 order-1 lg:order-2">
              <img 
                src={founderImage} 
                alt="Nick - Founder & CEO"
                className="w-48 h-48 sm:w-64 sm:h-64 lg:w-full lg:h-auto object-cover rounded-2xl"
                data-testid="img-founder"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <div className="h-px bg-gray-100"></div>
      </div>

      {/* Bio */}
      <section className="py-20 sm:py-32">
        <div className="max-w-3xl mx-auto px-6 sm:px-8">
          
          <div className="space-y-8 text-lg text-gray-600 leading-relaxed">
            
            <p>
              Nick is a two-time founder with over 15 years of experience building software. He started writing code as a teenager in the Caribbean—building community websites, experimenting with hardware, and taking on freelance projects long before he had any formal training.
            </p>

            <p>
              At 19, he moved to Canada and enrolled in college. To pay tuition, he built custom software for healthcare clinics and websites for real estate agents. That work gave him a firsthand look at how small businesses actually operate—and where they struggle.
            </p>

            <p>
              During his third year of college, Nick built his first company: a tool for insurance adjustors that reduced days of manual work to minutes. What started as a side project grew to $21K in monthly recurring revenue before being acquired by a claims adjustor group in 2022.
            </p>

            <p>
              With capital from that exit, he raised a $300K pre-seed round to build a mobility platform in Central America. The team hit $120K MRR in under a year, but market constraints and regulatory challenges forced a pivot. They shifted to delivery logistics and were eventually acquired by a regional grocery chain.
            </p>

            <p>
              Nick married a dentist who later joined as co-founder. Working alongside her in dental practices, he saw a pattern that defined the next chapter: highly skilled practitioners drowning in operations they were never trained to manage. Most solo practices don't have a CFO, a marketing team, or the infrastructure to grow. Private equity has taken notice—rolling these practices into DSOs at scale.
            </p>

            <p>
              But the problem wasn't unique to healthcare. Real estate agents were losing deals because they couldn't respond fast enough. Large organizations were bleeding money because critical information lived in silos across departments. The common thread was clear: businesses lose when they can't act on information quickly.
            </p>

            <p>
              That insight led to Grunt AI. The company raised its first round of institutional venture capital and now serves businesses across healthcare, real estate, and enterprise—helping them capture opportunities they'd otherwise miss.
            </p>

          </div>

        </div>
      </section>

      {/* Connect */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-6 sm:px-8">
          <div className="flex flex-wrap gap-4">
            <a 
              href="https://www.linkedin.com/in/nickcaribhive/" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button variant="outline" className="rounded-full px-6 py-5 text-sm">
                LinkedIn
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
            </a>
            <a href="mailto:nick@getgrunt.co">
              <Button variant="outline" className="rounded-full px-6 py-5 text-sm">
                nick@getgrunt.co
              </Button>
            </a>
            <Link href="/case-study/airline-boarding">
              <Button className="rounded-full px-6 py-5 text-sm bg-gray-900 hover:bg-gray-800">
                Why we built this
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <FooterGeneral 
        onScrollToDemo={() => {}} 
        onScrollToPricing={() => {}} 
        onScrollToIntegrations={() => {}}
        onScrollToTestimonials={() => {}}
        onScrollToFAQ={() => {}} 
      />
    </div>
  );
}
