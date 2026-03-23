import { useEffect } from "react";
import { Link } from "wouter";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const comparisons = [
  {
    href: "/compare/hotjar-clarity",
    name: "Grunt vs Hotjar vs Clarity",
    logo: (
      <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-emerald-500 text-white font-bold text-xs">
        H/C
      </span>
    ),
  },
  {
    href: "/compare/zapier",
    name: "Grunt vs Zapier",
    logo: (
      <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-orange-500 text-white font-bold text-sm">
        Z
      </span>
    ),
  },
  {
    href: "/compare/make",
    name: "Grunt vs Make.com",
    logo: (
      <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-purple-600 text-white font-bold text-sm">
        M
      </span>
    ),
  },
  {
    href: "/compare/n8n",
    name: "Grunt vs N8N",
    logo: (
      <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-green-600 text-white font-bold text-xs">
        n8n
      </span>
    ),
  },
  {
    href: "/compare/respond-io",
    name: "Grunt vs Respond.io",
    logo: (
      <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-blue-500 text-white font-bold text-xs">
        R.io
      </span>
    ),
  },
  {
    href: "/compare/gohighlevel",
    name: "Grunt vs GoHighLevel",
    logo: (
      <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-yellow-500 text-white font-bold text-xs">
        GHL
      </span>
    ),
  },
];

export default function CompareIndex() {
  useEffect(() => {
    document.title = "See the Difference — Grunt AI vs the Competition";
  }, []);

  return (
    <div className="min-h-screen bg-[#f8f6f1] flex flex-col" dir="ltr">
      <Navbar />

      <main className="flex-1 flex flex-col items-center justify-center pt-32 pb-24 px-4">
        <div className="w-full max-w-xl">
          <h1 className="font-bold tracking-tight text-4xl lg:text-5xl font-bold text-gray-900 text-center mb-12">
            See the difference
          </h1>

          <div className="space-y-3">
            {comparisons.map((c) => (
              <Link key={c.href} href={c.href}>
                <a className="flex items-center gap-4 bg-white border border-gray-100 rounded-2xl px-6 py-5 hover:border-gray-300 hover:shadow-sm transition-all group cursor-pointer">
                  <div className="flex-shrink-0">{c.logo}</div>
                  <span className="flex-1 text-gray-900 font-medium text-lg">{c.name}</span>
                  <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-gray-700 group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                </a>
              </Link>
            ))}
          </div>

          <div className="flex justify-center mt-12">
            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 rounded-xl text-base font-medium"
              onClick={() => window.open("https://app.getgrunt.co/sign-up", "_blank")}
            >
              See It In Action
            </Button>
          </div>
        </div>
      </main>

      <FooterGeneral />
    </div>
  );
}
