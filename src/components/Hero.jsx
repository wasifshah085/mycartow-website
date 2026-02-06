import { motion } from 'framer-motion';
import { Phone, MapPin, Clock, Shield } from 'lucide-react';
import WhatsAppIcon from './icons/WhatsAppIcon';
import './Hero.css';

const Hero = () => {
  const phoneNumber = '+9710565680550';
  const whatsappLink = `https://wa.me/971506808091?text=Hi, I need roadside assistance in Dubai`;

  const stats = [
    { icon: Clock, value: '15 min', label: 'Avg Response' },
    { icon: MapPin, value: 'Dubai', label: 'Wide Coverage' },
    { icon: Shield, value: '24/7', label: 'Always Available' },
  ];

  return (
    <section className="hero">
      <div className="hero-bg">
        <div className="hero-gradient"></div>
        <div className="hero-grid"></div>
      </div>

      <div className="hero-container">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Emergency Badge */}
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.4 }}
          >
            <span className="badge-pulse"></span>
            <span>🚨 Emergency Towing Available Now</span>
          </motion.div>

          {/* Headline */}
          <h1 className="hero-title">
            Stuck on the Road?
            <span className="hero-title-highlight"> We're on Our Way.</span>
          </h1>

          {/* Subheadline */}
          <p className="hero-subtitle">
            Dubai's trusted 24/7 towing & roadside assistance.
            Fast response, professional service, anywhere in Dubai.
          </p>

          {/* CTA Buttons */}
          <motion.div
            className="hero-cta"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <a href={`tel:${phoneNumber}`} className="btn btn-primary btn-large pulse">
              <Phone size={22} />
              <span>Call Now</span>
            </a>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-large pulse">
              <WhatsAppIcon size={22} />
              <span>WhatsApp Us</span>
            </a>
          </motion.div>

          {/* Trust Line */}
          <p className="hero-trust">
            ✓ No Hidden Fees &nbsp;•&nbsp; ✓ Fast Arrival &nbsp;•&nbsp; ✓ All Vehicle Types
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="hero-stats"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          {stats.map((stat, index) => (
            <div key={index} className="stat-item">
              <div className="stat-icon">
                <stat.icon size={24} />
              </div>
              <div className="stat-content">
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
      >
        <div className="scroll-mouse">
          <div className="scroll-wheel"></div>
        </div>
        <span>Scroll to explore</span>
      </motion.div>
    </section>
  );
};

export default Hero;
