import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './JuicyDeals.css';

const deals = [
  {
    id: 1,
    title: 'Pineapple Detox Water',
    brokerage: '14% brokerage on all deals',
    discount: '24% Off',
    bgColor: '#FFF5E6',
    image: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 2,
    title: 'Mint Detox Water',
    brokerage: '9% brokerage on all deals',
    discount: '20% Off',
    bgColor: '#EBF9F1',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 3,
    title: 'Orange Detox Water',
    brokerage: '12% brokerage on all deals',
    discount: '12% Off',
    bgColor: '#FFF0EA',
    image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=500&q=80'
  }
];

export default function JuicyDeals() {
  return (
    <section className="juicy-deals container" id="pricing">
      <div className="section-header">
        <h2 className="section-title">
          Juicy Deals <span className="italic-serif">You Can't Miss</span> 🍹
        </h2>
        <p className="section-subtitle">
          Discover the juices everyone's craving — our most-loved blends, bursting with flavor and always refreshing.
        </p>
      </div>

      <div className="deals-grid">
        {deals.map(deal => (
          <div key={deal.id} className="deal-card" style={{ backgroundColor: deal.bgColor }}>
            <div className="deal-info">
              <span className="deal-discount-badge">{deal.discount}</span>
              <h3 className="deal-title">{deal.title}</h3>
              <p className="deal-brokerage">{deal.brokerage}</p>
              <button className="btn-accent deal-btn">Details</button>
            </div>
            <div className="deal-img-wrapper">
              <img src={deal.image} alt={deal.title} className="deal-img" />
            </div>
          </div>
        ))}
      </div>

      <div className="deals-nav-controls">
        <button className="nav-arrow" aria-label="Previous deals">
          <ChevronLeft size={20} />
        </button>
        <button className="nav-arrow" aria-label="Next deals">
          <ChevronRight size={20} />
        </button>
      </div>
    </section>
  );
}
