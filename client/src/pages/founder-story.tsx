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
                From hacking video cards in the Caribbean to raising venture capital in San Francisco.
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
              It started with a Dell CRT monitor and an insatiable curiosity. While other kids played games, I was building them. Joomla websites. Flash games. Even a Paltalk clone.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Software wasn't enough. I wanted to understand the machines themselves. I started hacking inside AMD chips and NVIDIA video cards, learning how hardware and software dance together.
            </p>
          </div>

          {/* Chapter 2 */}
          <div className="mb-24">
            <p className="text-xs uppercase tracking-widest text-gray-400 mb-4">2014</p>
            <h2 className="text-2xl sm:text-3xl font-light text-gray-900 mb-6">
              The move
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              At 19, I packed everything and moved to Canada. No safety net. No connections. Just belief.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              I paid for college by selling custom software to healthcare clinics and building websites for real estate agents. Every client taught me what businesses actually need. This wasn't just tuition money—it was my real education.
            </p>
          </div>

          {/* Chapter 3 */}
          <div className="mb-24">
            <p className="text-xs uppercase tracking-widest text-gray-400 mb-4">2018</p>
            <h2 className="text-2xl sm:text-3xl font-light text-gray-900 mb-6">
              First failure
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Rainbow—a compatibility app. We raised $150K, hit 80,000 monthly users. But we couldn't find product-market fit. It hurt. But failure teaches if you're willing to listen.
            </p>
          </div>

          {/* Chapter 4 */}
          <div className="mb-24">
            <p className="text-xs uppercase tracking-widest text-gray-400 mb-4">2019</p>
            <h2 className="text-2xl sm:text-3xl font-light text-gray-900 mb-6">
              First exit
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              CompareAI was born from helping a client. Insurance adjustors spent days comparing hundreds of line items. I built a tool that did it in minutes. Grew to $21K MRR. Sold it in 2022.
            </p>
          </div>

          {/* Chapter 5 */}
          <div className="mb-24">
            <p className="text-xs uppercase tracking-widest text-gray-400 mb-4">2022</p>
            <h2 className="text-2xl sm:text-3xl font-light text-gray-900 mb-6">
              Latin America
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Took the exit money and bet it on electric scooters in Central America. $120K MRR in 11 months. Then reality hit—government restrictions, market size concerns, no VC appetite.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              We pivoted to delivery. Got acquired by a Caribbean grocery chain.
            </p>
          </div>

          {/* Chapter 6 */}
          <div className="mb-24">
            <p className="text-xs uppercase tracking-widest text-gray-400 mb-4">2023</p>
            <h2 className="text-2xl sm:text-3xl font-light text-gray-900 mb-6">
              The insight
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              I married a dentist. She became my co-founder and my window into healthcare.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Most dental clinics are run by brilliant doctors with zero business experience. They lack CFOs. They lack talent to help them grow. Private equity noticed—rolling them into DSOs with promises of efficiency.
            </p>
          </div>

        </div>
      </section>

      {/* Quote */}
      <section className="py-20 sm:py-32 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 text-center">
          <blockquote className="text-2xl sm:text-3xl lg:text-4xl font-light text-gray-900 leading-relaxed">
            "The problem isn't just dental. Real estate agents lose deals because they can't respond fast enough. Enterprises lose millions because information is fragmented."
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
            Over $30B is lost annually in healthcare alone due to patient retention issues, unscheduled treatments, and no-shows.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed mb-12">
            We raised our first round of professional venture capital. Now we're getting pulled into multiple industries—because missed opportunities aren't just a healthcare problem.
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
