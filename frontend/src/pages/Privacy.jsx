import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export const Privacy = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main className="pt-24 pb-16" data-testid="privacy-page">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-4xl">
          {/* Back Button */}
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium mb-8 transition-colors"
            data-testid="back-to-home-link"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-heading font-bold tracking-tight text-slate-900 mb-4" data-testid="privacy-title">
              Privacy Policy
            </h1>
            <p className="text-slate-600" data-testid="privacy-updated">Last updated: January 2026</p>
          </div>

          {/* Content */}
          <div className="prose prose-slate max-w-none space-y-8">
            <section data-testid="privacy-section-1">
              <h2 className="text-2xl font-heading font-bold text-slate-900 mb-4">1. Information We Collect</h2>
              <p className="text-slate-600 leading-relaxed mb-3">
                We collect minimal information necessary to provide our service:
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-600 ml-4">
                <li><strong>Personal Information:</strong> Name and email address for account delivery</li>
                <li><strong>Payment Information:</strong> Payment details are processed securely through third-party payment processors</li>
                <li><strong>Usage Data:</strong> Rental duration selection and service activation time</li>
              </ul>
            </section>

            <section data-testid="privacy-section-2">
              <h2 className="text-2xl font-heading font-bold text-slate-900 mb-4">2. How We Use Your Information</h2>
              <p className="text-slate-600 leading-relaxed mb-3">
                Your information is used exclusively for:
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-600 ml-4">
                <li>Processing and delivering Zoom access credentials</li>
                <li>Sending service-related communications (access details, expiration notices)</li>
                <li>Customer support and troubleshooting</li>
                <li>Preventing fraud and maintaining service security</li>
              </ul>
            </section>

            <section data-testid="privacy-section-3">
              <h2 className="text-2xl font-heading font-bold text-slate-900 mb-4">3. Data Sharing and Third Parties</h2>
              <p className="text-slate-600 leading-relaxed mb-3">
                We do not sell, trade, or rent your personal information to third parties. Your data may be shared only in the following circumstances:
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-600 ml-4">
                <li><strong>Payment Processors:</strong> To process transactions securely</li>
                <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
                <li><strong>Service Providers:</strong> Trusted partners who help operate our service under strict confidentiality agreements</li>
              </ul>
            </section>

            <section data-testid="privacy-section-4">
              <h2 className="text-2xl font-heading font-bold text-slate-900 mb-4">4. Meeting Content and Recording</h2>
              <p className="text-slate-600 leading-relaxed">
                ZoomRental Pro does not access, monitor, record, or store any content from your Zoom meetings. Meeting content is governed by Zoom's Privacy Policy. Users are responsible for complying with applicable laws regarding recording and participant consent.
              </p>
            </section>

            <section data-testid="privacy-section-5">
              <h2 className="text-2xl font-heading font-bold text-slate-900 mb-4">5. Data Security</h2>
              <p className="text-slate-600 leading-relaxed">
                We implement industry-standard security measures to protect your personal information, including:
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-600 ml-4 mt-3">
                <li>Encrypted data transmission (SSL/TLS)</li>
                <li>Secure credential storage and delivery</li>
                <li>Regular security audits and monitoring</li>
                <li>Access controls and authentication protocols</li>
              </ul>
            </section>

            <section data-testid="privacy-section-6">
              <h2 className="text-2xl font-heading font-bold text-slate-900 mb-4">6. Data Retention</h2>
              <p className="text-slate-600 leading-relaxed">
                We retain your personal information only for as long as necessary to provide the service and comply with legal obligations. Credentials and access logs are automatically deleted after the rental period expires.
              </p>
            </section>

            <section data-testid="privacy-section-7">
              <h2 className="text-2xl font-heading font-bold text-slate-900 mb-4">7. Your Rights</h2>
              <p className="text-slate-600 leading-relaxed mb-3">
                You have the right to:
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-600 ml-4">
                <li>Access your personal information</li>
                <li>Request correction of inaccurate data</li>
                <li>Request deletion of your data (subject to legal requirements)</li>
                <li>Opt-out of marketing communications</li>
              </ul>
            </section>

            <section data-testid="privacy-section-8">
              <h2 className="text-2xl font-heading font-bold text-slate-900 mb-4">8. Cookies and Tracking</h2>
              <p className="text-slate-600 leading-relaxed">
                Our website uses minimal cookies for essential functions such as maintaining your session. We do not use third-party tracking or advertising cookies.
              </p>
            </section>

            <section data-testid="privacy-section-9">
              <h2 className="text-2xl font-heading font-bold text-slate-900 mb-4">9. Children's Privacy</h2>
              <p className="text-slate-600 leading-relaxed">
                Our service is not intended for users under 18 years of age. We do not knowingly collect personal information from children.
              </p>
            </section>

            <section data-testid="privacy-section-10">
              <h2 className="text-2xl font-heading font-bold text-slate-900 mb-4">10. Changes to This Policy</h2>
              <p className="text-slate-600 leading-relaxed">
                We may update this Privacy Policy periodically. Significant changes will be communicated via email. Continued use of the service after changes indicates acceptance of the updated policy.
              </p>
            </section>

            <section data-testid="privacy-section-11">
              <h2 className="text-2xl font-heading font-bold text-slate-900 mb-4">11. Contact Us</h2>
              <p className="text-slate-600 leading-relaxed">
                For privacy-related questions or to exercise your rights, please contact us at:
              </p>
              <div className="bg-slate-50 rounded-lg p-6 mt-4">
                <p className="text-slate-600 leading-relaxed">
                  <strong>Email:</strong> support@zoomrentalpro.com<br />
                  <strong>WhatsApp:</strong> +62 812-3456-7890<br />
                  <strong>Business Hours:</strong> Monday - Sunday, 08:00 - 22:00 WIB
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Privacy;