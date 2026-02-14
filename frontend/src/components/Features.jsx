import { motion } from 'framer-motion';
import { Video, Users, Clock, Shield } from 'lucide-react';

export const Features = () => {
  const features = [
    {
      icon: Video,
      title: 'HD Video & Audio',
      description: 'Crystal-clear video and audio quality for professional meetings and presentations.',
      color: 'bg-blue-100',
      iconColor: 'text-primary',
    },
    {
      icon: Users,
      title: 'Large Participant Capacity',
      description: 'Host meetings with up to 300 participants without any limitations.',
      color: 'bg-indigo-100',
      iconColor: 'text-accent-indigo',
    },
    {
      icon: Clock,
      title: 'No 40-Minute Limit',
      description: 'Unlimited meeting duration for the rental period you choose.',
      color: 'bg-cyan-100',
      iconColor: 'text-accent-cyan',
    },
    {
      icon: Shield,
      title: 'Secure & Reliable Access',
      description: 'Bank-level encryption and reliable infrastructure for your important meetings.',
      color: 'bg-green-100',
      iconColor: 'text-green-600',
    },
  ];

  return (
    <section className="py-16 md:py-24 lg:py-32 bg-white" data-testid="features-section">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-heading font-bold tracking-tight text-slate-900 mb-4" data-testid="features-title">
            Premium Features Included
          </h2>
          <p className="text-base md:text-lg leading-relaxed text-slate-600 max-w-2xl mx-auto" data-testid="features-subtitle">
            Everything you need for professional virtual meetings, all in one package.
          </p>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isLargeCard = index === 0 || index === 3;
            
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${
                  isLargeCard ? 'lg:col-span-6' : 'lg:col-span-6'
                }`}
                data-testid={`feature-card-${index}`}
              >
                <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mb-6`}>
                  <Icon className={`w-8 h-8 ${feature.iconColor}`} />
                </div>
                <h3 className="text-2xl md:text-3xl font-heading font-bold text-slate-900 mb-3" data-testid={`feature-title-${index}`}>
                  {feature.title}
                </h3>
                <p className="text-base leading-relaxed text-slate-600" data-testid={`feature-description-${index}`}>
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};