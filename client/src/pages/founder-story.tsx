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
                Founder Story
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light text-gray-900 leading-[1.1] mb-8">
                Many failed startups.
                <br />
                <span className="font-semibold">One exit.</span>
                <br />
                <span className="text-gray-400">Building again.</span>
              </h1>
              <p className="text-xl text-gray-500 leading-relaxed max-w-xl">
                A two-time founder with an insatiable appetite for startups—and the scars to prove it.
              </p>
            </div>
            <div className="lg:col-span-2 order-1 lg:order-2">
              <img 
                src={founderImage} 
                alt="Nick - Founder & CEO"
                className="w-48 h-48 sm:w-64 sm:h-64 lg:w-full lg:h-auto object-cover rounded-2xl"
                data-testid="img-founder"
              />
              <div className="mt-4">
                <p className="text-lg font-medium text-gray-900">Nick</p>
                <p className="text-sm text-gray-500">Founder & CEO</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <div className="h-px bg-gray-100"></div>
      </div>

      {/* Story Sections */}
      <section className="py-20 sm:py-32">
        <div className="max-w-3xl mx-auto px-6 sm:px-8">
          
          {/* Chapter 1 */}
          <div className="mb-24">
            <p className="text-xs uppercase tracking-widest text-gray-400 mb-4">2008</p>
            <h2 className="text-2xl sm:text-3xl font-light text-gray-900 mb-6">
              The beginning
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Nick started building software on a Dell CRT monitor in the Caribbean. Joomla community sites. Flash games. Even an attempt at cloning Paltalk. It wasn't glamorous, but it was the start.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Over the next few years, Nick got deep into hardware—overclocking rigs, modifying GPU BIOS, and figuring out how to squeeze more performance out of machines that weren't designed for it.
            </p>
          </div>

          {/* Chapter 2 */}
          <div className="mb-24">
            <p className="text-xs uppercase tracking-widest text-gray-400 mb-4">2014</p>
            <h2 className="text-2xl sm:text-3xl font-light text-gray-900 mb-6">
              The move
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              At 19, Nick moved to Canada with not much more than a laptop and ambition.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              To pay for college, he started building custom software for healthcare clinics and websites for real estate agents. That freelance hustle turned out to be more valuable than any course—it taught him what businesses actually needed, not what textbooks said they should need.
            </p>
          </div>

          {/* Chapter 3 */}
          <div className="mb-24">
            <p className="text-xs uppercase tracking-widest text-gray-400 mb-4">2018</p>
            <h2 className="text-2xl sm:text-3xl font-light text-gray-900 mb-6">
              First startup, first lessons
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Rainbow was a compatibility app designed to connect people based on shared interests. The team raised $150K and grew to 80,000 monthly active users. But product-market fit remained elusive, and the capital ran out before they could find it. It was a painful lesson in timing and market saturation.
            </p>
          </div>

          {/* Chapter 4 */}
          <div className="mb-24">
            <p className="text-xs uppercase tracking-widest text-gray-400 mb-4">2019</p>
            <h2 className="text-2xl sm:text-3xl font-light text-gray-900 mb-6">
              Something that worked
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              CompareAI came from a real problem. An insurance adjustor client was spending days manually comparing hundreds of line items in property claims. Nick built a tool that reduced that to minutes. It grew to $21K MRR and was sold in 2022 to a claims adjustor group.
            </p>
          </div>

          {/* Chapter 5 */}
          <div className="mb-24">
            <p className="text-xs uppercase tracking-widest text-gray-400 mb-4">2022</p>
            <h2 className="text-2xl sm:text-3xl font-light text-gray-900 mb-6">
              Central America
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              With capital from the exit, Nick raised a $300K pre-seed to build a mobility startup in Central America. The team hit $120K MRR in 11 months—but the market was too small, government regulations were unpredictable, and venture capital wasn't interested in the region.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              They pivoted to delivery logistics. A Caribbean grocery chain eventually acquired the team.
            </p>
          </div>

          {/* Chapter 6 */}
          <div className="mb-24">
            <p className="text-xs uppercase tracking-widest text-gray-400 mb-4">2023</p>
            <h2 className="text-2xl sm:text-3xl font-light text-gray-900 mb-6">
              A new perspective
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Nick married a dentist who joined as co-founder. Working alongside her in dental practices revealed a pattern: most clinics are run by skilled clinicians with little business training. They don't have CFOs. They struggle to grow. And private equity has noticed—rolling independent practices into DSOs with promises of operational efficiency.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              The problem wasn't unique to dental. Real estate agents were losing deals because they couldn't respond fast enough. Enterprises were losing money because data lived in silos across departments.
            </p>
          </div>

        </div>
      </section>

      {/* Quote */}
      <section className="py-20 sm:py-32 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 text-center">
          <blockquote className="text-2xl sm:text-3xl lg:text-4xl font-light text-gray-900 leading-relaxed">
            "Over $30B is lost annually in healthcare alone due to patient retention issues, unscheduled treatments, and no-shows. That's the problem we're solving."
          </blockquote>
        </div>
      </section>

      {/* Now */}
      <section className="py-20 sm:py-32">
        <div className="max-w-3xl mx-auto px-6 sm:px-8">
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-4">Now</p>
          <h2 className="text-2xl sm:text-3xl font-light text-gray-900 mb-6">
            Building Grunt AI
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-6">
            The team raised their first round of institutional venture capital and launched Grunt AI—a platform designed to help businesses capture opportunities they're currently missing.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed mb-12">
            What started as a healthcare focus has expanded. Businesses across industries have the same fundamental problem: fragmented information and too few people to respond to every opportunity.
          </p>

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

      {/* Stats */}
      <section className="py-20 border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            <div>
              <p className="text-4xl font-light text-gray-900 mb-2">15+</p>
              <p className="text-sm text-gray-500">Years building</p>
            </div>
            <div>
              <p className="text-4xl font-light text-gray-900 mb-2">2</p>
              <p className="text-sm text-gray-500">Exits</p>
            </div>
            <div>
              <p className="text-4xl font-light text-gray-900 mb-2">5+</p>
              <p className="text-sm text-gray-500">Startups</p>
            </div>
            <div>
              <p className="text-4xl font-light text-gray-900 mb-2">$30B+</p>
              <p className="text-sm text-gray-500">Market</p>
            </div>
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
