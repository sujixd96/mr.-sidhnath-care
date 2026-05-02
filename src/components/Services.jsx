import React from 'react';
import { motion } from 'framer-motion';

function Services() {
  const services = [
    {
      image: "https://heartwise.in/wp-content/uploads/2024/07/24452-1024x576.jpg.webp",
      title: 'Cardiac consultation',
      description: 'Comprehensive heart health assessments with personalized treatment recommendations and ongoing monitoring.'
    },
    {
      image: "https://health.medicaldialogues.in/h-upload/2025/10/25/305613-nmc-recognition-2025-10-25t143933268.webp",
      title: 'Heart surgery',
      description: 'Advanced surgical interventions performed with precision and care for optimal patient outcomes.'
    },
    {
      image: "https://www.voltadiagno.com/img/ecg.jpg",
      title: 'ECG & diagnostics',
      description: 'State-of-the-art diagnostic testing including ECG, echocardiography, and stress tests for accurate diagnosis.'
    },
    {
      image: "https://longmoreclinic.org/wp-content/uploads/2023/08/Preventive-Cardiology-e1690986317385.jpg",
      title: 'Preventive cardiology',
      description: 'Proactive heart health strategies to reduce risk factors and maintain cardiovascular wellness.'
    },
    {
      image: "https://i0.wp.com/asianheartinstitute.org/wp-content/uploads/2024/09/Hypertensive-Heart-Disease.-A-Comprehensive-Guide.jpg?fit=1572%2C917&ssl=1",
      title: 'Hypertension & heart disease management',
      description: 'Expert management of chronic conditions with evidence-based treatment protocols and lifestyle guidance.'
    }
  ];

  return (
    <section id="services" className="py-16 md:py-24 bg-white">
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
            Our services
          </h2>
          <p className="text-sm sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive cardiac care tailored to your individual needs
          </p>
        </motion.div>

        {/* TOP 2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-6 md:mb-8">
          {services.slice(0, 2).map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border"
            >

              {/* IMAGE */}
              <div className="w-full h-[180px] sm:h-[220px] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              {/* CONTENT */}
              <div className="p-5 sm:p-6">
                <h3 className="text-lg sm:text-xl font-semibold mb-2">
                  {service.title}
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>

            </motion.div>
          ))}
        </div>

        {/* BOTTOM 3 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {services.slice(2).map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index + 2) * 0.1 }}
              className="group bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border"
            >

              {/* IMAGE */}
              <div className="w-full h-[160px] sm:h-[180px] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              {/* CONTENT */}
              <div className="p-5 sm:p-6">
                <h3 className="text-lg sm:text-xl font-semibold mb-2">
                  {service.title}
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Services;