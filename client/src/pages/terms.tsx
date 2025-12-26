import { useEffect } from "react";
import { Link } from "wouter";
import { MessageSquare, ArrowLeft } from "lucide-react";

export default function Terms() {
  useEffect(() => {
    document.title = "Grunt AI - Terms of Service";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center">
                <MessageSquare className="text-white w-4 h-4" />
              </div>
              <div className="flex items-center space-x-1">
                <span className="text-lg font-bold text-gray-900">Grunt AI</span>
                <span className="text-sm text-gray-500 font-medium">by Move Technologies</span>
              </div>
            </Link>
            <Link href="/" className="flex items-center text-gray-600 hover:text-gray-900 transition-colors" data-testid="link-back-home">
              <ArrowLeft className="w-4 h-4 mr-1" />
              <span className="text-sm">Back to Home</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 sm:p-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2" data-testid="text-page-title">Terms of Service</h1>
          <p className="text-gray-500 mb-8">Last updated: November 29, 2025</p>

          <div className="prose prose-gray max-w-none">
            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">1. Acceptance of Terms</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Welcome to Sales AI by Grunt. These Terms of Service ("Terms") govern your access to and use of our AI-powered sales agent platform, website, and related services (collectively, the "Services"). By accessing or using our Services, you agree to be bound by these Terms.
              </p>
              <p className="text-gray-600 leading-relaxed">
                If you are using our Services on behalf of an organization, you represent and warrant that you have the authority to bind that organization to these Terms, and "you" refers to both you individually and that organization.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">2. Description of Services</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Sales AI by Grunt provides an AI-powered platform that enables businesses to automate customer interactions across multiple messaging platforms including WhatsApp, Facebook Messenger, Instagram, SMS, and other communication channels. Our Services include:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>AI-powered sales and customer service agents</li>
                <li>Multi-platform messaging integration</li>
                <li>Automated lead qualification and booking</li>
                <li>Analytics and reporting tools</li>
                <li>CRM and third-party integrations</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">3. Account Registration</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                To access certain features of our Services, you must create an account. You agree to:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Provide accurate, current, and complete information during registration</li>
                <li>Maintain and promptly update your account information</li>
                <li>Maintain the security of your password and accept responsibility for all activities under your account</li>
                <li>Notify us immediately of any unauthorized use of your account</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">4. Subscription and Payment</h2>
              <h3 className="text-lg font-medium text-gray-800 mb-3">Fees and Billing</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Our Services are offered on a subscription basis. By subscribing, you agree to pay the fees indicated for your selected plan. Fees are billed in advance on a monthly or annual basis, depending on your subscription plan.
              </p>
              <h3 className="text-lg font-medium text-gray-800 mb-3">Automatic Renewal</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Unless you cancel your subscription before the end of your current billing period, your subscription will automatically renew for the same term at the then-current rate.
              </p>
              <h3 className="text-lg font-medium text-gray-800 mb-3">Refunds</h3>
              <p className="text-gray-600 leading-relaxed">
                Except as required by law, all fees are non-refundable. If you cancel your subscription, you will have access to the Services until the end of your current billing period.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">5. Acceptable Use</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                You agree not to use our Services to:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Violate any applicable laws, regulations, or third-party rights</li>
                <li>Send unsolicited messages, spam, or promotional content in violation of applicable laws</li>
                <li>Transmit any malicious code, viruses, or harmful content</li>
                <li>Attempt to gain unauthorized access to our systems or other users' accounts</li>
                <li>Interfere with or disrupt the integrity or performance of our Services</li>
                <li>Collect or harvest user data without proper authorization</li>
                <li>Use the Services for any fraudulent, deceptive, or illegal purposes</li>
                <li>Impersonate any person or entity or misrepresent your affiliation</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">6. Intellectual Property</h2>
              <h3 className="text-lg font-medium text-gray-800 mb-3">Our Rights</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                The Services, including all content, features, and functionality, are owned by Sales AI by Grunt and are protected by copyright, trademark, and other intellectual property laws. You may not copy, modify, distribute, sell, or lease any part of our Services without our written permission.
              </p>
              <h3 className="text-lg font-medium text-gray-800 mb-3">Your Content</h3>
              <p className="text-gray-600 leading-relaxed">
                You retain ownership of any content you submit through our Services. By submitting content, you grant us a worldwide, non-exclusive, royalty-free license to use, reproduce, modify, and display that content solely for the purpose of providing our Services.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">7. Third-Party Integrations</h2>
              <p className="text-gray-600 leading-relaxed">
                Our Services integrate with third-party platforms such as WhatsApp, Facebook, Instagram, and others. Your use of these integrations is subject to the terms and policies of those third parties. We are not responsible for the practices or content of third-party services.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">8. Data Processing</h2>
              <p className="text-gray-600 leading-relaxed">
                When you use our Services, you may provide us with data about your customers and business. You are responsible for ensuring that you have the right to share such data and that your use of our Services complies with all applicable data protection laws. Please review our <Link href="/privacy" className="text-primary hover:underline">Privacy Policy</Link> for more information about how we handle data.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">9. Disclaimer of Warranties</h2>
              <p className="text-gray-600 leading-relaxed">
                OUR SERVICES ARE PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED. TO THE FULLEST EXTENT PERMITTED BY LAW, WE DISCLAIM ALL WARRANTIES, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. WE DO NOT WARRANT THAT THE SERVICES WILL BE UNINTERRUPTED, ERROR-FREE, OR COMPLETELY SECURE.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">10. Limitation of Liability</h2>
              <p className="text-gray-600 leading-relaxed">
                TO THE MAXIMUM EXTENT PERMITTED BY LAW, SALES AI BY GRUNT SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS OR REVENUES, WHETHER INCURRED DIRECTLY OR INDIRECTLY, OR ANY LOSS OF DATA, USE, GOODWILL, OR OTHER INTANGIBLE LOSSES RESULTING FROM YOUR USE OF OUR SERVICES. OUR TOTAL LIABILITY SHALL NOT EXCEED THE AMOUNT YOU PAID US IN THE TWELVE MONTHS PRECEDING THE CLAIM.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">11. Indemnification</h2>
              <p className="text-gray-600 leading-relaxed">
                You agree to indemnify, defend, and hold harmless Sales AI by Grunt and its officers, directors, employees, agents, and affiliates from and against any claims, liabilities, damages, losses, and expenses arising out of or in any way connected with your access to or use of our Services, your violation of these Terms, or your violation of any rights of another party.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">12. Termination</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                We may terminate or suspend your access to our Services immediately, without prior notice, if you breach these Terms or for any other reason at our sole discretion. Upon termination:
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Your right to use the Services will immediately cease</li>
                <li>You must cease all use of the Services</li>
                <li>We may delete your account and data</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">13. Changes to Terms</h2>
              <p className="text-gray-600 leading-relaxed">
                We reserve the right to modify these Terms at any time. If we make material changes, we will notify you by email or by posting a notice on our website. Your continued use of the Services after the effective date of the revised Terms constitutes your acceptance of the changes.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">14. Governing Law</h2>
              <p className="text-gray-600 leading-relaxed">
                These Terms shall be governed by and construed in accordance with the laws of the jurisdiction in which Sales AI by Grunt operates, without regard to its conflict of law provisions.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">15. Contact Us</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                If you have any questions about these Terms of Service, please contact us:
              </p>
              <ul className="list-none text-gray-600 space-y-2">
                <li><strong>Email:</strong> legal@salesai.grunt.com</li>
                <li><strong>Website:</strong> <Link href="/" className="text-primary hover:underline">salesai.grunt.com</Link></li>
              </ul>
            </section>
          </div>
        </div>
      </main>

      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center">
                <MessageSquare className="text-white w-4 h-4" />
              </div>
              <span className="text-lg font-bold">Sales AI</span>
              <span className="text-sm text-gray-400">by Grunt</span>
            </div>
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            </div>
            <p className="text-sm text-gray-500">
              © 2025 Sales AI by Grunt. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
