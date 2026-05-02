
import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Target, HeartPulse } from 'lucide-react';

function Specializations() {
  const specializations = [
    {
      icon: Zap,
      title: 'Interventional cardiology',
      description: 'Advanced minimally invasive procedures including angioplasty, stent placement, and catheter-based interventions. Our expertise in interventional techniques ensures faster recovery times and reduced complications while delivering superior outcomes for complex cardiac conditions.'
    },
    {
      icon: Target,
      title: 'Angioplasty',
      description: 'Precision coronary angioplasty procedures to restore blood flow and improve heart function. Using cutting-edge imaging technology and proven techniques, we provide safe and effective treatment for blocked arteries with minimal downtime and maximum results.'
    },
    {
      icon: HeartPulse,
      title: 'Heart failure management',
      description: 'Comprehensive care programs for patients with heart failure, combining medication management, lifestyle modifications, and advanced monitoring. Our holistic approach focuses on improving quality of life while preventing disease progression through personalized treatment strategies.'
    }
  ];

  return (
    <section id="specializations" className="py-24 bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%239C92AC" fill-opacity="0.4"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" style={{ letterSpacing: '-0.02em' }}>
            Areas of expertise
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Specialized cardiac care backed by years of experience and advanced training
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {specializations.map((spec, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group glass-effect rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:border-accent/50"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-accent/20 to-primary/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <spec.icon className="h-10 w-10 text-accent" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">{spec.title}</h3>
              <p className="text-base text-foreground/80 leading-relaxed">{spec.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Specializations;
