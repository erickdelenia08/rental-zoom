import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

export const Pricing = () => {
  const plans = [
    {
      name: '2 Hours Access',
      price: 'Rp 15.000',
      duration: '2 Hours',
      features: [
        'HD Video & Audio',
        'Up to 100 participants',
        'No time limit',
        'Screen sharing',
      ],
      popular: false,
    },
    {
      name: '4 Hours Access',
      price: 'Rp 25.000',
      duration: '4 Hours',
      features: [
        'HD Video & Audio',
        'Up to 300 participants',
        'No time limit',
        'Screen sharing',
        'Recording feature',
      ],
      popular: false,
    },
    {
      name: '1 Day Access',
      price: 'Rp 40.000',
      duration: '24 Hours',
      features: [
        'HD Video & Audio',
        'Up to 300 participants',
        'No time limit',
        'Screen sharing',
        'Recording feature',
        'Cloud storage',
      ],
      popular: true,
    },
    {
      name: '1 Month Access',
      price: 'Rp 150.000',
      duration: '30 Days',
      features: [
        'HD Video & Audio',
        'Up to 300 participants',
        'No time limit',
        'Screen sharing',
        'Recording feature',
        'Cloud storage',
        'Priority support',
      ],
      popular: true,
    },
  ];

  return (
    <section id="pricing" className="py-16 md:py-24 lg:py-32 bg-gradient-to-b from-slate-50 to-white" data-testid="pricing-section">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-heading font-bold tracking-tight text-slate-900 mb-4" data-testid="pricing-title">
            Flexible Pricing Plans
          </h2>
          <p className="text-base md:text-lg leading-relaxed text-slate-600 max-w-2xl mx-auto" data-testid="pricing-subtitle">
            Choose the plan that fits your needs. All plans include premium features.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative bg-white rounded-2xl p-6 border flex flex-col hover:border-primary/50 transition-colors ${
                plan.popular
                  ? 'border-primary shadow-xl shadow-blue-500/10 scale-105'
                  : 'border-slate-200 shadow-sm'
              }`}
              data-testid={`pricing-card-${index}`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-sm font-medium px-4 py-1 rounded-full" data-testid={`popular-badge-${index}`}>
                  Most Popular
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-6">
                <h3 className="text-xl font-heading font-bold text-slate-900 mb-2" data-testid={`plan-name-${index}`}>
                  {plan.name}
                </h3>
                <div className="text-4xl font-black font-heading text-primary mb-1" data-testid={`plan-price-${index}`}>
                  {plan.price}
                </div>
                <p className="text-sm text-slate-600" data-testid={`plan-duration-${index}`}>{plan.duration}</p>
              </div>

              {/* Features List */}
              <ul className="space-y-3 mb-6 flex-grow">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3" data-testid={`plan-${index}-feature-${featureIndex}`}>
                    <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-green-600" />
                    </div>
                    <span className="text-sm text-slate-600">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button
                onClick={() => console.log(`Rent ${plan.name} clicked`)}
                className={`w-full rounded-full font-medium px-6 py-3 transition-all active:scale-95 ${
                  plan.popular
                    ? 'bg-primary text-white hover:bg-primary/90 shadow-lg shadow-blue-500/25'
                    : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                }`}
                data-testid={`rent-btn-${index}`}
              >
                Rent Now
              </button>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-sm text-slate-500" data-testid="pricing-footer-text">
            All prices are in Indonesian Rupiah. Payment accepted via bank transfer, e-wallet, and credit card.
          </p>
        </motion.div>
      </div>
    </section>
  );
};