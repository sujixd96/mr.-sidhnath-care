
import React from 'react';
import { motion } from 'framer-motion';
import { Phone, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

function EmergencyContact() {
  return (
    <section className="py-20 bg-gradient-to-r from-destructive to-destructive/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center animate-pulse">
              <AlertCircle className="h-10 w-10 text-white" />
            </div>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ letterSpacing: '-0.02em' }}>
            Medical emergency?
          </h2>

          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Available 24/7 for emergencies
          </p>

          <a href="tel:8210309645" className="inline-block mb-6">
            <div className="text-5xl md:text-6xl font-bold text-white mb-2 hover:scale-105 transition-transform duration-200" style={{ fontVariantNumeric: 'tabular-nums' }}>
              8210309645
            </div>
          </a>

          <div>
            <a href="tel:8210309645">
              <Button
                size="lg"
                className="bg-white text-destructive hover:bg-white/90 font-semibold px-8 py-6 text-lg transition-all duration-200 active:scale-[0.98]"
              >
                <Phone className="mr-2 h-5 w-5" />
                Call now
              </Button>
            </a>
          </div>

          <p className="text-sm text-white/80 mt-6 max-w-xl mx-auto">
            For life-threatening emergencies, please call emergency services immediately or visit the nearest emergency room
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default EmergencyContact;
