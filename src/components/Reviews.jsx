import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import './Reviews.css';

const Reviews = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef(null);

  const handleScroll = () => {
    if (carouselRef.current) {
      const scrollLeft = carouselRef.current.scrollLeft;
      const cardWidth = carouselRef.current.offsetWidth;
      const newIndex = Math.round(scrollLeft / cardWidth);
      setActiveIndex(newIndex);
    }
  };

  const scrollToIndex = (index) => {
    if (carouselRef.current) {
      const cardWidth = carouselRef.current.offsetWidth;
      carouselRef.current.scrollTo({ left: cardWidth * index, behavior: 'smooth' });
      setActiveIndex(index);
    }
  };

  const reviews = [
    {
      name: 'Ahmed K.',
      location: 'Dubai Marina',
      text: 'My car broke down at 2 AM on Sheikh Zayed Road. Called MYCARTOW and they were there in under 20 minutes. Lifesaver!',
      rating: 5,
    },
    {
      name: 'Sarah M.',
      location: 'Business Bay',
      text: 'Professional service with transparent pricing. No surprise charges. The driver was polite and handled my car with care.',
      rating: 5,
    },
    {
      name: 'Khalid R.',
      location: 'JBR',
      text: "Flat tyre at Palm Jumeirah, they came and fixed it on the spot. Didn't even need a tow. Great roadside assistance!",
      rating: 5,
    },
    {
      name: 'Fatima A.',
      location: 'Downtown Dubai',
      text: 'Had my luxury car towed safely. They used a flatbed truck and took extra care. Highly recommend for expensive vehicles.',
      rating: 5,
    },
    {
      name: 'Raj P.',
      location: 'Deira',
      text: 'Battery died in the parking lot. Quick response, new battery installed in minutes. Fair price, no hassle.',
      rating: 5,
    },
    {
      name: 'Maria L.',
      location: 'Al Barsha',
      text: "Best towing experience I've had in Dubai. Quick, professional, and they actually answered the phone on first ring!",
      rating: 5,
    },
  ];

  return (
    <section id="reviews" className="reviews section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label">Customer Reviews</span>
          <h2 className="section-title">Trusted by Thousands</h2>
          <p className="section-subtitle">
            Real experiences from real customers. See why Dubai drivers trust us.
          </p>
        </motion.div>

        {/* Desktop Grid */}
        <div className="reviews-grid reviews-desktop">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              className="review-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Quote className="review-quote" size={24} />
              <div className="review-stars">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="review-text">{review.text}</p>
              <div className="review-author">
                <div className="review-avatar">
                  {review.name.charAt(0)}
                </div>
                <div className="review-info">
                  <span className="review-name">{review.name}</span>
                  <span className="review-location">{review.location}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="reviews-carousel-wrapper reviews-mobile">
          <div
            className="reviews-carousel"
            ref={carouselRef}
            onScroll={handleScroll}
          >
            {reviews.map((review, index) => (
              <div key={index} className="review-card carousel-card">
                <Quote className="review-quote" size={24} />
                <div className="review-stars">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="review-text">{review.text}</p>
                <div className="review-author">
                  <div className="review-avatar">
                    {review.name.charAt(0)}
                  </div>
                  <div className="review-info">
                    <span className="review-name">{review.name}</span>
                    <span className="review-location">{review.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Carousel Controls */}
          <div className="carousel-controls">
            <button
              className="carousel-arrow"
              onClick={() => scrollToIndex(Math.max(0, activeIndex - 1))}
              disabled={activeIndex === 0}
              aria-label="Previous review"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="carousel-dots">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  className={`carousel-dot ${index === activeIndex ? 'active' : ''}`}
                  onClick={() => scrollToIndex(index)}
                  aria-label={`Go to review ${index + 1}`}
                />
              ))}
            </div>

            <button
              className="carousel-arrow"
              onClick={() => scrollToIndex(Math.min(reviews.length - 1, activeIndex + 1))}
              disabled={activeIndex === reviews.length - 1}
              aria-label="Next review"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <p className="carousel-hint">Swipe to see more reviews</p>
        </div>

        <motion.div
          className="reviews-cta"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <div className="reviews-summary">
            <div className="summary-stars">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={24} fill="currentColor" />
              ))}
            </div>
            <span className="summary-text">
              <strong>5.0 Rating</strong> based on 500+ reviews
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Reviews;
