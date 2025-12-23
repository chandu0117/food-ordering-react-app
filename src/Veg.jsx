import React, { useContext } from 'react';
import Vegs from './Veg.json';
import './Styles/Login.css';
import { CartContext } from './CartContext';

const Veg = () => {
  const { cartItems, addToCart, removeFromCart } = useContext(CartContext);
  return (
    <div className="pageContainer">
      <div className="vegGrid">
        {Vegs.products.map((item) => {
          let isInCart = null;
          for (let i = 0; i < cartItems.length; i++) {
            if (cartItems[i].id === item.id) {
              isInCart = cartItems[i];
              break;
            }
          }
          const handleChange = () => {
            isInCart ? removeFromCart(item.id) : addToCart(item);
          };
          return (
            <div
              key={item.id}
              className="vegItem"
              style={{
                backgroundImage: `url(${item.photoUrl})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              <div className="vegOverlay">
                <div className='vegHeader'>
                <p>{item.name}</p>
                <strong><p className='itemPrice'>₹{item.price}</p></strong></div>
                <button className='addingCart' onClick={handleChange}>
                 <strong> {isInCart ? 'Remove from Cart' : 'Place Order'}</strong>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Veg;
