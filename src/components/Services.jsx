import { motion } from 'framer-motion';
import { Truck, CircleDot, Bike, Car, Wrench, Battery, Phone } from 'lucide-react';
import './Services.css';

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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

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

        <motion.div
          className="services-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {services.map((service, index) => (
            <motion.div key={index} className="service-card" variants={itemVariants}>
              <div className="service-icon">
                <service.icon size={28} />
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
          ))}
        </motion.div>

        <motion.div
          className="services-cta"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <p>Need help now? Don't wait.</p>
          <a href="tel:+971506808091" className="btn btn-primary">
            <Phone size={20} />
            Call +971 50 680 8091
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
