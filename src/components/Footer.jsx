import { Phone, Mail, MapPin, Facebook } from 'lucide-react';
import WhatsAppIcon from './icons/WhatsAppIcon';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const phoneNumber = '+9710565680550';
  const whatsappLink = `https://wa.me/9710565680550?text=Hi, I need roadside assistance in Dubai`;
  const facebookLink = 'https://www.facebook.com/61586993322410/';

  const services = [
    'Car Towing',
    'Tyre Replacement',
    'Motorcycle Towing',
    'Luxury Car Towing',
    'Roadside Assistance',
    'Battery Replacement',
  ];

  const areas = [
    'Downtown Dubai',
    'Dubai Marina',
    'Business Bay',
    'Palm Jumeirah',
    'JBR',
    'Deira',
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          {/* Brand Column */}
          <div className="footer-brand">
            <a href="#" className="footer-logo">
              <img src="/cartowlogo.png" alt="MYCARTOW" className="logo-image" />
            </a>
            <p className="footer-tagline">
              Dubai's trusted 24/7 towing and roadside assistance service.
              Fast, reliable, and always there when you need us.
            </p>
            <div className="footer-contact">
              <a href={`tel:${phoneNumber}`} className="footer-contact-item">
                <Phone size={16} />
                <span>+971 056 568 0550</span>
              </a>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="footer-contact-item">
                <WhatsAppIcon size={16} />
                <span>WhatsApp</span>
              </a>
              <a href="mailto:harveeysp13@gmail.com" className="footer-contact-item">
                <Mail size={16} />
                <span>harveeysp13@gmail.com</span>
              </a>
              <a href={facebookLink} target="_blank" rel="noopener noreferrer" className="footer-contact-item">
                <Facebook size={16} />
                <span>Facebook</span>
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div className="footer-column">
            <h4 className="footer-title">Services</h4>
            <ul className="footer-links">
              {services.map((service, index) => (
                <li key={index}>
                  <a href="#services">{service}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Areas Column - Desktop Only */}
          <div className="footer-column footer-areas-desktop">
            <h4 className="footer-title">Service Areas</h4>
            <ul className="footer-links">
              {areas.map((area, index) => (
                <li key={index}>
                  <a href="#areas">{area}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links Column */}
          <div className="footer-column">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#services">Our Services</a></li>
              <li><a href="#how-it-works">How It Works</a></li>
              <li><a href="#why-us">Why Choose Us</a></li>
              <li><a href="#reviews">Reviews</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#contact">Contact Us</a></li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-copyright">
            <p>© {currentYear} MYCARTOW. All rights reserved.</p>
            <p className="footer-location">
              <MapPin size={14} />
              <span>Dubai, United Arab Emirates</span>
            </p>
            <p className="footer-credit">
              Designed and Developed by <a href="https://zyvonsolutions.web.app/" target="_blank" rel="noopener noreferrer">Zyvon Solutions</a>
            </p>
          </div>
          <div className="footer-emergency">
            <span className="emergency-text">Emergency?</span>
            <a href={`tel:${phoneNumber}`} className="emergency-cta">
              <Phone size={16} />
              Call Now
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
