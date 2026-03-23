import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Link } from "wouter";
import { ArrowRight, BookOpen, Clock } from "lucide-react";

function FadeIn({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`animate-in fade-in slide-in-from-bottom-4 duration-700 ${className}`}>
      {children}
    </div>
  );
}

const BLOG_POSTS = [
  {
    slug: "what-is-a-brand-story",
    title: "What Is a Brand Story? The 7 Questions Every Great Brand Answers",
    excerpt: "Apple, Nike, Tesla, Airbnb — the brands people remember all answer the same 7 questions. Here's the formula behind every iconic brand story.",
    category: "Brand Strategy",
    readTime: "8 min read",
    date: "March 2026",
  },
];

export default function BlogIndex() {
  return (
    <div className="min-h-screen bg-[#f8f6f1]">
      <Navbar />

      <main className="pt-28 sm:pt-32 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          <FadeIn>
            <section className="text-center mb-16">
              <h1 className="font-bold tracking-tight text-4xl md:text-5xl text-gray-900 mb-4 leading-tight">
                The Grunt Blog
              </h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Practical advice on selling more, building your brand, and growing your business.
              </p>
            </section>
          </FadeIn>

          <div className="space-y-6">
            {BLOG_POSTS.map((post) => (
              <FadeIn key={post.slug}>
                <Link href={`/blog/${post.slug}`}>
                  <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8 hover:shadow-md hover:border-gray-300 transition-all cursor-pointer group">
                    <div className="flex items-center gap-3 text-sm text-gray-500 mb-4">
                      <span className="inline-flex items-center gap-1.5 bg-amber-50 border border-amber-200 text-amber-700 px-3 py-1 rounded-full text-xs font-medium">
                        <BookOpen className="w-3 h-3" />
                        {post.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        {post.readTime}
                      </span>
                      <span className="text-gray-300">·</span>
                      <span>{post.date}</span>
                    </div>
                    <h2 className="font-bold tracking-tight text-xl sm:text-2xl text-gray-900 mb-3 group-hover:text-gray-700 transition-colors leading-snug">
                      {post.title}
                    </h2>
                    <p className="text-gray-600 leading-relaxed mb-4">{post.excerpt}</p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-900 group-hover:gap-2.5 transition-all">
                      Read article <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>

        </div>
      </main>

      <FooterGeneral />
    </div>
  );
}
