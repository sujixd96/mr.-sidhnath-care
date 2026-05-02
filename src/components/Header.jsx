import React, { useState, useEffect } from 'react';
import { Menu, Phone } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Link, useLocation } from "react-router-dom";

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const location = useLocation();

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Contact', path: '/contact' },
    { label: 'Reviews', path: '/reviews' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* HEADER */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md'
            : 'bg-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">

            {/* LOGO */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary rounded-xl flex items-center justify-center">
                <span className="text-white font-bold">DS</span>
              </div>

              <div>
                <h1 className="text-sm sm:text-lg font-bold">
                  Dr. Sidhnath Singh
                </h1>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Cardiologist
                </p>
              </div>
            </Link>

            {/* DESKTOP NAV */}
            <nav className="hidden lg:flex items-center space-x-2">
              {navLinks.map((link, i) => (
                <Link
                  key={i}
                  to={link.path}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                    location.pathname === link.path
                      ? 'text-primary bg-primary/10'
                      : 'hover:text-primary hover:bg-primary/5'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* BUTTON */}
            <div className="hidden lg:flex">
             <Link to="/appointment">
                <Button className="bg-primary text-white px-6">
                  Book Appointment
                </Button>
              </Link>
            </div>

            {/* MOBILE MENU */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>

              <SheetContent side="right" className="w-[85vw] max-w-[320px]">

                <div className="flex flex-col space-y-6 mt-6">

                  {/* MOBILE HEADER */}
                  <div className="flex items-center space-x-3 pb-4 border-b">
                    <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold">DS</span>
                    </div>
                    <div>
                      <h2 className="text-base font-bold">Dr. Sidhnath Singh</h2>
                      <p className="text-xs text-muted-foreground">Cardiologist</p>
                    </div>
                  </div>

                  {/* NAV */}
                  <nav className="flex flex-col space-y-2">
                    {navLinks.map((link, i) => (
                      <Link
                        key={i}
                        to={link.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`px-4 py-3 rounded-lg ${
                          location.pathname === link.path
                            ? 'text-primary bg-primary/10'
                            : 'hover:bg-muted'
                        }`}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </nav>

                  {/* BUTTON */}
                  <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>
                    <Button className="bg-primary text-white w-full">
                      Book Appointment
                    </Button>
                  </Link>

                  {/* PHONE */}
                  <a
                    href="tel:8210309645"
                    className="flex items-center space-x-3 pt-4 border-t"
                  >
                    <Phone className="h-5 w-5" />
                    <span>8210309645</span>
                  </a>

                </div>
              </SheetContent>
            </Sheet>

          </div>
        </div>
      </header>

      {/* OVERLAP FIX */}
      <div className="h-20"></div>
    </>
  );
}

export default Header;