import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Moon, Sun, Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';
import logoIconDark from '@/assets/logo-icon-dark.png';
import logoIconLight from '@/assets/logo-icon-light.png';

const mainNavLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/events', label: 'Events' },
];

const workLinks = [
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/resume', label: 'Resume' },
  { href: '/plg-case', label: 'PLG Case Studies' },
];

const servicesLinks = [
  { href: '/professionals', label: 'For Professionals' },
  { href: '/business', label: 'For Business' },
  { href: '/educators', label: 'For Educators' },
  { href: '/trainings', label: 'Trainings' },
];

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isWorkOpen, setIsWorkOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const [isMobileWorkOpen, setIsMobileWorkOpen] = useState(false);
  const location = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const workDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsServicesOpen(false);
    setIsWorkOpen(false);
    setIsMobileServicesOpen(false);
    setIsMobileWorkOpen(false);
  }, [location.pathname]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsServicesOpen(false);
      }
      if (workDropdownRef.current && !workDropdownRef.current.contains(event.target as Node)) {
        setIsWorkOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isServicesActive = servicesLinks.some(link => location.pathname === link.href);
  const isWorkActive = workLinks.some(link => location.pathname === link.href);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-background/95 backdrop-blur-md shadow-md' : 'bg-transparent'}`}>
      <div className="container-wide">
        <nav className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img 
              src={theme === 'dark' ? logoIconDark : logoIconLight} 
              alt="The DigiTech Strategist" 
              className="h-10 w-10 md:h-12 md:w-12" 
            />
            <span className={`hidden sm:block font-semibold transition-colors ${isScrolled || theme === 'light' ? 'text-foreground' : 'text-white'}`}>
              The DigiTech Strategist
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {mainNavLinks.slice(0, 2).map(link => (
              <Link
                key={link.href}
                to={link.href}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === link.href
                    ? 'text-gold'
                    : (isScrolled || theme === 'light')
                    ? 'text-muted-foreground hover:text-foreground'
                    : 'text-white hover:text-gold'
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* Services Dropdown */}
            <div ref={dropdownRef} className="relative">
              <button
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className={`flex items-center gap-1 text-sm font-medium transition-colors ${
                  isServicesActive
                    ? 'text-gold'
                    : (isScrolled || theme === 'light')
                    ? 'text-muted-foreground hover:text-foreground'
                    : 'text-white hover:text-gold'
                }`}
              >
                Services
                <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {isServicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full left-0 mt-2 w-48 py-2 bg-card border border-border rounded-xl shadow-lg z-50"
                  >
                    {servicesLinks.map(link => (
                      <Link
                        key={link.href}
                        to={link.href}
                        className={`block px-4 py-2.5 text-sm transition-colors ${
                          location.pathname === link.href
                            ? 'text-gold bg-gold/10'
                            : 'text-foreground hover:bg-muted hover:text-foreground'
                        }`}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Work Dropdown */}
            <div ref={workDropdownRef} className="relative">
              <button
                onClick={() => setIsWorkOpen(!isWorkOpen)}
                className={`flex items-center gap-1 text-sm font-medium transition-colors ${
                  isWorkActive
                    ? 'text-gold'
                    : (isScrolled || theme === 'light')
                    ? 'text-muted-foreground hover:text-foreground'
                    : 'text-white hover:text-gold'
                }`}
              >
                Work
                <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isWorkOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {isWorkOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full left-0 mt-2 w-40 py-2 bg-card border border-border rounded-xl shadow-lg z-50"
                  >
                    {workLinks.map(link => (
                      <Link
                        key={link.href}
                        to={link.href}
                        className={`block px-4 py-2.5 text-sm transition-colors ${
                          location.pathname === link.href
                            ? 'text-gold bg-gold/10'
                            : 'text-foreground hover:bg-muted hover:text-foreground'
                        }`}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {mainNavLinks.slice(2).map(link => (
              <Link
                key={link.href}
                to={link.href}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === link.href
                    ? 'text-gold'
                    : (isScrolled || theme === 'light')
                    ? 'text-muted-foreground hover:text-foreground'
                    : 'text-white hover:text-gold'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-secondary hover:bg-muted transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="h-5 w-5 text-foreground" />
              ) : (
                <Moon className="h-5 w-5 text-foreground" />
              )}
            </button>

            {/* CTA Button */}
            <Link to="/professionals#offer" className="hidden sm:block btn-primary text-sm py-2 px-4">
              Get the Blueprint
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg bg-secondary hover:bg-muted transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5 text-foreground" />
              ) : (
                <Menu className="h-5 w-5 text-foreground" />
              )}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-t border-border"
          >
            <div className="container-wide py-4 flex flex-col gap-2">
              {mainNavLinks.slice(0, 2).map(link => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`text-left py-3 px-4 rounded-lg font-medium transition-colors ${
                    location.pathname === link.href
                      ? 'text-primary bg-primary/10'
                      : 'text-foreground hover:bg-muted'
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              {/* Mobile Services Dropdown */}
              <div className="flex flex-col">
                <button
                  onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                  className={`flex items-center justify-between py-3 px-4 rounded-lg font-medium transition-colors ${
                    isServicesActive
                      ? 'text-primary bg-primary/10'
                      : 'text-foreground hover:bg-muted'
                  }`}
                >
                  Services
                  <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isMobileServicesOpen ? 'rotate-180' : ''}`} />
                </button>
                
                <AnimatePresence>
                  {isMobileServicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="pl-4 flex flex-col gap-1 mt-1">
                        {servicesLinks.map(link => (
                          <Link
                            key={link.href}
                            to={link.href}
                            className={`text-left py-2.5 px-4 rounded-lg text-sm transition-colors ${
                              location.pathname === link.href
                                ? 'text-gold bg-gold/10'
                                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                            }`}
                          >
                            {link.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Mobile Work Dropdown */}
              <div className="flex flex-col">
                <button
                  onClick={() => setIsMobileWorkOpen(!isMobileWorkOpen)}
                  className={`flex items-center justify-between py-3 px-4 rounded-lg font-medium transition-colors ${
                    isWorkActive
                      ? 'text-primary bg-primary/10'
                      : 'text-foreground hover:bg-muted'
                  }`}
                >
                  Work
                  <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isMobileWorkOpen ? 'rotate-180' : ''}`} />
                </button>
                
                <AnimatePresence>
                  {isMobileWorkOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="pl-4 flex flex-col gap-1 mt-1">
                        {workLinks.map(link => (
                          <Link
                            key={link.href}
                            to={link.href}
                            className={`text-left py-2.5 px-4 rounded-lg text-sm transition-colors ${
                              location.pathname === link.href
                                ? 'text-gold bg-gold/10'
                                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                            }`}
                          >
                            {link.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {mainNavLinks.slice(2).map(link => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`text-left py-3 px-4 rounded-lg font-medium transition-colors ${
                    location.pathname === link.href
                      ? 'text-primary bg-primary/10'
                      : 'text-foreground hover:bg-muted'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              
              <Link to="/professionals#offer" className="btn-primary text-center mt-2">
                Get the Blueprint
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
