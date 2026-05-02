
import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, GraduationCap, Heart } from 'lucide-react';

function AboutDoctor() {
  const qualifications = [
    { icon: GraduationCap, text: 'MBBS, MD Cardiology' },
    { icon: Award, text: '10+ years in cardiology' },
    { icon: Heart, text: '1000+ successful heart treatments' }
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://lh3.googleusercontent.com/gps-cs-s/APNQkAGgEDjH6N80Ve3fDuf5IA-A9jyRDtn-3mivgoe_cc9PsuLkvdGTrzNaW_tEfnbyYllxd-EY_-0ljJMI6W_Df4KOw5RdvMu4LNnRJYRk79RDZDEQW5zpFIWeRZDWC_6XFvEI7en9=s680-w680-h510"
                alt="Dr. Amit Sharma - Professional cardiologist with extensive experience"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-8">
                <div className="flex items-center space-x-3 bg-white/95 backdrop-blur-sm rounded-xl p-4 w-fit">
                  <Users className="h-6 w-6 text-primary" />
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Trusted by</p>
                    <p className="text-xl font-bold text-foreground">1000+ patients</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" style={{ letterSpacing: '-0.02em' }}>
              Meet Dr. Sidhnath Singh
            </h2>

            <div className="space-y-4 mb-8">
              {qualifications.map((qual, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <qual.icon className="h-6 w-6 text-primary" />
                  </div>
                  <p className="text-lg font-semibold text-foreground">{qual.text}</p>
                </div>
              ))}
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="text-base leading-relaxed text-foreground mb-4">
                Dr. Sidhnath Singh is a distinguished cardiologist with over a decade of experience in diagnosing and treating complex cardiovascular conditions. His commitment to patient-centered care has earned him the trust of thousands of patients across Delhi.
              </p>
              <p className="text-base leading-relaxed text-foreground mb-4">
                With expertise in interventional cardiology and preventive heart care, Dr. Sharma combines advanced medical technology with a compassionate approach to deliver exceptional outcomes. His philosophy centers on empowering patients through education and personalized treatment plans.
              </p>
              <p className="text-base leading-relaxed text-foreground">
                Whether you're seeking preventive care, managing a chronic condition, or require advanced cardiac intervention, Dr. Sharma provides comprehensive care tailored to your unique needs.
              </p>
            </div>

            <div className="mt-8 p-6 bg-accent/10 border-l-4 border-accent rounded-xl">
              <p className="text-lg font-semibold text-foreground italic">
                "My mission is to provide world-class cardiac care with compassion, ensuring every patient receives the attention and expertise they deserve."
              </p>
              <p className="text-sm text-muted-foreground mt-2 font-medium">~ Dr. Sidhnath Singh</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default AboutDoctor;
