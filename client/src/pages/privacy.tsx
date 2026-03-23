import { useEffect } from "react";
import { Link } from "wouter";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";

export default function Privacy() {
  useEffect(() => {
    document.title = "Grunt - Privacy Policy";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#f8f6f1]">
      <Navbar />

      <main className="pt-28 sm:pt-32 pb-16 px-4 sm:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 sm:p-12">
            <h1 className="font-bold tracking-tight text-3xl sm:text-4xl text-gray-900 mb-2">Privacy Policy</h1>
            <p className="text-gray-500 mb-10">Last updated: February 17, 2026</p>

            <div className="space-y-10 text-gray-600 leading-relaxed">
              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">1. Who We Are</h2>
                <p className="mb-4">
                  Grunt ("we," "our," or "us") provides a conversion intelligence platform for e-commerce stores. We analyze anonymous visitor behavior to diagnose conversion blockers and deploy fixes through your e-commerce platform's official APIs.
                </p>
                <p>
                  This Privacy Policy explains what data we collect, how we use it, and your rights. By using Grunt, you agree to this policy.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">2. What We Collect</h2>

                <h3 className="text-lg font-medium text-gray-800 mb-3">Account Information</h3>
                <p className="mb-4">
                  When you create an account, we collect information you provide directly:
                </p>
                <ul className="list-disc pl-6 space-y-2 mb-6">
                  <li>Name and email address</li>
                  <li>Store URL and platform type (Shopify, WooCommerce, etc.)</li>
                  <li>Billing information (processed securely by Stripe)</li>
                </ul>

                <h3 className="text-lg font-medium text-gray-800 mb-3">Behavioral Data From Your Store's Visitors</h3>
                <p className="mb-4">
                  Our lightweight tracking pixel (under 5KB) collects anonymous behavioral signals from your store's visitors. This includes:
                </p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>Cursor movement patterns and hover duration</li>
                  <li>Scroll depth, velocity, and direction changes</li>
                  <li>Click hesitation and interaction timing</li>
                  <li>Exit trajectory patterns</li>
                  <li>Device type and viewport size</li>
                  <li>Page navigation flow</li>
                </ul>
                <p className="mb-4">
                  <strong>What we do NOT collect from your visitors:</strong>
                </p>
                <ul className="list-disc pl-6 space-y-2 mb-6">
                  <li>Names, email addresses, or any personal identifiers</li>
                  <li>Payment or financial information</li>
                  <li>Passwords or login credentials</li>
                  <li>Keystrokes or form field contents</li>
                  <li>IP addresses (we discard these immediately)</li>
                  <li>Cookies that track users across websites</li>
                </ul>
                <p>
                  All behavioral data is anonymous and aggregated. We cannot and do not identify individual visitors.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">3. Theme and Store Access</h2>
                <p className="mb-4">
                  To diagnose and fix conversion issues, Grunt accesses your store's theme files through your platform's official API. Specifically, we can:
                </p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>Read your theme template files (to understand your store's structure)</li>
                  <li>Write to your theme template files (to deploy fixes)</li>
                </ul>
                <p className="mb-4">
                  We do NOT have access to:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Customer data (names, emails, addresses, order history)</li>
                  <li>Payment or financial information</li>
                  <li>Product inventory or pricing controls</li>
                  <li>Account settings or billing</li>
                  <li>Other apps or their data</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">4. How We Use Your Data</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Analyze visitor behavior patterns to identify conversion blockers</li>
                  <li>Generate and deploy theme fixes to improve your store's performance</li>
                  <li>Create diagnosis reports and conversion insights</li>
                  <li>Run A/B tests to validate fix effectiveness (Max plan)</li>
                  <li>Process your subscription payments</li>
                  <li>Send you fix notifications, diagnosis reports, and account updates</li>
                  <li>Improve our behavioral intelligence engine</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">5. Data Storage and Security</h2>
                <p className="mb-4">
                  Grunt runs on secure cloud infrastructure. Your data is protected by:
                </p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>Encryption in transit (TLS/SSL) and at rest</li>
                  <li>Secure OAuth 2.0 authentication for platform connections</li>
                  <li>Regular security audits and monitoring</li>
                  <li>Strict access controls and role-based permissions</li>
                </ul>
                <p>
                  We retain behavioral data for as long as your account is active. When you uninstall Grunt, behavioral data associated with your store is deleted within 30 days.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">6. Third-Party Services</h2>
                <p className="mb-4">We use the following third-party services:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Stripe:</strong> Payment processing. Stripe handles all billing data under their own privacy policy.</li>
                  <li><strong>E-commerce platforms (Shopify, WooCommerce, etc.):</strong> Theme access via official APIs for fix deployment.</li>
                  <li><strong>Cloud hosting providers:</strong> Secure data storage and processing.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">7. GDPR and Data Rights</h2>
                <p className="mb-4">
                  Grunt is designed with privacy at its core. Our behavioral tracking is anonymous by design, meaning GDPR personal data requirements generally do not apply to visitor behavioral data we collect (since we cannot identify individuals).
                </p>
                <p className="mb-4">
                  For your account data, you have the right to:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Access the personal information we hold about you</li>
                  <li>Correct inaccurate information</li>
                  <li>Request deletion of your account and associated data</li>
                  <li>Export your data in a portable format</li>
                  <li>Object to or restrict certain processing</li>
                  <li>Withdraw consent at any time</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">8. Cookies</h2>
                <p>
                  The Grunt dashboard uses essential cookies for authentication and session management. Our tracking pixel on your store does not use cookies to track visitors across websites. We do not use advertising cookies or sell data to advertisers.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">9. Children's Privacy</h2>
                <p>
                  Grunt is a business tool for e-commerce store owners. Our services are not directed at individuals under 18. We do not knowingly collect information from children.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">10. Changes to This Policy</h2>
                <p>
                  We may update this policy from time to time. We will notify you of material changes by email or through the Grunt dashboard. Continued use of our services after changes constitutes acceptance of the updated policy.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">11. Contact Us</h2>
                <p className="mb-4">
                  Questions about this Privacy Policy? Reach out:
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
