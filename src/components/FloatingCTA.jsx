import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, X } from 'lucide-react';
import WhatsAppIcon from './icons/WhatsAppIcon';
import './FloatingCTA.css';

const FloatingCTA = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const phoneNumber = '+9710565680550';
  const whatsappLink = `https://wa.me/971506808091?text=Hi, I need roadside assistance in Dubai`;

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="floating-cta-container"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          transition={{ duration: 0.3 }}
        >
          {/* Expanded Options */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                className="floating-options"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
              >
                <a
                  href={`tel:${phoneNumber}`}
                  className="floating-option call"
                  aria-label="Call us"
                >
                  <Phone size={22} />
                  <span>Call Now</span>
                </a>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="floating-option whatsapp"
                  aria-label="WhatsApp us"
                >
                  <WhatsAppIcon size={22} />
                  <span>WhatsApp</span>
                </a>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Main Toggle Button */}
          <motion.button
            className={`floating-toggle ${isExpanded ? 'expanded' : ''}`}
            onClick={() => setIsExpanded(!isExpanded)}
            whileTap={{ scale: 0.95 }}
            aria-label="Toggle contact options"
          >
            {isExpanded ? (
              <X size={24} />
            ) : (
              <>
                <Phone size={24} />
                <span className="toggle-pulse"></span>
              </>
            )}
          </motion.button>

          {/* Mobile Bottom Bar */}
          <div className="mobile-cta-bar">
            <a href={`tel:${phoneNumber}`} className="mobile-cta-btn call">
              <Phone size={20} />
              <span>Call Now</span>
            </a>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-cta-btn whatsapp"
            >
              <WhatsAppIcon size={20} />
              <span>WhatsApp</span>
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FloatingCTA;
