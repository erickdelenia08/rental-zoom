import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export const Hero = () => {
  const scrollToPricing = () => {
    const pricingSection = document.getElementById('pricing');
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 lg:pt-48 lg:pb-32 bg-gradient-to-br from-slate-50 via-white to-blue-50 overflow-hidden" data-testid="hero-section">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100 via-transparent to-transparent opacity-60"></div>
      
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h1 className="text-4xl md:text-6xl font-heading font-black tracking-tight leading-tight text-slate-900" data-testid="hero-title">
              Professional Zoom Premium Rental Service
            </h1>
            <p className="text-base md:text-lg leading-relaxed text-slate-600 max-w-xl" data-testid="hero-subtitle">
              Temporary access for meetings, webinars, online classes, and virtual events. Get premium features without long-term commitment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={scrollToPricing}
                className="group rounded-full bg-primary text-white font-medium px-8 py-4 hover:bg-primary/90 shadow-lg shadow-blue-500/25 transition-all active:scale-95 inline-flex items-center justify-center gap-2"
                data-testid="view-packages-btn"
              >
                View Packages
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => console.log('Learn more clicked')}
                className="rounded-full bg-white text-slate-900 border-2 border-slate-200 font-medium px-8 py-4 hover:bg-slate-50 hover:border-slate-300 transition-all"
                data-testid="learn-more-btn"
              >
                Learn More
              </button>
            </div>
          </motion.div>

          {/* Right: Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1573497161249-42447f9f6706?auto=format&fit=crop&q=80&w=800"
                alt="Diverse professional team in a video conference meeting"
                className="w-full h-auto object-cover"
                data-testid="hero-image"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent"></div>
            </div>
            {/* Floating card decoration */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-xl border border-slate-100 max-w-xs"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                  <span className="text-2xl">✓</span>
                </div>
                <div>
                  <p className="font-bold text-slate-900">Instant Access</p>
                  <p className="text-sm text-slate-600">Ready in minutes</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Trusted By Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 text-center"
        >
          <p className="text-sm font-medium tracking-wide uppercase text-slate-500 mb-6" data-testid="trusted-by-label">Trusted by professionals worldwide</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-60">
            <span className="text-xl font-bold text-slate-700">TechCorp</span>
            <span className="text-xl font-bold text-slate-700">EduLearn</span>
            <span className="text-xl font-bold text-slate-700">GlobalEvent</span>
            <span className="text-xl font-bold text-slate-700">StartupHub</span>
            <span className="text-xl font-bold text-slate-700">CreativeStudio</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};