import { useEffect } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Link } from "wouter";
import { 
  Monitor, 
  Cpu, 
  Plane, 
  GraduationCap, 
  Rocket, 
  Building2, 
  Heart, 
  TrendingUp,
  Zap,
  ArrowRight,
  Quote,
  MapPin,
  Calendar,
  ExternalLink
} from "lucide-react";
import { Button } from "@/components/ui/button";
import founderImage from "@assets/image_1766712698942.png";

export default function FounderStory() {
  useEffect(() => {
    document.title = "Founder Story - Nick's Journey | Grunt AI by Move Technologies";
  }, []);

  const journeyMilestones = [
    {
      year: "2008",
      title: "The Spark",
      icon: Monitor,
      color: "bg-blue-500",
      description: "It all started with a Dell CRT monitor and an insatiable curiosity. While other kids were playing games, I was building them. Joomla community websites, Flash games, even a Paltalk clone. Every line of code was a new adventure.",
      location: "Caribbean"
    },
    {
      year: "2010",
      title: "Going Deeper",
      icon: Cpu,
      color: "bg-purple-500",
      description: "Software wasn't enough. I wanted to understand the machines themselves. I started hacking inside AMD chips and NVIDIA video cards, learning how hardware and software dance together to create magic.",
      location: "Caribbean"
    },
    {
      year: "2014",
      title: "The Big Move",
      icon: Plane,
      color: "bg-green-500",
      description: "At 19, I packed my bags and moved to Canada with a dream and not much else. No safety net. No connections. Just an unwavering belief that I could build something meaningful.",
      location: "Toronto, Canada"
    },
    {
      year: "2017",
      title: "Hustle Through College",
      icon: GraduationCap,
      color: "bg-amber-500",
      description: "While classmates worked part-time jobs, I was selling custom software to healthcare clinics and building websites for real estate agents. Every client taught me something new about what businesses actually need. This wasn't just about paying tuition—it was my real education.",
      location: "Toronto, Canada"
    },
    {
      year: "2018",
      title: "First Failure, First Lesson",
      icon: Rocket,
      color: "bg-red-500",
      description: "Rainbow—a compatibility app connecting like-minded people. We raised $150K, hit 80,000 monthly active users, but couldn't find product-market fit. It hurt. But failure is the best teacher if you're willing to listen.",
      location: "Toronto, Canada"
    },
    {
      year: "2019",
      title: "First Exit",
      icon: TrendingUp,
      color: "bg-emerald-500",
      description: "CompareAI was born from helping a client. Insurance adjustors were spending days comparing hundreds of line items in property claims. I built a tool that did it in minutes. Grew to $21K MRR, then sold it to a claims adjustor group in 2022.",
      location: "Toronto, Canada"
    },
    {
      year: "2022",
      title: "The Latin American Adventure",
      icon: Zap,
      color: "bg-orange-500",
      description: "Took the exit money and bet it all on electric scooters in Central America. We were disrupting transportation, hitting $120K MRR in 11 months. Then reality hit—government restrictions, market size concerns, no VC appetite. We pivoted to delivery, got acquired by a Caribbean grocery chain.",
      location: "Central America"
    },
    {
      year: "2023",
      title: "Love & Business",
      icon: Heart,
      color: "bg-pink-500",
      description: "I married a dentist. She didn't just become my life partner—she became my co-founder and my window into an industry desperately needing help. Most dental clinics are run by brilliant doctors with zero business experience. Private equity noticed this too, rolling them into DSOs with promises of efficiency.",
      location: "San Francisco Bay Area"
    },
    {
      year: "2024",
      title: "Building Grunt AI",
      icon: Building2,
      color: "bg-primary",
      description: "Over $30B is lost annually in healthcare due to patient retention issues, unscheduled treatments, no-shows, and operational inefficiencies. We raised our first round of professional venture capital and started building the solution. Now we're getting pulled into multiple industries—because fragmented data and missed opportunities aren't just healthcare problems.",
      location: "San Francisco Bay Area"
    }
  ];

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-24 sm:pt-32 pb-16 sm:pb-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Text Content */}
            <div className="order-2 lg:order-1">
              <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6">
                <Heart className="w-4 h-4 mr-2" />
                Founder Story
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Many Failed Startups.
                <br />
                <span className="text-primary">One Exit.</span>
                <br />
                Building Again.
              </h1>
              
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                From hacking video cards in the Caribbean to raising venture capital in San Francisco—this is the story of why I can't stop building.
              </p>

              <div className="flex flex-wrap gap-4">
                <a 
                  href="https://www.linkedin.com/in/nickcaribhive/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-6 py-3 bg-[#0077B5] text-white rounded-xl font-semibold hover:bg-[#006699] transition-colors"
                >
                  Connect on LinkedIn
                  <ExternalLink className="w-4 h-4 ml-2" />
                </a>
                <Link href="/case-study-airline">
                  <Button variant="outline" className="px-6 py-3 rounded-xl">
                    Why We Built This
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Photo */}
            <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-amber-500/20 rounded-3xl blur-2xl"></div>
                <img 
                  src={founderImage} 
                  alt="Nick - Founder & CEO of Grunt AI"
                  className="relative w-72 h-72 sm:w-96 sm:h-96 object-cover rounded-3xl shadow-2xl"
                  data-testid="img-founder"
                />
                <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-lg px-6 py-4">
                  <div className="text-sm text-gray-500">Founder & CEO</div>
                  <div className="text-xl font-bold text-gray-900">Nick</div>
                  <div className="text-sm text-primary font-medium">Grunt AI</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Quote className="w-12 h-12 text-primary mx-auto mb-6 opacity-50" />
          <blockquote className="text-2xl sm:text-3xl font-medium leading-relaxed mb-6">
            "My passion for startups led me to become a two-time founder. I've always had an insatiable appetite for startups, which has taken me on a rollercoaster ride."
          </blockquote>
          <div className="text-gray-400">
            — From a Dell CRT to the SF Bay Area
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              The Journey
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Every failure was a lesson. Every exit was a stepping stone. Here's how it all unfolded.
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 transform lg:-translate-x-1/2"></div>

            {/* Timeline Items */}
            <div className="space-y-12">
              {journeyMilestones.map((milestone, index) => {
                const Icon = milestone.icon;
                const isEven = index % 2 === 0;
                
                return (
                  <div 
                    key={milestone.year}
                    className={`relative flex flex-col lg:flex-row items-start lg:items-center gap-8 ${
                      isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                    }`}
                  >
                    {/* Content Card */}
                    <div className={`flex-1 ml-20 lg:ml-0 ${isEven ? 'lg:pr-16 lg:text-right' : 'lg:pl-16'}`}>
                      <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
                        <div className={`flex items-center gap-3 mb-4 ${isEven ? 'lg:justify-end' : ''}`}>
                          <span className="text-2xl font-bold text-primary">{milestone.year}</span>
                          <span className="text-gray-400">•</span>
                          <span className="text-sm text-gray-500 flex items-center">
                            <MapPin className="w-3 h-3 mr-1" />
                            {milestone.location}
                          </span>
                        </div>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">
                          {milestone.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                          {milestone.description}
                        </p>
                      </div>
                    </div>

                    {/* Center Icon */}
                    <div className="absolute left-8 lg:left-1/2 transform -translate-x-1/2 z-10">
                      <div className={`w-16 h-16 ${milestone.color} rounded-2xl flex items-center justify-center shadow-lg`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                    </div>

                    {/* Spacer for alternating layout */}
                    <div className="hidden lg:block flex-1"></div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* The Realization Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-gray-100">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                <Zap className="w-6 h-6 text-amber-600" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                The Realization
              </h2>
            </div>
            
            <div className="prose prose-lg max-w-none text-gray-600">
              <p className="text-xl leading-relaxed mb-6">
                Working alongside my wife in dental practices, I saw something that bothered me deeply. These were brilliant doctors—people who spent a decade learning to save lives and fix smiles. But they were drowning in business operations they were never trained for.
              </p>
              
              <p className="text-xl leading-relaxed mb-6">
                Most solo dental clinics lack a CFO. They don't have the talent to help them grow. They're doctors first, business owners second—often by accident. And Private Equity has noticed. They're wrapping these practices into DSOs with promises of more efficient systems.
              </p>
              
              <p className="text-xl leading-relaxed mb-6">
                But here's what I learned from building software for healthcare clinics since college: <strong>the problem isn't just dental</strong>. Real estate agents lose deals because they can't respond fast enough. Enterprises lose millions because information is fragmented across departments.
              </p>
              
              <p className="text-xl leading-relaxed font-medium text-gray-900">
                That's why we built Grunt AI. Not just for one industry—but for every business that loses opportunities because humans can't be everywhere at once.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl sm:text-5xl font-bold text-primary mb-2">15+</div>
              <div className="text-gray-400">Years Building Software</div>
            </div>
            <div>
              <div className="text-4xl sm:text-5xl font-bold text-primary mb-2">2</div>
              <div className="text-gray-400">Successful Exits</div>
            </div>
            <div>
              <div className="text-4xl sm:text-5xl font-bold text-primary mb-2">5+</div>
              <div className="text-gray-400">Startups Founded</div>
            </div>
            <div>
              <div className="text-4xl sm:text-5xl font-bold text-primary mb-2">$30B+</div>
              <div className="text-gray-400">Market We're Tackling</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            Let's Build Something Together
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Whether you're a healthcare practice losing patients, a real estate agency missing leads, or an enterprise with fragmented data—we've got you covered.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a 
              href="https://calendly.com/grunt-ai/demo"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg rounded-xl">
                Schedule a Demo
                <Calendar className="w-5 h-5 ml-2" />
              </Button>
            </a>
            <a href="mailto:nick@getgrunt.co">
              <Button size="lg" variant="outline" className="px-8 py-6 text-lg rounded-xl">
                Reach Out Directly
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </a>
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
