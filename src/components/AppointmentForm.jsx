
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, Phone, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

function AppointmentForm() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    preferredDate: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    if (!formData.fullName.trim()) {
      toast({
        title: 'Validation error',
        description: 'Please enter your full name.',
        variant: 'destructive'
      });
      return false;
    }

    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(formData.phone.replace(/\s/g, ''))) {
      toast({
        title: 'Validation error',
        description: 'Please enter a valid 10-digit phone number.',
        variant: 'destructive'
      });
      return false;
    }

    if (!formData.preferredDate) {
      toast({
        title: 'Validation error',
        description: 'Please select a preferred date.',
        variant: 'destructive'
      });
      return false;
    }

    const selectedDate = new Date(formData.preferredDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      toast({
        title: 'Validation error',
        description: 'Please select a future date.',
        variant: 'destructive'
      });
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
      const newAppointment = {
        id: Date.now(),
        ...formData,
        submittedAt: new Date().toISOString()
      };
      appointments.push(newAppointment);
      localStorage.setItem('appointments', JSON.stringify(appointments));

      await new Promise(resolve => setTimeout(resolve, 1000));

      toast({
        title: 'Appointment request submitted',
        description: 'We will contact you shortly to confirm your appointment.'
      });

      setFormData({
        fullName: '',
        phone: '',
        preferredDate: '',
        message: ''
      });
    } catch (error) {
      toast({
        title: 'Submission failed',
        description: 'Please try again or call us directly.',
        variant: 'destructive'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="appointment" className="py-24 bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%239C92AC" fill-opacity="0.4"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" style={{ letterSpacing: '-0.02em' }}>
            Book your appointment
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Take the first step towards better heart health
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-effect rounded-2xl p-8 md:p-12 shadow-2xl"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="fullName" className="text-base font-semibold text-foreground flex items-center">
                <User className="h-4 w-4 mr-2 text-primary" />
                Full name
              </Label>
              <Input
                id="fullName"
                name="fullName"
                type="text"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
                className="text-foreground placeholder:text-muted-foreground bg-white"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-base font-semibold text-foreground flex items-center">
                <Phone className="h-4 w-4 mr-2 text-primary" />
                Phone number
              </Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your 10-digit phone number"
                required
                className="text-foreground placeholder:text-muted-foreground bg-white"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="preferredDate" className="text-base font-semibold text-foreground flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-primary" />
                Preferred date
              </Label>
              <Input
                id="preferredDate"
                name="preferredDate"
                type="date"
                value={formData.preferredDate}
                onChange={handleChange}
                required
                min={new Date().toISOString().split('T')[0]}
                className="text-foreground placeholder:text-muted-foreground bg-white"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="message" className="text-base font-semibold text-foreground flex items-center">
                <MessageSquare className="h-4 w-4 mr-2 text-primary" />
                Message / Notes
              </Label>
              <Textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Any specific concerns or questions? (Optional)"
                rows={4}
                className="text-foreground placeholder:text-muted-foreground bg-white resize-none"
              />
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-6 text-lg transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Submitting...' : 'Book your appointment now'}
            </Button>
          </form>

          <p className="text-sm text-muted-foreground text-center mt-6">
            We will contact you within 24 hours to confirm your appointment
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default AppointmentForm;
