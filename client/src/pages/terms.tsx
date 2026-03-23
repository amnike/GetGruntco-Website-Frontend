import { useEffect } from "react";
import { Link } from "wouter";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";

export default function Terms() {
  useEffect(() => {
    document.title = "Grunt - Terms of Service";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#f8f6f1]">
      <Navbar />

      <main className="pt-28 sm:pt-32 pb-16 px-4 sm:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 sm:p-12">
            <h1 className="font-bold tracking-tight text-3xl sm:text-4xl text-gray-900 mb-2">Terms of Service</h1>
            <p className="text-gray-500 mb-10">Last updated: February 17, 2026</p>

            <div className="space-y-10 text-gray-600 leading-relaxed">
              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">1. Acceptance of Terms</h2>
                <p className="mb-4">
                  These Terms of Service ("Terms") govern your use of the Grunt conversion intelligence platform, website, and related services (the "Services"). By creating an account or using Grunt, you agree to these Terms.
                </p>
                <p>
                  If you are using Grunt on behalf of a business, you confirm that you have authority to bind that business to these Terms.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">2. What Grunt Does</h2>
                <p className="mb-4">
                  Grunt is a conversion intelligence platform for e-commerce stores. Our Services include:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Behavioral analysis of anonymous visitor interactions on your store</li>
                  <li>Automated diagnosis of conversion blockers</li>
                  <li>Theme template modifications deployed through your platform's official API</li>
                  <li>One-click rollback on every deployed fix</li>
                  <li>A/B testing and auto-deployment (on eligible plans)</li>
                  <li>Conversion reports and behavioral insights</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">3. Your Account</h2>
                <p className="mb-4">You agree to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Provide accurate information when creating your account</li>
                  <li>Keep your login credentials secure</li>
                  <li>Notify us immediately if you suspect unauthorized access</li>
                  <li>Be responsible for all activity that occurs under your account</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">4. Plans and Billing</h2>

                <h3 className="text-lg font-medium text-gray-800 mb-3">Plans</h3>
                <p className="mb-4">Grunt offers three plans:</p>
                <ul className="list-disc pl-6 space-y-2 mb-6">
                  <li><strong>Free:</strong> $0/month. 2 fixes, 1 monitored page. No credit card required.</li>
                  <li><strong>Pro:</strong> $19/month. 10 fixes, all pages monitored, 24/7 continuous monitoring.</li>
                  <li><strong>Max:</strong> $199/month. Full suite including A/B testing, auto-deploy, and priority support.</li>
                </ul>
                <p className="mb-4">
                  Pricing may vary by region. Current pricing is always displayed on our <Link href="/pricing" className="text-emerald-600 hover:underline">pricing page</Link>.
                </p>

                <h3 className="text-lg font-medium text-gray-800 mb-3">Billing</h3>
                <p className="mb-4">
                  Paid plans are billed monthly through Stripe. Your subscription automatically renews each month unless you cancel before the next billing date.
                </p>

                <h3 className="text-lg font-medium text-gray-800 mb-3">Cancellation</h3>
                <p className="mb-4">
                  You can cancel anytime from your dashboard. When you cancel, you keep access until the end of your current billing period. No refunds are issued for partial months.
                </p>

                <h3 className="text-lg font-medium text-gray-800 mb-3">Free Plan</h3>
                <p>
                  The free plan has no time limit. You can use it indefinitely. No credit card is required to start.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">5. Store Access and Permissions</h2>
                <p className="mb-4">
                  By connecting your e-commerce store to Grunt, you authorize us to:
                </p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>Install a lightweight tracking pixel on your store (under 5KB, loads asynchronously)</li>
                  <li>Read your theme template files to understand your store's structure</li>
                  <li>Write modifications to your theme template files to deploy fixes</li>
                </ul>
                <p className="mb-4">
                  You acknowledge that:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>All fixes are deployed as standard template changes through your platform's official API</li>
                  <li>A complete backup of your original theme is saved before any modification</li>
                  <li>Every fix can be rolled back with one click at any time</li>
                  <li>If you uninstall Grunt, previously deployed fixes remain as standard theme code</li>
                  <li>Grunt does not access customer data, orders, payments, inventory, or account settings</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">6. Behavioral Data</h2>
                <p className="mb-4">
                  Grunt collects anonymous behavioral data from your store's visitors (cursor patterns, scroll behavior, hover duration, click timing, exit signals). This data:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Is fully anonymous and cannot identify individual visitors</li>
                  <li>Is used solely to diagnose conversion issues and generate fixes for your store</li>
                  <li>May be used in aggregate to improve Grunt's behavioral intelligence engine</li>
                  <li>Is never sold to third parties</li>
                  <li>Is deleted within 30 days of account closure</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">7. Patent-Pending Technology</h2>
                <p>
                  Grunt's behavioral intelligence technology is patent-pending. You may not reverse-engineer, decompile, or attempt to extract the algorithms, models, or methods used by our platform.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">8. Acceptable Use</h2>
                <p className="mb-4">You agree not to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Use Grunt to collect personal data about your store's visitors beyond what our platform provides</li>
                  <li>Attempt to re-identify anonymous behavioral data</li>
                  <li>Interfere with or disrupt Grunt's services or infrastructure</li>
                  <li>Use Grunt on stores that sell illegal products or services</li>
                  <li>Resell or redistribute Grunt's services without written authorization</li>
                  <li>Misrepresent Grunt's capabilities or results to third parties</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">9. Intellectual Property</h2>
                <p className="mb-4">
                  Grunt's platform, behavioral intelligence engine, algorithms, reports, and all related intellectual property belong to us. Your subscription grants you a license to use the Services, not ownership of any part of them.
                </p>
                <p>
                  You retain full ownership of your store, your theme, your content, and any modifications Grunt deploys to your theme. Deployed fixes become part of your store's standard theme code.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">10. Disclaimer of Warranties</h2>
                <p className="uppercase text-sm">
                  Grunt is provided "as is" and "as available." We do not guarantee specific conversion improvements, revenue increases, or sales results. Results vary based on your store, traffic, products, and market conditions. We disclaim all warranties, express or implied, including warranties of merchantability, fitness for a particular purpose, and non-infringement.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">11. Limitation of Liability</h2>
                <p className="uppercase text-sm">
                  To the maximum extent permitted by law, Grunt shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, revenue, data, or business opportunities arising from your use of our services. Our total liability shall not exceed the amount you paid us in the twelve months preceding the claim.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">12. Rollback and Fix Safety</h2>
                <p className="mb-4">
                  While we design every fix to improve your store's conversion performance, we cannot guarantee that every fix will produce positive results for every store. That's why:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Every fix includes one-click rollback</li>
                  <li>Your original theme is always preserved separately</li>
                  <li>On applicable plans, A/B testing lets you validate fixes before full deployment</li>
                  <li>You can review and approve fixes before they go live (on applicable plans)</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">13. Termination</h2>
                <p className="mb-4">
                  You can stop using Grunt at any time by uninstalling the app from your store. We may suspend or terminate your account if you violate these Terms.
                </p>
                <p>Upon termination:</p>
                <ul className="list-disc pl-6 space-y-2 mt-3">
                  <li>Your access to the Grunt dashboard and reports ends</li>
                  <li>Previously deployed fixes remain on your store as standard theme code</li>
                  <li>Behavioral data is deleted within 30 days</li>
                  <li>No refund is issued for the remaining billing period</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">14. Changes to Terms</h2>
                <p>
                  We may update these Terms from time to time. Material changes will be communicated via email or through the Grunt dashboard. Continued use of our Services after changes take effect constitutes acceptance.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">15. Governing Law</h2>
                <p>
                  These Terms are governed by applicable law in the jurisdiction where Grunt operates, without regard to conflict of law provisions.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">16. Contact</h2>
                <p className="mb-4">
                  Questions about these Terms? Reach out:
                </p>
                <ul className="list-none space-y-2">
                  <li><strong>Email:</strong> nick@getgrunt.co</li>
                  <li><strong>Website:</strong> <Link href="/" className="text-emerald-600 hover:underline">getgrunt.co</Link></li>
                </ul>
              </section>
            </div>
          </div>
        </div>
      </main>

      <FooterGeneral />
    </div>
  );
}
