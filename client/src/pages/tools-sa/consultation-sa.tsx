import { useState } from "react";
import { NavbarAr } from "@/components/navbar-ar";
import { FooterAr } from "@/components/footer-ar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowRight, Calendar, CheckCircle2, Users, Loader2, Phone, Mail, Building2 } from "lucide-react";
import { Link } from "wouter";
import { apiRequest } from "@/lib/queryClient";

export default function FreeConsultationSA() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    industry: "",
    businessSize: "",
    currentChallenges: "",
    goals: "",
    preferredTime: "",
    howHeard: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = "الاسم مطلوب";
    } else {
      const nameParts = formData.name.trim().split(/\s+/);
      if (nameParts.length < 2 || nameParts.some(p => p.length < 2)) {
        newErrors.name = "الرجاء كتابة اسمك الكامل";
      }
    }
    
    if (!formData.email.trim()) {
      newErrors.email = "البريد الإلكتروني مطلوب";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "صيغة البريد الإلكتروني غير صحيحة";
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = "رقم الجوال مطلوب";
    }
    
    if (!formData.currentChallenges.trim()) {
      newErrors.currentChallenges = "الرجاء وصف التحديات الحالية";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    try {
      await apiRequest("POST", "/api/tools/capture-lead", {
        name: formData.name,
        email: formData.email,
        toolName: "consultation",
        locale: "sa",
      });
      
      setIsSubmitted(true);
    } catch (error) {
      console.error("Submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen" style={{ backgroundColor: "#f8f6f1" }} dir="rtl">
        <NavbarAr region="sa" />
        
        <section className="pt-32 pb-20 px-8">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-white rounded-2xl p-12 shadow-sm border border-gray-100">
              <div className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center" style={{ backgroundColor: "#95c11f" }}>
                <CheckCircle2 className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-4">تم استلام طلب الاستشارة!</h1>
              <p className="text-gray-600 mb-8">
                شكراً لاهتمامك بالاستشارة المجانية. فريقنا بيراجع معلوماتك ويتواصل معك خلال 24-48 ساعة عمل عشان نحدد موعد الجلسة.
              </p>
              <div className="bg-gray-50 rounded-xl p-6 mb-8">
                <h3 className="font-medium text-gray-900 mb-4">إيش اللي بيصير بعدين؟</h3>
                <div className="space-y-3 text-right">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-green-600 text-sm font-medium">1</span>
                    </div>
                    <p className="text-gray-600">فريقنا يراجع معلومات عملك</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-green-600 text-sm font-medium">2</span>
                    </div>
                    <p className="text-gray-600">بنتصل أو نرسلك إيميل عشان نحدد وقت مناسب</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-green-600 text-sm font-medium">3</span>
                    </div>
                    <p className="text-gray-600">استشارة 30 دقيقة لمناقشة احتياجاتك والحلول</p>
                  </div>
                </div>
              </div>
              <Link href="/sa/tools">
                <Button variant="outline" className="ml-4">
                  <ArrowRight className="w-4 h-4 ml-2" />
                  رجوع للأدوات
                </Button>
              </Link>
              <Link href="/sa">
                <Button style={{ backgroundColor: "#95c11f" }} className="text-white">
                  استكشف حلولنا
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <FooterAr region="sa" />
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f8f6f1" }} dir="rtl">
      <NavbarAr region="sa" />
      
      <section className="pt-32 pb-8 px-8">
        <div className="max-w-4xl mx-auto">
          <Link href="/sa/tools" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8">
            <ArrowRight className="w-4 h-4" />
            رجوع للأدوات المجانية
          </Link>

          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 rounded-xl" style={{ backgroundColor: "#95c11f" }}>
              <Users className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-gray-900">استشارة أعمال مجانية</h1>
              <p className="text-gray-600 mt-1">احجز جلسة استراتيجية مجانية 30 دقيقة مع خبرائنا</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 px-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold tracking-tight text-gray-900 mb-6">اطلب استشارتك المجانية</h2>
              
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name" className="text-sm font-medium text-gray-700">الاسم الكامل *</Label>
                    <Input
                      id="name"
                      placeholder="محمد عبدالله"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={`mt-1 ${errors.name ? "border-red-500" : ""}`}
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-sm font-medium text-gray-700">البريد الإلكتروني *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="mohammed@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`mt-1 ${errors.email ? "border-red-500" : ""}`}
                      dir="ltr"
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="phone" className="text-sm font-medium text-gray-700">رقم الجوال *</Label>
                    <Input
                      id="phone"
                      placeholder="+966 5X XXX XXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className={`mt-1 ${errors.phone ? "border-red-500" : ""}`}
                      dir="ltr"
                    />
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                  </div>
                  <div>
                    <Label htmlFor="company" className="text-sm font-medium text-gray-700">اسم الشركة</Label>
                    <Input
                      id="company"
                      placeholder="شركتك"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="mt-1"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="industry" className="text-sm font-medium text-gray-700">المجال</Label>
                    <Input
                      id="industry"
                      placeholder="مثال: تجارة إلكترونية، صحة، SaaS"
                      value={formData.industry}
                      onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-700">حجم العمل</Label>
                    <Select value={formData.businessSize} onValueChange={(value) => setFormData({ ...formData, businessSize: value })}>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="اختر الحجم" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="solo">فردي / فريلانسر</SelectItem>
                        <SelectItem value="small">صغير (2-10 موظفين)</SelectItem>
                        <SelectItem value="medium">متوسط (11-50 موظف)</SelectItem>
                        <SelectItem value="large">كبير (50+ موظف)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="currentChallenges" className="text-sm font-medium text-gray-700">تحديات العمل الحالية *</Label>
                  <Textarea
                    id="currentChallenges"
                    placeholder="إيش التحديات الرئيسية اللي تواجهها في عملك الحين؟"
                    value={formData.currentChallenges}
                    onChange={(e) => setFormData({ ...formData, currentChallenges: e.target.value })}
                    className={`mt-1 min-h-[100px] ${errors.currentChallenges ? "border-red-500" : ""}`}
                  />
                  {errors.currentChallenges && <p className="text-red-500 text-xs mt-1">{errors.currentChallenges}</p>}
                </div>

                <div>
                  <Label htmlFor="goals" className="text-sm font-medium text-gray-700">أهداف العمل</Label>
                  <Textarea
                    id="goals"
                    placeholder="إيش تتمنى تحقق في الـ6-12 شهر الجاية؟"
                    value={formData.goals}
                    onChange={(e) => setFormData({ ...formData, goals: e.target.value })}
                    className="mt-1 min-h-[80px]"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-700">الوقت المفضل للتواصل</Label>
                    <Select value={formData.preferredTime} onValueChange={(value) => setFormData({ ...formData, preferredTime: value })}>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="اختر الوقت" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="morning">الصباح (9ص-12م)</SelectItem>
                        <SelectItem value="afternoon">بعد الظهر (12م-5م)</SelectItem>
                        <SelectItem value="evening">المساء (5م-8م)</SelectItem>
                        <SelectItem value="anytime">أي وقت</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="howHeard" className="text-sm font-medium text-gray-700">كيف سمعت عنا؟</Label>
                    <Input
                      id="howHeard"
                      placeholder="مثال: قوقل، إحالة، سوشيال ميديا"
                      value={formData.howHeard}
                      onChange={(e) => setFormData({ ...formData, howHeard: e.target.value })}
                      className="mt-1"
                    />
                  </div>
                </div>

                <Button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="w-full text-white font-medium py-6 mt-4"
                  style={{ backgroundColor: "#95c11f" }}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 ml-2 animate-spin" />
                      جاري إرسال الطلب...
                    </>
                  ) : (
                    <>
                      <Calendar className="w-5 h-5 ml-2" />
                      اطلب استشارة مجانية
                    </>
                  )}
                </Button>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-bold tracking-tight text-lg text-gray-900 mb-4">إيش بتحصل</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600 text-sm">جلسة 30 دقيقة فردية مع خبير</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600 text-sm">تحليل عمل مخصص</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600 text-sm">استراتيجيات نمو قابلة للتنفيذ</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600 text-sm">فرص أتمتة بالذكاء الاصطناعي</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600 text-sm">ما في التزام، مجانية 100%</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-bold tracking-tight text-lg text-gray-900 mb-4">تواصل معنا مباشرة</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-600 text-sm" dir="ltr">hello@gruntai.com</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-600 text-sm" dir="ltr">+966 XX XXX XXXX</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Building2 className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-600 text-sm">متاح الأحد-الخميس، 9ص-6م</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FooterAr region="sa" />
    </div>
  );
}
