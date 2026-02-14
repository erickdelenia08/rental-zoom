import { Link } from 'react-router-dom';
import { Mail, Phone, Clock } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-white" data-testid="footer">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">Z</span>
              </div>
              <span className="text-xl font-heading font-bold">ZoomRental Pro</span>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              Professional Zoom Premium rental service for temporary access to premium features.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4" data-testid="footer-quick-links-title">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-slate-300 hover:text-white transition-colors text-sm" data-testid="footer-link-home">
                  Home
                </Link>
              </li>
              <li>
                <button
                  onClick={() => {
                    if (window.location.pathname === '/') {
                      const pricingSection = document.getElementById('pricing');
                      if (pricingSection) {
                        pricingSection.scrollIntoView({ behavior: 'smooth' });
                      }
                    } else {
                      window.location.href = '/#pricing';
                    }
                  }}
                  className="text-slate-300 hover:text-white transition-colors text-sm text-left"
                  data-testid="footer-link-pricing"
                >
                  Pricing
                </button>
              </li>
              <li>
                <Link to="/terms" className="text-slate-300 hover:text-white transition-colors text-sm" data-testid="footer-link-terms">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-slate-300 hover:text-white transition-colors text-sm" data-testid="footer-link-privacy">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4" data-testid="footer-contact-title">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-slate-400">Email</p>
                  <a href="mailto:support@zoomrentalpro.com" className="text-slate-300 hover:text-white transition-colors text-sm" data-testid="footer-email">
                    support@zoomrentalpro.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-slate-400">WhatsApp</p>
                  <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-white transition-colors text-sm" data-testid="footer-whatsapp">
                    +62 812-3456-7890
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* Business Hours */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4" data-testid="footer-hours-title">Business Hours</h3>
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-slate-300 text-sm" data-testid="footer-business-hours">
                  Monday - Sunday<br />
                  08:00 - 22:00 WIB
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm" data-testid="footer-copyright">
              © {currentYear} ZoomRental Pro. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link to="/terms" className="text-slate-400 hover:text-white transition-colors text-sm" data-testid="footer-bottom-terms">
                Terms
              </Link>
              <Link to="/privacy" className="text-slate-400 hover:text-white transition-colors text-sm" data-testid="footer-bottom-privacy">
                Privacy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};