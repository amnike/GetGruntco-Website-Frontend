import { SpeakToExpertModal } from "@/components/speak-to-expert-modal";
import { Navbar } from "@/components/navbar-general";
import { useSEO } from "@/hooks/use-seo";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ArrowRight, CheckCircle2, Zap, Clock, Smartphone, Globe, ShoppingCart, MessageSquare, Star, Users, Truck, Headphones, Store, QrCode, Ticket, BarChart3, Bell, Palette, MapPin, CreditCard, Package, ClipboardList } from "lucide-react";
import { useState, useEffect, useRef } from "react";

function FadeIn({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.12 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className={`outline-none transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"} ${className}`}>
      {children}
    </div>
  );
}

const FEATURES = [
  { icon: Globe, title: "Website", desc: "Professional website for your restaurant or store" },
  { icon: Truck, title: "Delivery Service", desc: "Integration with top delivery companies" },
  { icon: Store, title: "Pickup & Dine-in", desc: "Branch pickup, drive-thru, and table service" },
  { icon: Headphones, title: "Call Center", desc: "Phone orders managed from one dashboard" },
  { icon: Clock, title: "Queue & Reservations", desc: "Waitlist and table booking management" },
  { icon: Package, title: "Scheduled Orders", desc: "Accept pre-orders and scheduled deliveries" },
  { icon: Star, title: "Loyalty Program", desc: "Points, discounts, and cashback rewards" },
  { icon: QrCode, title: "QR Code Menus", desc: "Digital menus customers scan at the table" },
  { icon: BarChart3, title: "Marketing Tools", desc: "Campaigns, analytics, and customer insights" },
  { icon: Ticket, title: "Discount Coupons", desc: "Create and track promotional offers" },
  { icon: MessageSquare, title: "Experience Rating", desc: "Collect and manage customer feedback" },
  { icon: Bell, title: "Notifications", desc: "SMS, email, and push notifications to customers" },
  { icon: Palette, title: "Design Customization", desc: "Your brand colors, logo, and style" },
  { icon: Smartphone, title: "Mobile Login", desc: "Customers log in with their phone number" },
  { icon: ClipboardList, title: "Branch Management", desc: "Manage multiple locations from one place" },
  { icon: MapPin, title: "Delivery Zones", desc: "Define and manage delivery areas per branch" },
  { icon: CreditCard, title: "POS Integration", desc: "Connect with your existing point-of-sale" },
  { icon: Users, title: "Driver Management", desc: "Track your own fleet with the driver app" },
];

const FAQ_ITEMS = [
  {
    q: "What is included in the Basic Plan?",
    a: "The Basic Plan includes everything you need to run your restaurant or store online: website, delivery and pickup services, dine-in ordering, call center, queue management, reservations, loyalty program, QR code menus, marketing tools, and more. Additional branches are +SAR 600/year.",
  },
  {
    q: "How much does the mobile app cost?",
    a: "The mobile app is an optional add-on at +SAR 1,000. The Basic Plan is SAR 250/month (or SAR 3,000/year paid annually).",
  },
  {
    q: "Can I manage multiple branches?",
    a: "Yes. You can add additional branches for +SAR 600/year per branch. Each branch gets its own delivery zones, staff, and management dashboard.",
  },
  {
    q: "Do I need a separate POS system?",
    a: "No — Order integrates with major POS systems. If you already have one, we can connect it. If not, the built-in order management works standalone.",
  },
  {
    q: "How do delivery integrations work?",
    a: "We connect with the best delivery companies in your region. You can also manage your own fleet with our dedicated driver app.",
  },
  {
    q: "Is there a loyalty program?",
    a: "Yes. A flexible loyalty program is included. Offer points, discounts, cashback, and special promotions to keep customers coming back.",
  },
  {
    q: "Can customers order without downloading an app?",
    a: "Yes. Customers can order through your website, QR code menus, or by phone. The mobile app is an optional upgrade for your brand.",
  },
];

export default function BuildApp() {
  const [showModal, setShowModal] = useState(false);
  useSEO({ title: "Order — Restaurant & Store Management Platform", description: "One plan to manage everything. Delivery, pickup, dine-in, loyalty, QR menus, and more — trusted by thousands of restaurants and stores.", path: "/build-app" });

  return (
    <div className="min-h-screen overflow-x-hidden" dir="ltr">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 px-4 sm:px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6 flex justify-center">
            <div className="inline-flex items-center gap-2 bg-gray-900 text-white px-4 py-1.5 rounded-full text-xs font-medium tracking-wide shadow-sm">
              <Zap className="w-3 h-3 text-orange-400" />
              For Restaurants & Stores
            </div>
          </div>
          <h1 className="font-bold tracking-tight text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight mb-6">
            Join thousands of restaurants
            <span className="block text-orange-500">and stores that trust Order.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            One plan is all you need to manage everything effortlessly and grow with confidence.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
            <Button
              onClick={() => window.open("https://app.getgrunt.co/", "_blank")}
              className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8 py-3 text-base"
            >
              Subscribe Now
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              onClick={() => setShowModal(true)}
              className="rounded-full px-8 py-3 text-base border-gray-300"
            >
              Speak to an expert
            </Button>
          </div>
          <p className="text-sm text-gray-400">Trusted by restaurants, cafés, and retail stores across the region</p>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 sm:py-28 px-4 sm:px-8 bg-white">
        <div className="max-w-2xl mx-auto text-center">
          <FadeIn>
            <p className="text-sm font-semibold text-orange-500 uppercase tracking-widest mb-4">Basic Plan</p>
            <h2 className="font-bold tracking-tight text-4xl sm:text-5xl text-gray-900 leading-tight mb-4">
              Start your business with confidence.
            </h2>
            <p className="text-gray-500 text-lg mb-10 max-w-xl mx-auto">
              All the tools you need to manage orders and connect with payment and delivery services — in one plan.
            </p>
          </FadeIn>

          <FadeIn>
            <div className="bg-[#f8f6f1] rounded-[24px] p-8 sm:p-10 border border-gray-100">
              <div className="flex items-baseline justify-center gap-2 mb-2">
                <span className="text-5xl sm:text-6xl font-bold text-gray-900">250</span>
                <span className="text-lg text-gray-500">/ Month</span>
              </div>
              <p className="text-gray-400 text-sm mb-6">3,000 Paid annually</p>
              <p className="text-xs text-gray-400 mb-6">Additional branches: + SAR 600 / year</p>
              <Button
                onClick={() => window.open("https://app.getgrunt.co/", "_blank")}
                className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-10 py-3 text-base font-semibold w-full sm:w-auto"
              >
                Subscribe Now
              </Button>
              <p className="text-xs text-gray-400 mt-4">Mobile app add-on: + SAR 1,000</p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 bg-[#f8f6f1]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-3">
              Everything you need.
            </h2>
            <p className="text-gray-500 text-lg">All included in your Basic Plan.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <FadeIn key={title}>
                <div className="bg-white rounded-[20px] p-5 border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5 text-orange-500" />
                  </div>
                  <p className="font-semibold text-gray-900 mb-1">{title}</p>
                  <p className="text-sm text-gray-500">{desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Section: Loyalty */}
      <section className="py-20 sm:py-24 px-4 sm:px-8 bg-white">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <FadeIn>
            <div>
              <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-4 leading-tight">
                Strengthen your relationship with your customers.
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-6">
                Retain your existing customers and encourage repeat purchases with a flexible loyalty program. Offer discounts and points in more ways than one — plus marketing solutions like discount coupons, cashback, and platform integrations.
              </p>
              <ul className="space-y-3">
                {["Points & rewards system", "Discount coupons & cashback", "Automated marketing campaigns", "Customer segmentation"].map((item) => (
                  <li key={item} className="flex gap-3 text-gray-600">
                    <CheckCircle2 className="w-5 h-5 text-orange-500 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
          <FadeIn>
            <div className="bg-[#f8f6f1] rounded-[24px] p-8 border border-gray-100">
              <div className="space-y-4">
                <div className="bg-white rounded-xl p-4 border border-gray-100">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-gray-900">Loyalty Points</span>
                    <span className="text-xs text-orange-500 font-medium">Active</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-orange-500 rounded-full" style={{ width: "72%" }} />
                  </div>
                  <p className="text-xs text-gray-400 mt-2">1,240 customers enrolled this month</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-gray-100">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-gray-900">Coupon Redemptions</span>
                    <span className="text-xs text-emerald-500 font-medium">+24%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: "58%" }} />
                  </div>
                  <p className="text-xs text-gray-400 mt-2">342 redemptions this week</p>
                </div>
                <div className="bg-white rounded-xl p-4 border border-gray-100">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-gray-900">Repeat Purchase Rate</span>
                    <span className="text-xs text-orange-500 font-medium">68%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-orange-500 rounded-full" style={{ width: "68%" }} />
                  </div>
                  <p className="text-xs text-gray-400 mt-2">Above industry average</p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Section: Delivery */}
      <section className="py-20 sm:py-24 px-4 sm:px-8 bg-[#f8f6f1]">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <FadeIn className="order-2 lg:order-1">
            <div className="bg-white rounded-[24px] p-8 border border-gray-100">
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                    <Truck className="w-5 h-5 text-orange-500" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Delivery Partner A</p>
                    <p className="text-xs text-gray-400">Connected — Live rates</p>
                  </div>
                  <span className="ml-auto text-xs text-emerald-500 font-medium">Active</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                    <Truck className="w-5 h-5 text-blue-500" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Delivery Partner B</p>
                    <p className="text-xs text-gray-400">Connected — Live rates</p>
                  </div>
                  <span className="ml-auto text-xs text-emerald-500 font-medium">Active</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-xl border border-orange-100">
                  <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Your Own Fleet</p>
                    <p className="text-xs text-gray-400">Driver management app enabled</p>
                  </div>
                  <span className="ml-auto text-xs text-orange-500 font-medium">12 drivers</span>
                </div>
              </div>
            </div>
          </FadeIn>
          <FadeIn className="order-1 lg:order-2">
            <div>
              <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-4 leading-tight">
                Offer delivery services to your customers.
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-6">
                We provide integration with the best delivery companies in the region, plus a dedicated driver management app if you have your own fleet.
              </p>
              <ul className="space-y-3">
                {["Multi-partner delivery integration", "Real-time delivery tracking", "Driver management app", "Delivery zone configuration"].map((item) => (
                  <li key={item} className="flex gap-3 text-gray-600">
                    <CheckCircle2 className="w-5 h-5 text-orange-500 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Section: Order Management */}
      <section className="py-20 sm:py-24 px-4 sm:px-8 bg-white">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <FadeIn>
            <div>
              <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-4 leading-tight">
                Receive and manage orders with ease.
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-6">
                Full control for you, so you can manage and receive orders from multiple channels: web, mobile app, POS, or call center — all in one place.
              </p>
              <ul className="space-y-3">
                {["Web orders", "Mobile app orders", "POS integration", "Call center orders", "QR code table orders"].map((item) => (
                  <li key={item} className="flex gap-3 text-gray-600">
                    <CheckCircle2 className="w-5 h-5 text-orange-500 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
          <FadeIn>
            <div className="bg-[#f8f6f1] rounded-[24px] p-8 border border-gray-100">
              <div className="space-y-3">
                {[
                  { label: "Web Orders", count: "142 today", status: "bg-emerald-500" },
                  { label: "App Orders", count: "89 today", status: "bg-blue-500" },
                  { label: "Call Center", count: "34 today", status: "bg-orange-500" },
                  { label: "QR Code", count: "67 today", status: "bg-violet-500" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between bg-white rounded-xl p-4 border border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className={`w-2.5 h-2.5 rounded-full ${item.status}`} />
                      <span className="text-sm font-medium text-gray-900">{item.label}</span>
                    </div>
                    <span className="text-xs text-gray-400">{item.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Section: Branch & Driver Apps */}
      <section className="py-20 sm:py-24 px-4 sm:px-8 bg-[#f8f6f1]">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <FadeIn className="order-2 lg:order-1">
            <div className="bg-white rounded-[24px] p-8 border border-gray-100">
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-4 bg-orange-50 rounded-xl border border-orange-100">
                  <div className="w-12 h-12 rounded-xl bg-orange-500 flex items-center justify-center">
                    <Store className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Branch Application</p>
                    <p className="text-sm text-gray-500">Order Manager — manage orders, transfer statuses, and control branches from one place.</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-xl border border-blue-100">
                  <div className="w-12 h-12 rounded-xl bg-blue-500 flex items-center justify-center">
                    <Truck className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Drivers App</p>
                    <p className="text-sm text-gray-500">Digital delivery experience — drivers receive orders and update status step by step until delivery.</p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
          <FadeIn className="order-1 lg:order-2">
            <div>
              <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-4 leading-tight">
                Built for your team, not just your customers.
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-6">
                Give your staff the tools they need. The Branch App lets managers control orders and products. The Drivers App turns deliveries into a fully digital experience.
              </p>
              <ul className="space-y-3">
                {["Branch order management", "Real-time status updates", "Driver route optimization", "Digital proof of delivery"].map((item) => (
                  <li key={item} className="flex gap-3 text-gray-600">
                    <CheckCircle2 className="w-5 h-5 text-orange-500 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 bg-white">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-3">Common questions</h2>
          </div>
          <Accordion type="single" collapsible className="space-y-2">
            {FAQ_ITEMS.map((item, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="bg-[#f8f6f1] border border-gray-100 rounded-[16px] px-6 overflow-hidden"
              >
                <AccordionTrigger className="text-left font-medium text-gray-900 py-5 hover:no-underline">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-gray-500 pb-5 leading-relaxed">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 sm:px-8 bg-[#111111]">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-white mb-4">
            Start managing orders today.
          </h2>
          <p className="text-gray-400 text-lg mb-8">One plan. All channels. Grow with confidence.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              onClick={() => window.open("https://app.getgrunt.co/", "_blank")}
              className="bg-orange-500 hover:bg-orange-600 text-white rounded-full px-8 py-3 text-base font-semibold"
            >
              Subscribe Now
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              onClick={() => setShowModal(true)}
              className="rounded-full px-8 py-3 text-base border-white/20 text-white hover:bg-white/10 hover:text-white"
            >
              Speak to an expert
            </Button>
          </div>
          <p className="text-xs text-gray-500 mt-6">Mobile app: +SAR 1,000 | Additional branches: +SAR 600/year</p>
        </div>
      </section>

      <FooterGeneral />
      {showModal && <SpeakToExpertModal onClose={() => setShowModal(false)} />}
    </div>
  );
}
