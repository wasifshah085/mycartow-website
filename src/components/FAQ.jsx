import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import './FAQ.css';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: 'How quickly can you reach me in Dubai?',
      answer: "Our average response time is 15-20 minutes within Dubai city limits. We have multiple trucks positioned across the city to ensure fast arrival, even during peak hours.",
    },
    {
      question: 'Do you offer 24/7 emergency towing?',
      answer: "Yes, we operate 24 hours a day, 7 days a week, 365 days a year, including holidays. Call us anytime and we'll be there.",
    },
    {
      question: 'What types of vehicles do you tow?',
      answer: 'We tow all vehicle types: sedans, SUVs, sports cars, luxury vehicles, motorcycles, and commercial vehicles. We use flatbed trucks for safe transport of all vehicle types.',
    },
    {
      question: 'How much does towing cost in Dubai?',
      answer: 'Our pricing depends on your location and distance. We provide upfront quotes with no hidden fees. Call us for an instant quote based on your specific situation.',
    },
    {
      question: "Can you help if I'm locked out of my car?",
      answer: 'Yes! Our roadside assistance includes lockout service. Our technicians can safely unlock your vehicle without causing damage.',
    },
    {
      question: 'Do you handle luxury and sports cars?',
      answer: 'Absolutely. We specialize in luxury car towing with enclosed flatbed options for extra protection. Your high-end vehicle is in expert hands.',
    },
    {
      question: 'Can you replace my battery on the spot?',
      answer: 'Yes, we offer mobile battery replacement. We carry quality batteries and can install a new one at your location. No towing needed.',
    },
    {
      question: 'Which areas of Dubai do you cover?',
      answer: 'We cover all of Dubai including Downtown, Marina, JBR, Palm Jumeirah, Business Bay, DIFC, Deira, Bur Dubai, Al Quoz, and all surrounding areas.',
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept cash, credit/debit cards, and bank transfers. Payment is made after service completion. No upfront payment required.',
    },
    {
      question: 'Is my vehicle insured during towing?',
      answer: 'Yes, all vehicles are covered by our insurance during transport. We handle every vehicle with professional care and full liability coverage.',
    },
  ];

  return (
    <section id="faq" className="faq section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label">FAQ</span>
          <h2 className="section-title">Common Questions</h2>
          <p className="section-subtitle">
            Quick answers to help you when you need it most.
          </p>
        </motion.div>

        <div className="faq-grid">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              className={`faq-item ${openIndex === index ? 'open' : ''}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
            >
              <button
                className="faq-question"
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                aria-expanded={openIndex === index}
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`faq-icon ${openIndex === index ? 'rotated' : ''}`}
                  size={20}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    className="faq-answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p>{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
