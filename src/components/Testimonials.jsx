import React from 'react';
import { Star } from 'lucide-react';
import './Testimonials.css';

export default function Testimonials() {
  return (
    <section className="testimonials container" id="testimonials">
      <div className="section-header">
        <h2 className="section-title">
          Real Reviews from <span className="italic-serif">Real Juice Lovers</span> 🍓
        </h2>
        <p className="section-subtitle">
          ...you see everywhere talking about the taste, the freshness, and the feel-good vibes in every sip.
        </p>
      </div>

      <div className="testimonial-card-wrapper">
        <div className="testimonial-left">
          <div className="stars-row">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={22} fill="#FFB800" color="#FFB800" />
            ))}
          </div>

          <blockquote className="testimonial-quote">
            "I've tried a lot of detox drinks before, but the strawberry detox juice totally blew my mind! 🍓 It's the perfect balance of sweet and refreshing — not too sugary, and it actually feels like it's doing something good for my body. I've been drinking it every morning for a week now, and I already feel lighter, less bloated, and more energized throughout the day. The natural strawberry flavor is so fresh! Plus, it's become my little self-care ritual. Thoroughly love it. Highly recommend for anyone seeking a tasty and effective boost!"
          </blockquote>

          <div className="user-profile">
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80" 
              alt="Madantha Danase" 
              className="user-avatar"
            />
            <div className="user-info">
              <span className="user-name">Madantha Danase</span>
              <span className="user-role">UI/UX Designer</span>
            </div>
          </div>
        </div>

        <div className="testimonial-right">
          <div className="testimonial-image-holder">
            <img 
              src="https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80" 
              alt="Strawberry Juice Bottle with Fresh Ingredients" 
              className="testimonial-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
