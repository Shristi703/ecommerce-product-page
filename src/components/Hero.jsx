import React from 'react';
import { Play, Star, ShoppingBag, Users } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero container">
      <div className="hero-grid">
        {/* Left Column: Title & Actions */}
        <div className="hero-left">
          <h1 className="hero-title">
            Taste the <br />
            <span className="italic-serif">Coolness of</span> <br />
            Summer
          </h1>
          
          <p className="hero-subtitle">
            Experience 100% natural, freshly squeezed fruit juices crafted for ultimate health, vitality, and pure summer joy.
          </p>

          <div className="hero-actions">
            <button className="play-btn" aria-label="Play introduction video">
              <div className="play-icon-circle">
                <Play size={20} fill="white" color="white" />
              </div>
            </button>
            <span className="get-started-label">Get started</span>
          </div>
        </div>

        {/* Right Column: Hero Image & Overlay Stats */}
        <div className="hero-right">
          <div className="hero-image-card">
            <img 
              src="https://images.unsplash.com/photo-1553177595-4de2bb0842b9?auto=format&fit=crop&w=1000&q=80" 
              alt="Fresh Watermelon Juice with Mint" 
              className="hero-img"
            />
            
            <div className="floating-badge-top">
              <span>+42 Types of Juice & Tea</span>
            </div>

            <div className="stats-glass-card">
              <div className="stat-col">
                <div className="stat-value-row">
                  <Star size={16} fill="#FFB800" color="#FFB800" />
                  <span className="stat-num">4.5</span>
                </div>
                <span className="stat-text">Satisfying</span>
              </div>

              <div className="stat-divider" />

              <div className="stat-col">
                <div className="stat-value-row">
                  <Users size={16} color="#FF4B4B" />
                  <span className="stat-num">2.4+</span>
                </div>
                <span className="stat-text">User</span>
              </div>

              <div className="stat-divider" />

              <div className="stat-col">
                <div className="stat-value-row">
                  <ShoppingBag size={16} color="#FF4B4B" />
                  <span className="stat-num">45+</span>
                </div>
                <span className="stat-text">Shopping</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
