import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Truck, CircleDot, Bike, Car, Wrench, Battery, Phone } from 'lucide-react';
import './Services.css';

const ServiceCard = ({ service, index }) => {
  const cardRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "center center"]
  });

  const fillHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <motion.div
      ref={cardRef}
      className="service-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <div className="service-icon">
        <div className="icon-background"></div>
        <motion.div
          className="icon-fill"
          style={{ height: isMobile ? fillHeight : "0%" }}
        />
        <div className="icon-content">
          <service.icon size={28} />
        </div>
      </div>
      <h3 className="service-title">{service.title}</h3>
      <p className="service-description">{service.description}</p>
      <ul className="service-features">
        {service.features.map((feature, idx) => (
          <li key={idx}>
            <span className="feature-check">✓</span>
            {feature}
          </li>
        ))}
      </ul>
    </motion.div>
  );
};

const Services = () => {
  const services = [
    {
      icon: Truck,
      title: 'Car Towing',
      description: 'Fast flatbed towing for all vehicles. Breakdowns, accidents, or transport. We handle it safely.',
      features: ['Flatbed trucks', 'All car types', 'Damage-free transport'],
    },
    {
      icon: CircleDot,
      title: 'Tyre Replacement',
      description: 'Flat tyre? We come to you with on-site replacement. Back on the road in minutes.',
      features: ['On-site service', 'All tyre sizes', 'Quick change'],
    },
    {
      icon: Bike,
      title: 'Motorcycle Towing',
      description: 'Specialized equipment for safe motorcycle transport. Your bike in expert hands.',
      features: ['Secure transport', 'Bike-specific gear', 'Careful handling'],
    },
    {
      icon: Car,
      title: 'Luxury Car Towing',
      description: 'Premium handling for high-end vehicles. Enclosed transport available for extra protection.',
      features: ['Premium care', 'Expert handlers', 'Insured transport'],
    },
    {
      icon: Wrench,
      title: 'Roadside Assistance',
      description: 'Locked out? Engine trouble? Our technicians solve common issues on the spot.',
      features: ['Lockout service', 'Jump starts', 'Minor repairs'],
    },
    {
      icon: Battery,
      title: 'Battery Replacement',
      description: 'Dead battery? We bring a new one and install it on location. No garage needed.',
      features: ['Mobile service', 'Quality batteries', 'Instant install'],
    },
  ];

  return (
    <section id="services" className="services section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label">Our Services</span>
          <h2 className="section-title">One Call. Any Emergency.</h2>
          <p className="section-subtitle">
            From flat tyres to engine failure, we've got every roadside situation covered, 24/7.
          </p>
        </motion.div>

        <div className="services-grid">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>

        <motion.div
          className="services-cta"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <p>Need help now? Don't wait.</p>
          <a href="tel:+9710565680550" className="btn btn-primary">
            <Phone size={20} />
            Call +971 50 680 8091
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
