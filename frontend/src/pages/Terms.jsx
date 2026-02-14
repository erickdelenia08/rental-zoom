import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export const Terms = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main className="pt-24 pb-16" data-testid="terms-page">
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
            <h1 className="text-4xl md:text-5xl font-heading font-bold tracking-tight text-slate-900 mb-4" data-testid="terms-title">
              Terms & Conditions
            </h1>
            <p className="text-slate-600" data-testid="terms-updated">Last updated: January 2026</p>
          </div>

          {/* Content */}
          <div className="prose prose-slate max-w-none space-y-8">
            <section data-testid="terms-section-1">
              <h2 className="text-2xl font-heading font-bold text-slate-900 mb-4">1. Service Description</h2>
              <p className="text-slate-600 leading-relaxed">
                ZoomRental Pro provides temporary licensed Zoom Premium access for the duration selected by the customer. This service is designed for legitimate business, educational, and personal use only.
              </p>
            </section>

            <section data-testid="terms-section-2">
              <h2 className="text-2xl font-heading font-bold text-slate-900 mb-4">2. Rental Duration</h2>
              <p className="text-slate-600 leading-relaxed mb-3">
                Access is valid only for the selected rental period:
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-600 ml-4">
                <li>2 Hours Access: Valid for 2 consecutive hours from activation</li>
                <li>4 Hours Access: Valid for 4 consecutive hours from activation</li>
                <li>1 Day Access: Valid for 24 consecutive hours from activation</li>
                <li>1 Month Access: Valid for 30 consecutive days from activation</li>
              </ul>
            </section>

            <section data-testid="terms-section-3">
              <h2 className="text-2xl font-heading font-bold text-slate-900 mb-4">3. Account Usage Policy</h2>
              <p className="text-slate-600 leading-relaxed mb-3">
                Users must adhere to the following policies:
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-600 ml-4">
                <li>Access credentials are for single-user use only</li>
                <li>Users cannot change account credentials, password, or profile information</li>
                <li>Sharing access credentials with others is strictly prohibited</li>
                <li>The account will automatically expire after the rental period ends</li>
              </ul>
            </section>

            <section data-testid="terms-section-4">
              <h2 className="text-2xl font-heading font-bold text-slate-900 mb-4">4. Prohibited Activities</h2>
              <p className="text-slate-600 leading-relaxed mb-3">
                The following activities are strictly prohibited and may result in immediate account termination:
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-600 ml-4">
                <li>Any illegal activity or content distribution</li>
                <li>Harassment, hate speech, or discriminatory content</li>
                <li>Spamming or unsolicited commercial activities</li>
                <li>Attempting to hack, modify, or reverse-engineer the service</li>
                <li>Violation of Zoom's Terms of Service</li>
              </ul>
            </section>

            <section data-testid="terms-section-5">
              <h2 className="text-2xl font-heading font-bold text-slate-900 mb-4">5. Refund Policy</h2>
              <p className="text-slate-600 leading-relaxed">
                Refunds are available only if access credentials are not delivered within 30 minutes of payment confirmation. Once credentials are delivered and activated, no refunds will be issued due to the temporary nature of the service.
              </p>
            </section>

            <section data-testid="terms-section-6">
              <h2 className="text-2xl font-heading font-bold text-slate-900 mb-4">6. Service Availability</h2>
              <p className="text-slate-600 leading-relaxed">
                While we strive to provide uninterrupted service, ZoomRental Pro is not responsible for service disruptions caused by Zoom's infrastructure, internet connectivity issues, or force majeure events.
              </p>
            </section>

            <section data-testid="terms-section-7">
              <h2 className="text-2xl font-heading font-bold text-slate-900 mb-4">7. Termination</h2>
              <p className="text-slate-600 leading-relaxed">
                We reserve the right to immediately terminate access if we detect any violation of these terms or suspicious activity. No refunds will be provided for terminated accounts due to policy violations.
              </p>
            </section>

            <section data-testid="terms-section-8">
              <h2 className="text-2xl font-heading font-bold text-slate-900 mb-4">8. Contact Information</h2>
              <p className="text-slate-600 leading-relaxed">
                For questions about these terms, please contact us at support@zoomrentalpro.com or via WhatsApp at +62 812-3456-7890.
              </p>
            </section>

            <section data-testid="terms-section-9">
              <h2 className="text-2xl font-heading font-bold text-slate-900 mb-4">9. Changes to Terms</h2>
              <p className="text-slate-600 leading-relaxed">
                We reserve the right to modify these terms at any time. Continued use of the service after changes constitutes acceptance of the new terms.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Terms;