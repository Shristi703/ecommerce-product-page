import React, { useState } from 'react';
import './ContactSection.css';

export default function ContactSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setEmail('');
      }, 4000);
    }
  };

  return (
    <section className="contact-section container" id="faq">
      <div className="contact-card">
        <h2 className="contact-title">
          Get in <span className="italic-serif">Touch with Us</span> 🍹
        </h2>
        <p className="contact-subtitle">
          Have questions or feedback? We're here to help and make your juice experience amazing. Reach out anytime!
        </p>

        <div className="hashtags-row">
          <span className="hashtag-badge">#CustomerSupport</span>
          <span className="hashtag-badge">#FreshJuices</span>
          <span className="hashtag-badge">#StayConnected</span>
          <span className="hashtag-badge">#HappySipping</span>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input 
            type="email" 
            placeholder="Enter your email address..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="contact-input"
          />
          <button type="submit" className="btn-accent submit-btn">
            {submitted ? 'Submitted! ✨' : 'Submit Now'}
          </button>
        </form>
      </div>
    </section>
  );
}
