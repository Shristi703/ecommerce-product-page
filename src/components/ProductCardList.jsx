import React from 'react';
import { Star, Plus } from 'lucide-react';
import './ProductCards.css';

const products = [
  {
    id: 1,
    name: 'Orange Juice',
    price: '$45.00',
    originalPrice: '$50.00',
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 2,
    name: 'Strawberry Juice',
    price: '$55.00',
    originalPrice: '$65.00',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1595981267035-7b04d84b4f1c?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 3,
    name: 'Mango Tango',
    price: '$40.00',
    originalPrice: '$48.00',
    rating: 4.3,
    image: 'https://images.unsplash.com/photo-1622597467836-f38240662c8c?auto=format&fit=crop&w=300&q=80',
  }
];

export default function ProductCardList() {
  return (
    <div className="product-cards-container">
      {products.map((product) => (
        <div key={product.id} className="juiceland-card">
          <div className="card-image-bg">
            <img src={product.image} alt={product.name} className="card-img" />
            <div className="card-rating">
              <Star size={12} fill="#FFB800" color="#FFB800" />
              <span>{product.rating}</span>
            </div>
          </div>
          
          <div className="card-content">
            <h3 className="card-title">{product.name}</h3>
            <div className="card-price-row">
              <div className="prices">
                <span className="current-price">{product.price}</span>
                <span className="old-price">{product.originalPrice}</span>
              </div>
              <button className="add-btn" aria-label={`Add ${product.name} to cart`}>
                <Plus size={18} color="white" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
