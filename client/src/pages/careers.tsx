import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { ArrowRight, MapPin, Clock, Globe } from "lucide-react";
import { Link } from "wouter";
import { useState, useEffect, useRef } from "react";

function useVisible(ref: React.RefObject<HTMLElement | null>) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.08 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return visible;
}

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useVisible(ref);
  return (
    <div
      ref={ref}
      className="transition-all duration-700 ease-out"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(16px)",
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

const openPositions = [
  {
    title: "Product Educator (AI SaaS)",
    slug: "product-educator",
    type: "Early Career",
    location: "Hybrid · Egypt",
    languages: "Arabic & English",
    description: "Join our team as a Product Educator — learn the product, create tutorials, and help users understand AI-powered tools clearly.",
  },
  {
    title: "Business Developer",
    slug: "business-developer",
    type: "Early Career",
    location: "Hybrid · Egypt",
    languages: "Arabic & English",
    description: "Go out and bring in new business across Egypt. Break into a sales career at a fast-growing AI startup — this role grows into Head of Sales.",
  },
  {
    title: "Video Content Creator",
    slug: "video-content-creator",
    type: "Early Career",
    location: "Hybrid · Egypt",
    languages: "Arabic & English",
    description: "Shoot and edit compelling video content — product demos, social media clips, and marketing videos for our AI platform.",
  },
];

export default function Careers() {
  return (
    <div className="min-h-screen bg-[#f8f6f1]">
      <Navbar />

      <section className="pt-28 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <div className="inline-block px-4 py-1.5 rounded-full bg-white border border-gray-200 text-xs font-mono uppercase tracking-widest text-gray-500 mb-6 sm:mb-8">
              Careers at Grunt
            </div>
          </FadeIn>
          <FadeIn delay={100}>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-gray-900 leading-tight mb-2">
              Help us build the future
            </h1>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-gray-400 italic leading-tight mb-6 sm:mb-8">
              of e-commerce AI.
            </h1>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-xl mx-auto">
              We are a small, focused team building AI agents that help online stores understand their visitors and sell more. If you are curious about AI and want to grow fast, you might be a great fit.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <h2 className="font-serif text-2xl sm:text-3xl text-gray-900 leading-tight mb-8">
              Open Positions
            </h2>
          </FadeIn>

          <div className="space-y-4">
            {openPositions.map((job, i) => (
              <FadeIn key={job.slug} delay={i * 100}>
                <Link href={`/careers/${job.slug}`}>
                  <div className="bg-white rounded-xl border border-gray-200 p-6 sm:p-8 hover:border-gray-400 hover:shadow-sm transition-all cursor-pointer group">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-emerald-700 transition-colors">
                          {job.title}
                        </h3>
                        <p className="text-sm text-gray-500 leading-relaxed mb-3">
                          {job.description}
                        </p>
                        <div className="flex flex-wrap gap-3">
                          <span className="inline-flex items-center gap-1.5 text-xs text-gray-500">
                            <Clock className="w-3.5 h-3.5" /> {job.type}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-xs text-gray-500">
                            <MapPin className="w-3.5 h-3.5" /> {job.location}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-xs text-gray-500">
                            <Globe className="w-3.5 h-3.5" /> {job.languages}
                          </span>
                        </div>
                      </div>
                      <div className="shrink-0">
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-900 group-hover:text-emerald-700 transition-colors">
                          View & Apply <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <h2 className="font-serif text-2xl sm:text-3xl text-gray-900 leading-tight mb-4">
              Do not see a role that fits?
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed max-w-md mx-auto mb-6">
              We are always looking for curious, driven people. Send us a note and tell us what you are good at.
            </p>
            <a
              href="mailto:nick@getgrunt.co"
              className="inline-flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-semibold py-3 px-8 rounded-full transition-colors text-sm"
            >
              Get In Touch <ArrowRight className="w-4 h-4" />
            </a>
          </FadeIn>
        </div>
      </section>

      <FooterGeneral />
    </div>
  );
}
