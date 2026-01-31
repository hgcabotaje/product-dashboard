import React, { useState } from 'react';
import ProductCard from './ProductCard';
import Cart from './Cart';
import './App.css';

function App() {
  const [products] = useState([
    {
      id: 1,
      name: 'Women\'s Debbie Woven Handbag',
      price: 2799,
      image: 'https://alberto.com.ph/cdn/shop/files/ASHU_6S_D1162_C1000_-_45.jpg?v=1768211218&width=750'
    },
    {
      id: 2,
      name: 'Women\'s Lesly Woven Handbag',
      price: 2399,
      image: 'https://alberto.com.ph/cdn/shop/files/ASHU6SD8071C9999-45.jpg?v=1768467423&width=750'
    },  // Added comma here
    {
      id: 3,
      name: 'Women\'s Akihiko Long Wallet',
      price: 799,
      image: 'https://alberto.com.ph/cdn/shop/files/ALID_6S_D1166_C9999_-_Thumbnail.jpg?v=1768792211&width=750'
    },  // Added comma here
    {
      id: 4,
      name: 'Women\'s Margate Mini Shoulder Bag',
      price: 1999,
      image: 'https://alberto.com.ph/cdn/shop/files/ALID_5W_D1047_C9999_-_FRONT.png?v=1765249049&width=750'
    },  // Added comma here
    {
      id: 5,
      name: 'Women\'s Margate Bucket Shoulder Bag',
      price: 2599,
      image: 'https://alberto.com.ph/cdn/shop/files/ALID_5W_D1267_C6009_-_FRONT.png?v=1766112442&width=750'
    },  // Added comma here
    {
      id: 6,
      name: 'Men\'s Rozz Crossbody Bag',
      price: 1299,
      image: 'https://alberto.com.ph/cdn/shop/files/ACCE3WU1934C9999-45.jpg?v=1757392862&width=750'
    },
    {
      id: 7,
      name: 'Women\'s Prisma Sophia Crossbody Bag',
      price: 1999,
      image: 'https://alberto.com.ph/cdn/shop/files/ACCE3SD1607C1002-45.jpg?v=1757393076&width=750'
    },
    {
      id: 8,
      name: 'Men\'s Rolly Crossbody Bag',
      price: 1839,
      image: 'https://alberto.com.ph/cdn/shop/files/ACCE_3S_U1605_C9999_-_45.jpg?v=1757393122&width=750'
    }
  ]);

  const [cart, setCart] = useState([]);

  const handleAddToCart = (product) => {
    setCart([...cart, product]);
  };

  const handleRemoveFromCart = (index) => {
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
  };

  return (
    <div className="app">
      <div className="main-content">
        <div className="products-section">
          <div className="search-bar">
            <input type="text" placeholder="Product name" />
            <input type="text" placeholder="Price" />
            <input type="text" placeholder="Image URL" />
            <button className="search-btn">Search</button>
          </div>

          <div className="products-grid">
            {products.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        </div>

        <Cart cartItems={cart} onRemove={handleRemoveFromCart} />
      </div>
    </div>
  );
}

export default App;