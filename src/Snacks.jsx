import React, { useContext } from 'react';
import { CartContext } from './CartContext';
import snacks from './Snacks.json';
import './Styles/Login.css'; // Make sure you have this CSS

const Snacks = () => {
  const { cartItems, addToCart, removeFromCart } = useContext(CartContext);

  return (
    <div className="pageContainer">
      <div className="vegGrid">
        {snacks.products.map((item) => {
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
                <button onClick={handleChange}>
                  {isInCart ? 'Remove from Cart' : 'Place Order'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Snacks;
