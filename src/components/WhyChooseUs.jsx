
import React from 'react';
import { motion } from 'framer-motion';
import { Award, TrendingUp, Cpu, HeartHandshake } from 'lucide-react';

function WhyChooseUs() {
  const reasons = [
    {
      icon: Award,
      stat: '10+ years',
      title: 'Experience',
      description: 'Over a decade of specialized cardiac care with proven expertise in complex cardiovascular conditions.'
    },
    {
      icon: TrendingUp,
      stat: '1000+',
      title: 'Successful treatments',
      description: 'Thousands of patients treated successfully with exceptional outcomes and high satisfaction rates.'
    },
    {
      icon: Cpu,
      stat: 'Advanced',
      title: 'Technology',
      description: 'State-of-the-art diagnostic and treatment equipment ensuring precision and superior results.'
    },
    {
      icon: HeartHandshake,
      stat: 'Patient-centered',
      title: 'Care',
      description: 'Personalized treatment plans focused on your unique needs, comfort, and long-term wellness.'
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" style={{ letterSpacing: '-0.02em' }}>
            Why choose us
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Excellence in cardiac care backed by experience, technology, and compassion
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-card rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-border"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <reason.icon className="h-8 w-8 text-primary group-hover:text-white transition-colors duration-300" />
              </div>
              <div className="text-3xl font-bold text-primary mb-2" style={{ fontVariantNumeric: 'tabular-nums' }}>
                {reason.stat}
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">{reason.title}</h3>
              <p className="text-base text-muted-foreground leading-relaxed">{reason.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
