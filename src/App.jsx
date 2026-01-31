import React from 'react';
import { FiShoppingCart } from 'react-icons/fi'; 

function Cart({ cartItems, onRemove }) {
  const totalItems = cartItems.length;

  return (
    <div className="cart">
      <div className="cart-header">
        <FiShoppingCart className="cart-icon" size={24} /> 
        <span className="cart-title">Cart</span>
      </div>
      <div className="cart-content">
        {cartItems.length === 0 ? (
          <p className="empty-cart">Your cart is empty</p>
        ) : (
          <div className="cart-items">
            {cartItems.map((item, index) => (
              <div key={index} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-image" />
                <div className="cart-item-info">
                  <p className="cart-item-name">{item.name}</p>
                  <p className="cart-item-price">₱{item.price}</p>
                </div>
                <button className="remove-btn" onClick={() => onRemove(index)}>
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="cart-total">
        <strong>Total Items: {totalItems}</strong>
      </div>
    </div>
  );
}

export default Cart;