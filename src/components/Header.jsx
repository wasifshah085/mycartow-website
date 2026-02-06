import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Menu, X } from 'lucide-react';
import WhatsAppIcon from './icons/WhatsAppIcon';
import './Header.css';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Areas', href: '#areas' },
    { name: 'FAQ', href: '#faq' },
  ];

  const phoneNumber = '+9710565680550';
  const whatsappLink = `https://wa.me/971506808091?text=Hi, I need roadside assistance in Dubai`;

  return (
    <>
      <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
        <div className="header-container">
          {/* Logo */}
          <a href="#" className="logo">
            <img src="/cartowlogo.png" alt="MYCARTOW" className="logo-image" />
          </a>

          {/* Desktop Navigation */}
          <nav className="nav-desktop">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="nav-link">
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="header-cta">
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="cta-btn whatsapp pulse">
              <WhatsAppIcon size={18} />
              <span>WhatsApp</span>
            </a>
            <a href={`tel:${phoneNumber}`} className="cta-btn call pulse">
              <Phone size={18} />
              <span>Call Now</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="mobile-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Emergency Banner */}
        <div className="emergency-banner">
          <span className="pulse-dot"></span>
          <span>24/7 Emergency Towing</span>
          <span className="separator">•</span>
          <span>Dubai Wide Coverage</span>
          <span className="separator">•</span>
          <a href={`tel:${phoneNumber}`}>Call: {phoneNumber}</a>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
          >
            <nav className="mobile-nav">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="mobile-nav-link"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </nav>
            <div className="mobile-cta">
              <a href={`tel:${phoneNumber}`} className="btn btn-primary btn-large pulse">
                <Phone size={20} />
                Call Now
              </a>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-large pulse">
                <WhatsAppIcon size={20} />
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
