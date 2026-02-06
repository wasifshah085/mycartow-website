import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Facebook } from 'lucide-react';
import WhatsAppIcon from './icons/WhatsAppIcon';
import './Contact.css';

const ContactMethod = ({ method, index }) => {
  const methodRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const { scrollYProgress } = useScroll({
    target: methodRef,
    offset: ["start end", "center center"]
  });

  const fillHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <a
      ref={methodRef}
      href={method.link}
      target={method.isExternal ? '_blank' : undefined}
      rel={method.isExternal ? 'noopener noreferrer' : undefined}
      className={`contact-method ${method.primary ? 'primary' : ''}`}
    >
      <div className="method-icon">
        <div className="method-icon-bg"></div>
        <motion.div className="method-icon-fill" style={{ height: isMobile ? fillHeight : "0%" }} />
        <div className="method-icon-content">
          <method.icon size={28} />
        </div>
      </div>
      <div className="method-content">
        <span className="method-title">{method.title}</span>
        <span className="method-subtitle">{method.subtitle}</span>
        <span className="method-value">{method.value}</span>
      </div>
    </a>
  );
};

const Contact = () => {
  const phoneNumber = '+9710565680550';
  const whatsappLink = `https://wa.me/9710565680550?text=Hi, I need roadside assistance in Dubai`;
  const email = 'harveeysp13@gmail.com';
  const facebookLink = 'https://www.facebook.com/61586993322410/';

  const contactMethods = [
    {
      icon: Phone,
      title: 'Call Us',
      subtitle: 'Fastest response',
      value: 'Call Now',
      link: `tel:${phoneNumber}`,
      primary: true,
    },
    {
      icon: WhatsAppIcon,
      title: 'WhatsApp',
      subtitle: 'Send location easily',
      value: 'Message Us',
      link: whatsappLink,
      isExternal: true,
    },
    {
      icon: Mail,
      title: 'Email',
      subtitle: 'For inquiries',
      value: email,
      link: `mailto:${email}`,
    },
    {
      icon: Facebook,
      title: 'Facebook',
      subtitle: 'Follow us',
      value: 'Visit Page',
      link: facebookLink,
      isExternal: true,
    },
  ];

  const info = [
    {
      icon: MapPin,
      label: 'Service Area',
      value: 'All of Dubai, UAE',
    },
    {
      icon: Clock,
      label: 'Working Hours',
      value: '24/7, 365 Days',
    },
  ];

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label">Contact Us</span>
          <h2 className="section-title">Need Help Right Now?</h2>
          <p className="section-subtitle">
            Don't wait. Reach out through any channel. We respond immediately.
          </p>
        </motion.div>

        <div className="contact-layout">
          <motion.div
            className="contact-methods"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {contactMethods.map((method, index) => (
              <ContactMethod key={index} method={method} index={index} />
            ))}
          </motion.div>

          <motion.div
            className="contact-info"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <div className="info-card">
              <h3 className="info-title">Quick Info</h3>
              {info.map((item, index) => (
                <div key={index} className="info-item">
                  <item.icon size={18} className="info-icon" />
                  <div className="info-content">
                    <span className="info-label">{item.label}</span>
                    <span className="info-value">{item.value}</span>
                  </div>
                </div>
              ))}

              <div className="info-emergency">
                <span className="emergency-badge">
                  <span className="emergency-pulse"></span>
                  Emergency Line Active
                </span>
                <p>For urgent roadside assistance, calling is the fastest way to reach us.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
