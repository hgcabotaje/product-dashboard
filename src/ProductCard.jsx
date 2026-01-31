import React from 'react';

function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} className="product-image" />
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="product-id">ID: {product.id}</p>
        <p className="product-price">₱{product.price}</p>
        <button className="add-to-cart-btn" onClick={() => onAddToCart(product)}>
          Add to cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;