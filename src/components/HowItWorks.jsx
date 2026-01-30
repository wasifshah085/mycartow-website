import { motion } from 'framer-motion';
import { Phone, MapPin, Truck, CheckCircle } from 'lucide-react';
import './HowItWorks.css';

const HowItWorks = () => {
  const steps = [
    {
      icon: Phone,
      number: '01',
      title: 'Call or WhatsApp',
      description: 'Reach us instantly. Tell us your location and the issue.',
    },
    {
      icon: MapPin,
      number: '02',
      title: 'Share Location',
      description: 'Drop a pin or describe where you are. We track you live.',
    },
    {
      icon: Truck,
      number: '03',
      title: 'We Dispatch',
      description: 'Nearest available truck heads your way immediately.',
    },
    {
      icon: CheckCircle,
      number: '04',
      title: 'Problem Solved',
      description: "We fix, tow, or transport. You're back on track.",
    },
  ];

  return (
    <section id="how-it-works" className="how-it-works section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label">How It Works</span>
          <h2 className="section-title">Help in 4 Simple Steps</h2>
          <p className="section-subtitle">
            No apps to download. No complicated process. Just call and we're there.
          </p>
        </motion.div>

        <div className="steps-container">
          <div className="steps-line"></div>
          <div className="steps-grid">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                className="step-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
              >
                <div className="step-number">{step.number}</div>
                <div className="step-icon">
                  <step.icon size={28} />
                </div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-description">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          className="how-cta"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <span className="how-cta-badge">Average response time</span>
          <span className="how-cta-time">15 minutes</span>
          <span className="how-cta-note">*depending on traffic and location</span>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
