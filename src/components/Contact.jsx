import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import WhatsAppIcon from './icons/WhatsAppIcon';
import './Contact.css';

const Contact = () => {
  const phoneNumber = '+971506808091';
  const whatsappLink = `https://wa.me/971506808091?text=Hi, I need roadside assistance in Dubai`;
  const email = 'towingcar44@gmail.com';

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
              <a
                key={index}
                href={method.link}
                target={method.isExternal ? '_blank' : undefined}
                rel={method.isExternal ? 'noopener noreferrer' : undefined}
                className={`contact-method ${method.primary ? 'primary' : ''}`}
              >
                <div className="method-icon">
                  <method.icon size={28} />
                </div>
                <div className="method-content">
                  <span className="method-title">{method.title}</span>
                  <span className="method-subtitle">{method.subtitle}</span>
                  <span className="method-value">{method.value}</span>
                </div>
              </a>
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
