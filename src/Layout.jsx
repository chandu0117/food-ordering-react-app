import React, { useContext } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { CartContext } from './CartContext';
import { FaHome, FaShoppingCart } from 'react-icons/fa';
import { MdAddHome } from 'react-icons/md';
import { FiLogOut } from 'react-icons/fi';
import { GiChicken, GiChickenLeg, GiFrenchFries, GiHotMeal, GiMeat, GiRoastChicken, GiSteak } from 'react-icons/gi';

const Layout = () => {
  const { cartItems } = useContext(CartContext);

  return (
    <>
      <nav className="HomeNavBar">
        <div className="HomeLogo"><img src="/src/Images/NamaManeh.png" alt="" height={70} width={250}/></div>
        <div className="HomeOption">
            <div><Link className='navHome' to="/home"><FaHome></FaHome></Link></div>
          <div><Link  to="/veg" className='navHome' title='Veg'><GiHotMeal></GiHotMeal></Link></div>
          <div><Link to="/nonVeg" className='navHome' title='Non Veg'><GiChickenLeg></GiChickenLeg></Link></div>
          <div><Link to="/snacks" className='navHome' title='Snacks'><GiFrenchFries></GiFrenchFries></Link></div>
         <div><Link to="/cart" className='navHome'>
         <FaShoppingCart></FaShoppingCart>
            {cartItems.length > 0 && <span className="cartCount"><strong>{cartItems.length}</strong></span>}
          </Link></div>
          <div><Link to="/" className='logout'><FiLogOut></FiLogOut></Link></div>
        </div>
      </nav>

      <Outlet />
    </>
  );
};

export default Layout;
