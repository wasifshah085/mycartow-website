import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Clock, Shield, Award, Wallet, Users, Headphones } from 'lucide-react';
import './WhyUs.css';

const FeatureItem = ({ feature, index }) => {
  const itemRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const { scrollYProgress } = useScroll({
    target: itemRef,
    offset: ["start end", "center center"]
  });

  const fillHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <motion.div
      ref={itemRef}
      className="feature-item"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
    >
      <div className="feature-icon">
        <div className="feature-icon-bg"></div>
        <motion.div className="feature-icon-fill" style={{ height: isMobile ? fillHeight : "0%" }} />
        <div className="feature-icon-content">
          <feature.icon size={22} />
        </div>
      </div>
      <div className="feature-content">
        <h4 className="feature-title">{feature.title}</h4>
        <p className="feature-description">{feature.description}</p>
      </div>
    </motion.div>
  );
};

const WhyUs = () => {
  const features = [
    {
      icon: Clock,
      title: '24/7 Availability',
      description: 'Day or night, weekday or holiday, we never close. Your emergency is our priority.',
    },
    {
      icon: Shield,
      title: 'Safe & Insured',
      description: 'Your vehicle is protected. Trained professionals handle every job with care.',
    },
    {
      icon: Award,
      title: 'Trusted Experts',
      description: 'Years of experience across Dubai. We know every road and shortcut.',
    },
    {
      icon: Wallet,
      title: 'Transparent Pricing',
      description: 'No hidden fees. No surprises. We quote upfront and stick to it.',
    },
    {
      icon: Users,
      title: 'All Vehicle Types',
      description: 'Sedans, SUVs, luxury cars, motorcycles. We have the right truck for every job.',
    },
    {
      icon: Headphones,
      title: 'Real Human Support',
      description: 'Talk to a real person when you call. No bots, no automated systems.',
    },
  ];

  return (
    <section id="why-us" className="why-us section">
      <div className="container">
        <div className="why-us-layout">
          <motion.div
            className="why-us-content"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="section-label">Why Choose Us</span>
            <h2 className="section-title" style={{ textAlign: 'left' }}>
              Dubai's Most Reliable Towing Service
            </h2>
            <p className="why-us-text">
              When you're stuck on the road, you need help fast, not a runaround.
              We've built our reputation on speed, transparency, and treating every customer
              like family.
            </p>

            <div className="why-us-stats">
              <div className="why-stat">
                <span className="why-stat-number">5000+</span>
                <span className="why-stat-label">Successful Rescues</span>
              </div>
              <div className="why-stat">
                <span className="why-stat-number">15 min</span>
                <span className="why-stat-label">Avg. Response</span>
              </div>
              <div className="why-stat">
                <span className="why-stat-number">24/7</span>
                <span className="why-stat-label">Always On</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="why-us-features"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {features.map((feature, index) => (
              <FeatureItem key={index} feature={feature} index={index} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
