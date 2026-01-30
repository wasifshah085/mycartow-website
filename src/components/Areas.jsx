import { motion } from 'framer-motion';
import { MapPin, Check } from 'lucide-react';
import './Areas.css';

const Areas = () => {
  const areas = [
    'Downtown Dubai',
    'Dubai Marina',
    'JBR & Palm Jumeirah',
    'Business Bay',
    'DIFC',
    'Deira',
    'Bur Dubai',
    'Jumeirah',
    'Al Quoz',
    'Sheikh Zayed Road',
    'Dubai Silicon Oasis',
    'Dubai Sports City',
    'Motor City',
    'Arabian Ranches',
    'Dubai Hills',
    'Mirdif',
    'Al Barsha',
    'Discovery Gardens',
    'JVC & JVT',
    'Dubai Airport Area',
    'Al Rashidiya',
    'International City',
    'Dubai Investment Park',
    'Jebel Ali',
  ];

  return (
    <section id="areas" className="areas section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label">Service Areas</span>
          <h2 className="section-title">We Cover All of Dubai</h2>
          <p className="section-subtitle">
            Wherever you are in Dubai, help is just a call away. Our trucks are strategically positioned across the city.
          </p>
        </motion.div>

        <motion.div
          className="areas-grid"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {areas.map((area, index) => (
            <motion.div
              key={index}
              className="area-item"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.02, duration: 0.3 }}
            >
              <Check size={14} className="area-check" />
              <span>{area}</span>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="areas-note"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <MapPin size={20} />
          <span>
            Don't see your area? We still cover it. <strong>All of Dubai & surrounding areas</strong> are within our service range.
          </span>
        </motion.div>
      </div>
    </section>
  );
};

export default Areas;
