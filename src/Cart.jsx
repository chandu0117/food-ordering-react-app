import React, { useContext, useEffect, useState } from 'react';
import { CartContext } from './CartContext';
import { useNavigate, Outlet } from 'react-router-dom';
import './Styles/Login.css'; // Optional: for consistent styling
import { FaPlus } from 'react-icons/fa';

const Cart = () => {
    const { cartItems, removeFromCart } = useContext(CartContext);
    const [quantity, setQuantity] = useState({});
    const navigate = useNavigate();
    useEffect(() => {
        if (cartItems.length === 0) {
            navigate('/home');
        }
    }, [cartItems, navigate]);

    const handleInc = (id) => () => {
        setQuantity((prev) => ({
            ...prev,
            [id]: (prev[id] || 1) + 1,
        }));
    };

    const handleDec = (id) => () => {
        setQuantity((prev) => ({
            ...prev,
            [id]: Math.max(1, (prev[id] || 1) - 1),
        }));
    };

    const handleRemove = (id) => () => {
        removeFromCart(id);
    };

    const totalPrice = cartItems.reduce((sum, item) => {
        const qty = quantity[item.id] || 1;
        return sum + item.price * qty;
    }, 0);

    return (
        <div className="cartContainer">

            {cartItems.map((item) => {
                const qty = quantity[item.id] || 1;
                return (
                    <div key={item.id} className="cartItemBox">
                        <img src={item.photoUrl} alt={item.name} width="250" height={200} />
                        <div className='cartList'>
                        <p className='cartDishName'>{item.name}</p>
                        <p className='itemName'><strike>₹40  </strike>{item.loc}</p>
                        
                        <p>Quantity: {qty}</p>
                        <div className='plusicon'>
                        <button onClick={handleInc(item.id)}><i class="fa-solid fa-plus"></i> </button>
                        <button onClick={handleDec(item.id)}> <i class="fa-solid fa-minus"></i> </button><br /></div></div>
                        <div className='Pricerate'><p><b>Price: ₹ </b>{item.price * qty}</p></div>
                        <div className='remove'><button onClick={handleRemove(item.id)} >Remove</button></div>
                        
                    </div>
                );
            })}
            <h3>Total Price: ₹{totalPrice}</h3>
            <button
                onClick={() => navigate('/payment', { state: { total: totalPrice } })}
                className="paymentButton"
            >
                Make Payment
            </button>
            <Outlet />
        </div>
    );
};

export default Cart;
