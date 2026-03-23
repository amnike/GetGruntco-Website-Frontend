import { useEffect } from "react";
import { NavbarAr } from "@/components/navbar-ar";
import { FooterAr } from "@/components/footer-ar";
import { Link } from "wouter";
import { ArrowLeft, TrendingUp, Users } from "lucide-react";
import { SiZapier, SiMake, SiAirbnb, SiDropbox, SiNike } from "react-icons/si";

export default function TheDifferenceSa() {
  useEffect(() => {
    document.title = "الفرق - Grunt AI";
  }, []);

  const competitors = [
    { name: "Zapier", logo: "zapier", href: "/sa/compare/zapier" },
    { name: "Make.com", logo: "make", href: "/sa/compare/make" },
    { name: "N8N", logo: "n8n", href: "/sa/compare/n8n" },
    { name: "Respond.io", logo: "respondio", href: "/sa/compare/respond-io" },
    { name: "GoHighLevel", logo: "gohighlevel", href: "/sa/compare/gohighlevel" },
  ];

  const successStories = [
    {
      company: "Airbnb",
      logo: SiAirbnb,
      logoColor: "text-[#FF5A5F]",
      thought: "نحتاج صور أحسن للشقق",
      wanted: "المضيفين كانوا يبون ثقة وتواصل شخصي مع الضيوف",
      howTheyLearned: "المؤسسين سكنوا مع المضيفين وعاشوا التجربة بأنفسهم",
    },
    {
      company: "Nike",
      logo: SiNike,
      logoColor: "text-white",
      thought: "الرياضيين يحتاجون أحذية ركض أفضل",
      wanted: "العدائين كانوا يبون حذاء يحسسهم إنه جزء من رجلهم",
      howTheyLearned: "فيل نايت كان عداء ويكلم الرياضيين كل يوم في السباقات",
    },
    {
      company: "Dropbox",
      logo: SiDropbox,
      logoColor: "text-[#0061FF]",
      thought: "الناس تحتاج تخزين سحابي",
      wanted: "المستخدمين كانوا يبون الملفات تشتغل على كل أجهزتهم بسهولة",
      howTheyLearned: "المؤسس شاف أصحابه يعانون مع الفلاشات والإيميلات",
    },
  ];

  return (
    <div className="min-h-screen" dir="rtl">
      <NavbarAr region="sa" />
      
      <section className="bg-[#f8f6f1] pt-32 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-bold tracking-tight text-4xl md:text-5xl text-gray-900 mb-4">
            الفرق
          </h1>
          <p className="text-xl md:text-2xl text-gray-900 font-medium mb-4">
            ما نحن CRM ثاني، ولا أداة جمع عملاء، ولا أتمتة.
          </p>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            نحن نساعدك تتكلم مع عملائك عشان تعرف تبني إيش وتبيع إيش—عشان البزنس حقك يكبر فعلاً.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-bold tracking-tight text-2xl md:text-3xl text-gray-900 mb-3 text-center">
            في طريقتين للنمو
          </h2>
          <p className="text-gray-600 text-center mb-10 max-w-2xl mx-auto">
            أغلب الفرق وأصحاب البزنس الصغير يفشلون في الاثنين... لأنهم ما يعرفون يسألون الأسئلة الصح أو يسمعون الإشارات المهمة.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-bold tracking-tight text-2xl text-gray-900 mb-3">النمو الداخلي</h3>
              <p className="text-gray-600">
                خذ أكثر من اللي عندك. ارفع الأسعار، بيع أكثر للعملاء الحاليين، قلل الخسارة، وحسّن معدل التحويل.
              </p>
            </div>
            
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
              <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-amber-600" />
              </div>
              <h3 className="font-bold tracking-tight text-2xl text-gray-900 mb-3">النمو الخارجي</h3>
              <p className="text-gray-600">
                زد المدخلات. اجذب عملاء جدد، ادخل أسواق جديدة، أطلق منتجات جديدة. حجم أكبر، إيرادات أكثر.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-900 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-bold tracking-tight text-2xl md:text-3xl text-white mb-3 text-center">
            البزنس الناجح مبني على الاستماع
          </h2>
          <p className="text-gray-400 text-center mb-10 max-w-2xl mx-auto">
            أكبر الشركات نجحت لأنها تكلمت مع العملاء بشكل مستمر.
          </p>

          <div className="grid md:grid-cols-3 gap-4">
            {successStories.map((story) => (
              <div key={story.company} className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <div className="flex items-center gap-3 mb-4">
                  <story.logo className={`w-8 h-8 ${story.logoColor}`} />
                  <h3 className="font-semibold text-white">{story.company}</h3>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">فكروا إن</p>
                    <p className="text-sm text-gray-300">"{story.thought}"</p>
                  </div>
                  
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">العملاء كانوا يبون</p>
                    <p className="text-sm text-white">"{story.wanted}"</p>
                  </div>
                  
                  <div className="pt-2 border-t border-gray-700">
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">كيف عرفوا</p>
                    <p className="text-xs text-gray-400">{story.howTheyLearned}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f8f6f1] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-bold tracking-tight text-3xl text-gray-900 mb-8 text-center">
            شوف الفرق
          </h2>
          
          <div className="space-y-3 mb-12">
            {competitors.map((competitor) => (
              <Link key={competitor.name} href={competitor.href}>
                <div className="bg-white rounded-xl p-5 border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all cursor-pointer group flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                      {competitor.logo === "zapier" && <SiZapier className="w-5 h-5 text-orange-500" />}
                      {competitor.logo === "make" && <SiMake className="w-5 h-5 text-purple-600" />}
                      {competitor.logo === "n8n" && <span className="text-sm font-bold text-green-600">n8n</span>}
                      {competitor.logo === "respondio" && <span className="text-xs font-bold text-blue-600">R.io</span>}
                      {competitor.logo === "gohighlevel" && <span className="text-xs font-bold text-red-600">GHL</span>}
                    </div>
                    <span className="font-medium text-gray-900 text-lg">Grunt vs {competitor.name}</span>
                  </div>
                  <ArrowLeft className="w-5 h-5 text-gray-400 group-hover:text-primary group-hover:-translate-x-1 transition-all" />
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center">
            <Link href="/sa#demo-section">
              <button className="bg-primary text-white font-semibold px-8 py-3 rounded-xl hover:bg-primary/90 transition-colors">
                شوفها شغالة
              </button>
            </Link>
          </div>
        </div>
      </section>
      
      <FooterAr region="sa" />
    </div>
  );
}
