import React, { useState, useEffect } from 'react';
import { Heart, Minus, Plus, ShoppingBag, Check, Star } from 'lucide-react';
import './ProductDetail.css';

const galleryImages = [
  'https://images.unsplash.com/photo-1553177595-4de2bb0842b9?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=1000&q=80'
];

const colors = [
  { id: 'watermelon', name: 'Watermelon Glow', hex: '#FF4B4B' },
  { id: 'mint', name: 'Mint Refresh', hex: '#2ECC71' },
  { id: 'orange', name: 'Valencia Orange', hex: '#FF9F43' },
  { id: 'pineapple', name: 'Pineapple Burst', hex: '#F1C40F' }
];

const sizes = ['250 ml', '500 ml', '1 Liter'];

export default function ProductDetail() {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isFadingImage, setIsFadingImage] = useState(false);
  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const [selectedSize, setSelectedSize] = useState(sizes[1]);
  const [quantity, setQuantity] = useState(1);
  const [qtyAnimDirection, setQtyAnimDirection] = useState('');
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [wishlistBouncing, setWishlistBouncing] = useState(false);
  const [addToBagState, setAddToBagState] = useState('idle'); // 'idle' | 'loading' | 'success'
  const [showToast, setShowToast] = useState(false);

  const handleThumbnailClick = (index) => {
    if (index === activeImageIndex) return;
    setIsFadingImage(true);
    setTimeout(() => {
      setActiveImageIndex(index);
      setIsFadingImage(false);
    }, 200);
  };

  const handleQuantityChange = (type) => {
    if (type === 'inc' && quantity < 10) {
      setQtyAnimDirection('up');
      setQuantity(q => q + 1);
    } else if (type === 'dec' && quantity > 1) {
      setQtyAnimDirection('down');
      setQuantity(q => q - 1);
    }
  };

  const handleWishlistToggle = () => {
    setWishlistBouncing(true);
    setIsWishlisted(!isWishlisted);
    setTimeout(() => setWishlistBouncing(false), 400);
  };

  const handleAddToBag = () => {
    if (addToBagState !== 'idle') return;
    setAddToBagState('loading');
    
    setTimeout(() => {
      setAddToBagState('success');
      setShowToast(true);

      setTimeout(() => {
        setAddToBagState('idle');
      }, 2500);

      setTimeout(() => {
        setShowToast(false);
      }, 4000);
    }, 1200);
  };

  return (
    <section className="product-detail-section container" id="product-details">
      {/* Toast Notification */}
      <div className={`toast-notification ${showToast ? 'toast-visible' : ''}`}>
        <div className="toast-content">
          <div className="toast-check"><Check size={16} color="white" /></div>
          <span>Added <strong>{quantity}x {selectedColor.name} ({selectedSize})</strong> to your bag!</span>
        </div>
      </div>

      <div className="product-detail-grid">
        {/* Left Column: Product Gallery */}
        <div className="product-gallery">
          <div className="gallery-main-view">
            <img 
              src={galleryImages[activeImageIndex]} 
              alt="Juiceland Product View" 
              className={`main-gallery-img ${isFadingImage ? 'img-fade' : ''}`}
            />
            <span className="badge-overlay">-20% OFF</span>
          </div>

          <div className="gallery-thumbnails">
            {galleryImages.map((img, i) => (
              <button
                key={i}
                className={`thumbnail-item ${i === activeImageIndex ? 'active' : ''}`}
                onClick={() => handleThumbnailClick(i)}
                aria-label={`View image ${i + 1}`}
              >
                <img src={img} alt={`Thumbnail ${i + 1}`} />
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Staggered Product Info */}
        <div className="product-info-panel">
          <div className="stagger-item delay-1">
            <span className="brand-tag">Fresh Juice Series</span>
            <h1 className="product-heading">Juiceland Organic Detox Elixir</h1>
            
            <div className="rating-row">
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="#FFB800" color="#FFB800" />
                ))}
              </div>
              <span className="rating-score">4.9</span>
              <span className="rating-count">(184 Reviews)</span>
            </div>
          </div>

          <div className="stagger-item delay-2 price-section">
            <span className="current-price">$12.00</span>
            <span className="original-price">$15.00</span>
            <span className="save-badge">Save $3.00</span>
          </div>

          <div className="stagger-item delay-3 description-box">
            <p>
              100% cold-pressed organic juice crafted with wild watermelon, fresh mint leaves, and a dash of lime. No added sugar or artificial preservatives.
            </p>
          </div>

          {/* Color Selector */}
          <div className="stagger-item delay-4 option-group">
            <div className="option-label-row">
              <span className="option-title">Flavor / Color</span>
              <span className="option-selected-value">{selectedColor.name}</span>
            </div>
            <div className="color-swatch-list">
              {colors.map(color => (
                <button
                  key={color.id}
                  className={`color-swatch-btn ${selectedColor.id === color.id ? 'active' : ''}`}
                  onClick={() => setSelectedColor(color)}
                  style={{ '--swatch-color': color.hex }}
                  aria-label={`Select ${color.name}`}
                >
                  <span className="swatch-circle" />
                </button>
              ))}
            </div>
          </div>

          {/* Size Selector */}
          <div className="stagger-item delay-5 option-group">
            <div className="option-label-row">
              <span className="option-title">Bottle Size</span>
            </div>
            <div className="size-button-group">
              {sizes.map(size => (
                <button
                  key={size}
                  className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity & Actions */}
          <div className="stagger-item delay-6 action-row">
            <div className="quantity-counter">
              <button 
                className="qty-action-btn" 
                onClick={() => handleQuantityChange('dec')}
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
              >
                <Minus size={16} />
              </button>
              <div className="qty-number-wrapper">
                <span className={`qty-number ${qtyAnimDirection}`}>{quantity}</span>
              </div>
              <button 
                className="qty-action-btn" 
                onClick={() => handleQuantityChange('inc')}
                disabled={quantity >= 10}
                aria-label="Increase quantity"
              >
                <Plus size={16} />
              </button>
            </div>

            {/* Add to Bag Button */}
            <button 
              className={`add-to-bag-btn btn-state-${addToBagState}`}
              onClick={handleAddToBag}
              disabled={addToBagState === 'loading'}
            >
              {addToBagState === 'idle' && (
                <>
                  <ShoppingBag size={20} />
                  <span>Add to Bag</span>
                </>
              )}
              {addToBagState === 'loading' && (
                <div className="spinner-circle" />
              )}
              {addToBagState === 'success' && (
                <>
                  <Check size={20} />
                  <span>Added to Bag!</span>
                </>
              )}
            </button>

            {/* Wishlist Button */}
            <button 
              className={`wishlist-icon-btn ${isWishlisted ? 'active' : ''} ${wishlistBouncing ? 'bounce' : ''}`}
              onClick={handleWishlistToggle}
              aria-label="Add to Wishlist"
            >
              <Heart 
                size={22} 
                fill={isWishlisted ? "#FF4B4B" : "none"} 
                color={isWishlisted ? "#FF4B4B" : "currentColor"} 
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
