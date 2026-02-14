import { motion } from 'framer-motion';
import { Package, CreditCard, Key, Video } from 'lucide-react';

export const HowItWorks = () => {
  const steps = [
    {
      icon: Package,
      title: 'Choose Package',
      description: 'Select the rental plan that best fits your needs and schedule.',
      color: 'bg-blue-100',
      iconColor: 'text-primary',
    },
    {
      icon: CreditCard,
      title: 'Complete Payment',
      description: 'Pay securely using your preferred payment method.',
      color: 'bg-indigo-100',
      iconColor: 'text-accent-indigo',
    },
    {
      icon: Key,
      title: 'Receive Access',
      description: 'Get instant access credentials via email within minutes.',
      color: 'bg-cyan-100',
      iconColor: 'text-accent-cyan',
    },
    {
      icon: Video,
      title: 'Start Your Meeting',
      description: 'Log in and enjoy premium Zoom features for your duration.',
      color: 'bg-green-100',
      iconColor: 'text-green-600',
    },
  ];

  return (
    <section className="relative py-16 md:py-24 lg:py-32 bg-white overflow-hidden" data-testid="how-it-works-section">
      {/* Background decoration */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1768330187404-59e46cf222c9?auto=format&fit=crop&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      ></div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-heading font-bold tracking-tight text-slate-900 mb-4" data-testid="how-it-works-title">
            How It Works
          </h2>
          <p className="text-base md:text-lg leading-relaxed text-slate-600 max-w-2xl mx-auto" data-testid="how-it-works-subtitle">
            Get started in just 4 simple steps. It's quick, easy, and secure.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative"
                data-testid={`step-${index}`}
              >
                {/* Connector Line (hidden on last item and mobile) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-1/2 w-full h-0.5 bg-slate-200 -z-10"></div>
                )}

                <div className="text-center">
                  {/* Step Number */}
                  <div className="relative inline-flex items-center justify-center mb-6">
                    <div className={`w-24 h-24 ${step.color} rounded-2xl flex items-center justify-center shadow-lg`}>
                      <Icon className={`w-12 h-12 ${step.iconColor}`} />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {index + 1}
                    </div>
                  </div>

                  {/* Step Content */}
                  <h3 className="text-xl font-heading font-bold text-slate-900 mb-3" data-testid={`step-title-${index}`}>
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600" data-testid={`step-description-${index}`}>
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-16"
        >
          <button
            onClick={() => {
              const pricingSection = document.getElementById('pricing');
              if (pricingSection) {
                pricingSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="rounded-full bg-primary text-white font-medium px-8 py-4 hover:bg-primary/90 shadow-lg shadow-blue-500/25 transition-all active:scale-95"
            data-testid="get-started-cta-btn"
          >
            Get Started Now
          </button>
        </motion.div>
      </div>
    </section>
  );
};