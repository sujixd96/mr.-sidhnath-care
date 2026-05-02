
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);


  const testimonials = [
    {
      name: 'Rajesh Kumar',
      title: 'Post-angioplasty patient',
      image: 'https://images.unsplash.com/photo-1699263644834-be3f11c8e9a8',
      rating: 5,
      text: "Dr. Sidhnath Singh's expertise and compassionate care gave me a second chance at life. The entire treatment process was smooth and professional. Highly recommended!"
    },
    {
      name: 'Priya Desai',
      title: 'Preventive cardiology patient',
      image: 'https://images.unsplash.com/photo-1588966915713-6d43603478e5',
      rating: 5,
      text: "I came for a routine checkup and Dr. Sidhnath Singh's thorough diagnosis helped prevent a serious condition. His attention to detail is remarkable. Thank you, Dr. Sharma!"
    },
    {
      name: 'Vikram Singh',
      title: 'Heart surgery patient',
      image: 'https://images.unsplash.com/photo-1618545474738-07deadbab76d',
      rating: 5,
      text: "The best decision I made was choosing Dr. Sidhnath Singh for my heart surgery. Professional, experienced, and genuinely caring. I'm grateful for his expertise."
    },
    {
      name: 'Anjali Patel',
      title: 'Hypertension management patient',
      image: 'https://images.unsplash.com/photo-1551798059-45e890f936d0',
      rating: 5,
      text: "Dr. Sidhnath Singh's personalized treatment plan has transformed my health. He listens carefully and explains everything clearly. Truly a trusted physician!"
    },
    {
      name: 'Arjun Mehta',
      title: 'Cardiac consultation patient',
      image: 'https://images.unsplash.com/photo-1614700093262-dfd8c4d8910e',
      rating: 5,
      text: "From the first consultation, I felt confident in Dr. Sidhnath Singh's hands. His knowledge and patient-centered approach make all the difference. Highly trustworthy!"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" style={{ letterSpacing: '-0.02em' }}>
            What our patients say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Real experiences from patients who trusted us with their heart health
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <div className="relative min-h-[400px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="w-full"
              >
                <div className="bg-card rounded-2xl shadow-2xl p-8 md:p-12">
                  <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                    <img
                      src={testimonials[currentIndex].image}
                      alt={`${testimonials[currentIndex].name} - satisfied patient`}
                      className="w-24 h-24 rounded-xl object-cover shadow-lg flex-shrink-0"
                    />
                    <div className="flex-1 text-center md:text-left">
                      <div className="flex justify-center md:justify-start mb-4">
                        {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                        ))}
                      </div>
                      <p className="text-lg md:text-xl text-foreground leading-relaxed mb-6 italic">
                        "{testimonials[currentIndex].text}"
                      </p>
                      <div>
                        <p className="text-xl font-bold text-foreground">{testimonials[currentIndex].name}</p>
                        <p className="text-sm text-muted-foreground font-medium">{testimonials[currentIndex].title}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 bg-white hover:bg-primary text-primary hover:text-white p-3 rounded-full shadow-lg transition-all duration-200 active:scale-95 z-10"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 bg-white hover:bg-primary text-primary hover:text-white p-3 rounded-full shadow-lg transition-all duration-200 active:scale-95 z-10"
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentIndex === index
                    ? 'bg-primary w-8'
                    : 'bg-border hover:bg-primary/50'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
