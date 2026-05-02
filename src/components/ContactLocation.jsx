import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

function ContactLocation() {
  const contactInfo = [
    {
      icon: MapPin,
      label: 'Address',
      value: '32/7 SPECIALIST Dental & Implant centre, Shrikant Rd, Deoghar',
      link: null
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '8210309645',
      link: 'tel:8210309645'
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'contact@drsidhnathcardiology.com',
      link: 'mailto:contact@drsidhnathcardiology.com'
    },
    {
      icon: Clock,
      label: 'Hours',
      value: 'Mon-Sat: 10 AM - 6 PM',
      value2: 'Sun: By appointment',
      link: null
    }
  ];

  return (
    <section id="contact" className="py-16 md:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
            Get in touch
          </h2>
          <p className="text-sm sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            We're here to answer your questions and schedule your appointment
          </p>
        </motion.div>

        {/* GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">

          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4 md:space-y-6"
          >
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="flex items-start space-x-4 p-4 md:p-6 bg-muted/30 rounded-xl"
              >
                <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <info.icon className="h-5 w-5 md:h-6 md:w-6 text-primary" />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-xs md:text-sm text-muted-foreground mb-1">
                    {info.label}
                  </p>

                  {info.link ? (
                    <a
                      href={info.link}
                      className="text-sm sm:text-base md:text-lg font-semibold break-all hover:text-primary"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <>
                      <p className="text-sm sm:text-base md:text-lg font-semibold break-words">
                        {info.value}
                      </p>
                      {info.value2 && (
                        <p className="text-sm sm:text-base md:text-lg font-semibold break-words">
                          {info.value2}
                        </p>
                      )}
                    </>
                  )}
                </div>
              </div>
            ))}
          </motion.div>

          {/* RIGHT SIDE MAP */}
         <motion.div
  initial={{ opacity: 0, x: 30 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
  className="w-full h-[300px] sm:h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-xl"
>
  <iframe
    src="https://maps.google.com/maps?q=Dr%20Sidhnath%20Singh%20KBS%20Cardiac%20Care%20Center&t=&z=15&ie=UTF8&iwloc=&output=embed"
    className="w-full h-full border-0"
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
    title="Location map"
  />
</motion.div>
        </div>
      </div>
    </section>
  );
}

export default ContactLocation;