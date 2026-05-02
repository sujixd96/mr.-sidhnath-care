import React from 'react';
import { Facebook, Instagram, Linkedin, Twitter, Phone, Mail, MapPin } from 'lucide-react';
import { Link } from "react-router-dom";

function Footer() {

  const quickLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Reviews', path: '/reviews' },
    

  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' }
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">

          {/* LOGO */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                <span className="text-primary font-bold text-xl">DS</span>
              </div>
              <div>
                <span className="text-xl font-bold">Dr. Sidhnath Singh</span>
                <p className="text-sm text-primary-foreground/80">Cardiology Specialist</p>
              </div>
            </div>
            <p className="text-sm text-primary-foreground/80">
              Providing exceptional cardiac care with compassion and expertise.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <span className="text-lg font-semibold mb-4 block">Quick links</span>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-sm text-primary-foreground/80 hover:text-white transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <span className="text-lg font-semibold mb-4 block">Contact info</span>
            <ul className="space-y-3">

              <li>
                <a
                  href="tel:8210309645"
                  className="flex items-center space-x-2 text-sm text-primary-foreground/80 hover:text-white"
                >
                  <Phone className="h-4 w-4" />
                  <span>8210309645</span>
                </a>
              </li>

              <li>
                <a
                  href="mailto:contact@drsidhnathsinghcardiology.com"
                  className="flex items-center space-x-2 text-sm text-primary-foreground/80 hover:text-white break-all"
                >
                  <Mail className="h-4 w-4" />
                  <span>contact@drsidhnathsinghcardiology.com</span>
                </a>
              </li>

              <li className="flex items-start space-x-2 text-sm text-primary-foreground/80">
                <MapPin className="h-4 w-4 mt-1" />
                <span>Patna, India</span>
              </li>

            </ul>
          </div>

          {/* SOCIAL */}
          <div>
            <span className="text-lg font-semibold mb-4 block">Follow us</span>
            <div className="flex space-x-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center transition hover:scale-110"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* BOTTOM */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-primary-foreground/80">
            © {new Date().getFullYear()} Dr. Sidhnath Singh Cardiology. All rights reserved.
          </p>

          <div className="flex gap-6">
            <Link to="#" className="text-sm text-primary-foreground/80 hover:text-white">
              Privacy Policy
            </Link>
            <Link to="#" className="text-sm text-primary-foreground/80 hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;