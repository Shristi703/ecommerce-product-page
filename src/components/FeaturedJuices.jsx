import React from 'react';
import { Star, Plus } from 'lucide-react';
import './FeaturedJuices.css';

const featuredProducts = [
  {
    id: 1,
    name: 'Mint Detox Water',
    sub: '100% organic mint & lime blend',
    price: '$10.00',
    discount: '-20% Off',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 2,
    name: 'Orange Detox Water',
    sub: 'Freshly pressed valencia oranges',
    price: '$12.00',
    discount: '-15% Off',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 3,
    name: 'Pineapple Detox Water',
    sub: 'Tropical pineapple & coconut water',
    price: '$14.00',
    discount: '-25% Off',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 4,
    name: 'Strawberry Juice',
    sub: 'Sweet wild strawberry infusion',
    price: '$15.00',
    discount: '-10% Off',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1595981267035-7b04d84b4f1c?auto=format&fit=crop&w=400&q=80'
  }
];

export default function FeaturedJuices() {
  return (
    <section className="featured-juices container" id="customer">
      <div className="section-header">
        <h2 className="section-title">
          The Fruit Juices <span className="italic-serif">We Ready For You</span> 🍊
        </h2>
        <p className="section-subtitle">
          Handcrafted daily with zero artificial sweeteners or preservatives. Pure fruit power.
        </p>
      </div>

      <div className="featured-grid">
        {featuredProducts.map(prod => (
          <div key={prod.id} className="featured-card">
            <div className="card-top">
              <span className="card-badge">{prod.discount}</span>
              <div className="card-img-holder">
                <img src={prod.image} alt={prod.name} className="featured-img" />
              </div>
            </div>

            <div className="card-bottom">
              <div className="rating-stars">
                {[...Array(prod.rating)].map((_, i) => (
                  <Star key={i} size={14} fill="#FFB800" color="#FFB800" />
                ))}
              </div>
              <h3 className="card-name">{prod.name}</h3>
              <p className="card-sub">{prod.sub}</p>

              <div className="card-footer-row">
                <span className="card-price">{prod.price}</span>
                <button className="add-plus-btn" aria-label={`Add ${prod.name} to cart`}>
                  <Plus size={18} color="white" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
