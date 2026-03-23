import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { ArrowLeft, MapPin, Clock, Globe, CheckCircle2, Loader2, Sparkles, TrendingUp } from "lucide-react";
import { Link } from "wouter";
import { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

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

const formSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().optional(),
  location: z.string().optional(),
  linkedinUrl: z.string().optional(),
  portfolioUrl: z.string().optional(),
  whyInterested: z.string().min(20, "Please tell us a bit more (at least 20 characters)"),
  relevantExperience: z.string().optional(),
  languageComfort: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function BusinessDeveloperJob() {
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLElement>(null);
  const { toast } = useToast();

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      location: "",
      linkedinUrl: "",
      portfolioUrl: "",
      whyInterested: "",
      relevantExperience: "",
      languageComfort: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: FormData) => {
      await apiRequest("POST", "/api/job-applications", {
        ...data,
        jobSlug: "business-developer",
      });
    },
    onSuccess: () => {
      setSubmitted(true);
      toast({ title: "Application submitted!", description: "We will review it and get back to you." });
    },
    onError: () => {
      toast({ title: "Something went wrong", description: "Please try again.", variant: "destructive" });
    },
  });

  const onSubmit = (data: FormData) => mutation.mutate(data);

  return (
    <div className="min-h-screen bg-[#f8f6f1]">
      <Navbar />

      <section className="pt-28 sm:pt-32 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <Link href="/careers" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 transition-colors mb-8">
              <ArrowLeft className="w-4 h-4" /> Back to Careers
            </Link>
          </FadeIn>

          <FadeIn delay={100}>
            <div className="inline-block px-4 py-1.5 rounded-full bg-white border border-gray-200 text-xs font-mono uppercase tracking-widest text-gray-500 mb-6">
              Early Career Opportunity
            </div>
            <h1 className="font-bold tracking-tight text-3xl sm:text-4xl md:text-5xl text-gray-900 leading-tight mb-4">
              Business Developer
            </h1>
            <div className="flex flex-wrap gap-4 mb-8">
              <span className="inline-flex items-center gap-1.5 text-sm text-gray-500">
                <Clock className="w-4 h-4" /> Early Career
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm text-gray-500">
                <MapPin className="w-4 h-4" /> Hybrid
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm text-gray-500">
                <MapPin className="w-4 h-4" /> Egypt
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm text-gray-500">
                <Globe className="w-4 h-4" /> Arabic & English
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                <Sparkles className="w-4 h-4" /> Perfect for aspiring sales leaders
              </span>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <FadeIn delay={200}>
            <div className="bg-white rounded-xl border border-gray-200 p-6 sm:p-10">
              <p className="text-base text-gray-600 leading-relaxed mb-8">
                We are building an AI-powered platform for e-commerce businesses and looking for a Business Developer to go out and bring in new clients across Egypt. This is a ground-floor opportunity at a fast-growing startup — you will be our first sales hire.
              </p>
              <p className="text-sm text-gray-500 leading-relaxed mb-10">
                This role is ideal for someone breaking into a sales career who wants to learn by doing, not by sitting in a classroom. If you are hungry, resourceful, and want to build something real — this is for you.
              </p>

              <h2 className="font-bold tracking-tight text-xl text-gray-900 mb-4">What you will be doing</h2>
              <ul className="space-y-3 mb-10">
                {[
                  "Identify and reach out to potential clients — e-commerce stores, agencies, and business owners across Egypt",
                  "Meet prospects in person, present the product, and close deals",
                  "Build and manage a pipeline of leads from scratch",
                  "Attend events, conferences, and networking meetups to represent the company",
                  "Work directly with the founder to shape the sales playbook",
                  "Provide market feedback to help improve the product and positioning",
                ].map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-gray-600 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>

              <h2 className="font-bold tracking-tight text-xl text-gray-900 mb-4">Who this is for</h2>
              <ul className="space-y-3 mb-10">
                {[
                  "Someone early in their career who wants to break into sales",
                  "Comfortable meeting new people and having conversations face-to-face",
                  "Self-motivated — you do not wait to be told what to do",
                  "Excited about working at a startup where your work directly shapes the company",
                  "Comfortable communicating in Arabic and English",
                  "Based in Egypt and willing to travel locally for client meetings",
                ].map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-gray-600 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 mb-10">
                <p className="text-sm text-emerald-800 font-medium mb-2">No sales experience required</p>
                <p className="text-sm text-emerald-700 leading-relaxed">
                  What matters is drive, initiative, and a genuine desire to learn. We will teach you the rest.
                </p>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 mb-10">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-4 h-4 text-blue-600" />
                  <p className="text-sm text-blue-800 font-medium">Growth path: Head of Sales</p>
                </div>
                <p className="text-sm text-blue-700 leading-relaxed">
                  This role is designed to grow. As you prove yourself and the team expands, this position naturally evolves into Head of Sales. You will not just be selling — you will be building the sales function from the ground up.
                </p>
              </div>

              <h2 className="font-bold tracking-tight text-xl text-gray-900 mb-4">What you will gain</h2>
              <ul className="space-y-3 mb-10">
                {[
                  "Real-world sales experience at an AI startup",
                  "Direct mentorship from the founder",
                  "A clear path to a leadership role as the company grows",
                  "Ownership of the entire sales process from day one",
                  "Exposure to the AI and SaaS industry",
                ].map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-gray-600 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>

              <p className="text-base text-gray-600 leading-relaxed">
                If you are hungry to build a career in sales, love talking to people, and want to grow with a startup — we would love to hear from you.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section ref={formRef} className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <h2 className="font-bold tracking-tight text-2xl sm:text-3xl text-gray-900 leading-tight mb-2">
              Apply for this role
            </h2>
            <p className="text-sm text-gray-500 mb-10">
              Fill out the form below. We read every application.
            </p>
          </FadeIn>

          {submitted ? (
            <FadeIn>
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-8 sm:p-12 text-center">
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
                <h3 className="font-bold tracking-tight text-xl text-gray-900 mb-2">Application received!</h3>
                <p className="text-sm text-gray-600 leading-relaxed max-w-md mx-auto">
                  Thank you for your interest. We will review your application and get back to you soon.
                </p>
              </div>
            </FadeIn>
          ) : (
            <FadeIn delay={100}>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name *</label>
                    <input
                      {...register("fullName")}
                      className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                      placeholder="Your full name"
                    />
                    {errors.fullName && <p className="text-xs text-red-500 mt-1">{errors.fullName.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Email *</label>
                    <input
                      {...register("email")}
                      type="email"
                      className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                      placeholder="you@email.com"
                    />
                    {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone</label>
                    <input
                      {...register("phone")}
                      className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                      placeholder="+20 xxx xxx xxxx"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Location</label>
                    <input
                      {...register("location")}
                      className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                      placeholder="City, Egypt"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">LinkedIn Profile</label>
                    <input
                      {...register("linkedinUrl")}
                      className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                      placeholder="linkedin.com/in/yourprofile"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Portfolio / Website</label>
                    <input
                      {...register("portfolioUrl")}
                      className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                      placeholder="Any relevant link"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    How comfortable are you communicating in Arabic and English?
                  </label>
                  <select
                    {...register("languageComfort")}
                    className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  >
                    <option value="">Select an option</option>
                    <option value="Both fluent">Fluent in both Arabic and English</option>
                    <option value="Strong Arabic, conversational English">Strong Arabic, conversational English</option>
                    <option value="Strong English, conversational Arabic">Strong English, conversational Arabic</option>
                    <option value="Fluent Arabic only">Fluent in Arabic only</option>
                    <option value="Fluent English only">Fluent in English only</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Why are you interested in this role? *
                  </label>
                  <p className="text-xs text-gray-400 mb-2">
                    Tell us what excites you about sales, startups, or building something from scratch. A few sentences is fine.
                  </p>
                  <textarea
                    {...register("whyInterested")}
                    rows={5}
                    className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent resize-y"
                    placeholder="I am interested because..."
                  />
                  {errors.whyInterested && <p className="text-xs text-red-500 mt-1">{errors.whyInterested.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Any relevant experience? (optional)
                  </label>
                  <p className="text-xs text-gray-400 mb-2">
                    This could be freelance work, part-time sales, university clubs, events you organized, or anything where you convinced someone to take action.
                  </p>
                  <textarea
                    {...register("relevantExperience")}
                    rows={4}
                    className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent resize-y"
                    placeholder="Any relevant experience you would like to share..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={mutation.isPending}
                  className="w-full sm:w-auto bg-gray-900 hover:bg-gray-800 disabled:bg-gray-400 text-white font-semibold py-3 px-10 rounded-full transition-colors text-sm inline-flex items-center justify-center gap-2"
                >
                  {mutation.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Submitting...
                    </>
                  ) : (
                    "Submit Application"
                  )}
                </button>
              </form>
            </FadeIn>
          )}
        </div>
      </section>

      <FooterGeneral />
    </div>
  );
}