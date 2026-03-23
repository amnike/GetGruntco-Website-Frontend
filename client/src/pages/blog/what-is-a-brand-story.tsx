import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Link } from "wouter";
import { ArrowLeft, Clock, BookOpen } from "lucide-react";

function FadeIn({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`animate-in fade-in slide-in-from-bottom-4 duration-700 ${className}`}>
      {children}
    </div>
  );
}

const PILLARS = [
  {
    number: 1,
    question: "What problem did you discover?",
    why: "Why does this company exist?",
    desc: "Every great brand story starts with a moment when something felt wrong. Not a business plan — a frustration.",
    examples: [
      { brand: "Apple", text: "Computers were complicated and only made for engineers." },
      { brand: "Nike", text: "Running shoes were poorly designed — not built for actual athletes." },
      { brand: "Airbnb", text: "Hotels were overpriced and unavailable during big events." },
      { brand: "Tesla", text: "Electric cars were slow, ugly, and nobody took them seriously." },
    ],
  },
  {
    number: 2,
    question: "Why did this problem exist?",
    why: "Why hasn't anyone fixed this yet?",
    desc: "Great stories expose a broken system — one that's been accepted for so long, people stopped questioning it.",
    examples: [
      { brand: "Apple", text: "Large corporations controlled the computer industry and ignored design entirely." },
      { brand: "Tesla", text: "The car industry had zero incentive to move away from gasoline." },
      { brand: "Airbnb", text: "Hotels controlled supply and kept prices artificially high." },
      { brand: "Nike", text: "Shoe companies were run by businesspeople, not athletes." },
    ],
  },
  {
    number: 3,
    question: "What insight did you see that others missed?",
    why: "What did you understand that everyone else overlooked?",
    desc: "Every great founder had a simple but powerful realization — an obvious truth hiding in plain sight.",
    examples: [
      { brand: "Apple", text: "Computers should be beautiful and simple, not just functional." },
      { brand: "Tesla", text: "Electric cars can actually be faster and better than gas cars." },
      { brand: "Airbnb", text: "People will stay in a stranger's home — if trust is built first." },
      { brand: "Netflix", text: "People would rather stream instantly than drive to a store." },
    ],
  },
  {
    number: 4,
    question: "What are you fighting against?",
    why: "What are you rebelling against?",
    desc: "Every memorable brand has an enemy. It doesn't have to be a person — it's usually an outdated system or way of thinking.",
    examples: [
      { brand: "Apple", text: "The boring, beige corporate computer industry." },
      { brand: "Nike", text: "Mediocrity in sports and settling for average performance." },
      { brand: "Tesla", text: "The fossil fuel industry and the cars it built." },
      { brand: "Netflix", text: "The inconvenience of Blockbuster and video rental stores." },
    ],
  },
  {
    number: 5,
    question: "Why are you the right person to solve it?",
    why: "Why you?",
    desc: "People trust stories more when the founder has a personal connection to the problem. It doesn't have to be dramatic — just real.",
    examples: [
      { brand: "Nike", text: "Phil Knight was a runner. He understood what athletes actually needed." },
      { brand: "Apple", text: "Steve Jobs was obsessed with design and simplicity — it wasn't a strategy, it was who he was." },
      { brand: "Airbnb", text: "The founders were broke and rented out their own apartment. They lived the problem." },
      { brand: "Tesla", text: "Elon Musk was obsessed with sustainable energy long before it was popular." },
    ],
  },
  {
    number: 6,
    question: "What new approach did you create?",
    why: "What changed?",
    desc: "Now the product enters the story — but not as a product. As a new way of doing things.",
    examples: [
      { brand: "Apple", text: "The Macintosh made computers accessible to everyday people." },
      { brand: "Netflix", text: "Streaming replaced the entire concept of physical video rentals." },
      { brand: "Airbnb", text: "A marketplace where anyone could rent out their home to travelers." },
      { brand: "Tesla", text: "Electric cars that outperform gasoline vehicles in every way." },
    ],
  },
  {
    number: 7,
    question: "What future are you trying to create?",
    why: "What happens if we succeed?",
    desc: "The best brand stories don't end with a product. They end with a vision of a better world.",
    examples: [
      { brand: "Tesla", text: "A world powered entirely by sustainable energy." },
      { brand: "Nike", text: "Every athlete on earth reaching their full potential." },
      { brand: "Apple", text: "Technology that empowers creative people everywhere." },
      { brand: "Airbnb", text: "A world where anyone can feel at home, anywhere." },
    ],
  },
];

const ONE_LINERS = [
  { brand: "Apple", line: "Computers should be simple and beautiful for everyone." },
  { brand: "Tesla", line: "Electric cars can replace gasoline cars." },
  { brand: "Airbnb", line: "People can stay in each other's homes instead of hotels." },
  { brand: "Nike", line: "Every athlete deserves better performance gear." },
];

export default function BlogBrandStory() {
  return (
    <div className="min-h-screen bg-[#f8f6f1]">
      <Navbar />

      <main className="pt-28 sm:pt-32 pb-16">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

          <FadeIn>
            <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors mb-8">
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>

            <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
              <span className="inline-flex items-center gap-1.5 bg-amber-50 border border-amber-200 text-amber-700 px-3 py-1 rounded-full text-xs font-medium">
                <BookOpen className="w-3 h-3" />
                Brand Strategy
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                8 min read
              </span>
            </div>

            <h1 className="font-bold tracking-tight text-3xl sm:text-4xl md:text-5xl text-gray-900 leading-tight mb-6">
              What Is a Brand Story?<br />
              <span className="text-gray-400">The 7 Questions Every Great Brand Answers</span>
            </h1>

            <p className="text-lg text-gray-600 leading-relaxed mb-4">
              Apple. Nike. Tesla. Airbnb. The brands people remember all answer the same set of questions. When these pillars are present, the story spreads naturally. When they're missing, no amount of marketing budget can fix it.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-12">
              Here are the 7 questions that separate forgettable companies from iconic brands.
            </p>
          </FadeIn>

          <div className="space-y-12">
            {PILLARS.map((pillar) => (
              <FadeIn key={pillar.number}>
                <section className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                  <div className="bg-gray-900 px-6 py-4 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-white text-gray-900 flex items-center justify-center text-sm font-bold flex-shrink-0">
                      {pillar.number}
                    </div>
                    <h2 className="text-lg sm:text-xl font-semibold text-white">{pillar.question}</h2>
                  </div>

                  <div className="p-6">
                    <p className="text-gray-600 leading-relaxed mb-5">{pillar.desc}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                      {pillar.examples.map((ex) => (
                        <div key={ex.brand} className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{ex.brand}</span>
                          <p className="text-sm text-gray-700 mt-1.5 leading-relaxed">{ex.text}</p>
                        </div>
                      ))}
                    </div>

                    <div className="bg-gray-900 rounded-xl px-5 py-3.5">
                      <p className="text-sm text-gray-400">This answers:</p>
                      <p className="text-white font-semibold mt-0.5">"{pillar.why}"</p>
                    </div>
                  </div>
                </section>
              </FadeIn>
            ))}
          </div>

          <FadeIn>
            <section className="mt-16 mb-12">
              <h2 className="font-bold tracking-tight text-2xl sm:text-3xl text-gray-900 mb-6">The Formula Behind Every Famous Brand Story</h2>
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                <ol className="space-y-3">
                  {PILLARS.map((p) => (
                    <li key={p.number} className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">{p.number}</span>
                      <span className="text-gray-700">{p.question}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </section>
          </FadeIn>

          <FadeIn>
            <section className="mb-16">
              <h2 className="font-bold tracking-tight text-2xl sm:text-3xl text-gray-900 mb-3">The Real Test of a Great Story</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                A strong brand story can be explained in one sentence. If it can't be said quickly, people won't repeat it.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ONE_LINERS.map((item) => (
                  <div key={item.brand} className="bg-white rounded-xl border border-gray-200 p-5">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{item.brand}</span>
                    <p className="text-gray-900 font-medium mt-2 leading-snug">"{item.line}"</p>
                  </div>
                ))}
              </div>
            </section>
          </FadeIn>

          <FadeIn>
            <section className="bg-gray-900 rounded-2xl p-8 text-center">
              <h2 className="font-bold tracking-tight text-2xl text-white mb-3">What's Next?</h2>
              <p className="text-gray-400 leading-relaxed max-w-xl mx-auto mb-6">
                There are 5 specific types of brand stories that almost every billion-dollar company falls into — rebellion, secret discovery, movement, underdog, and more. Once you recognize them, you can design your brand story intentionally instead of discovering it accidentally.
              </p>
              <p className="text-sm text-gray-500">Coming soon on the Grunt blog.</p>
            </section>
          </FadeIn>

        </article>
      </main>

      <FooterGeneral />
    </div>
  );
}
