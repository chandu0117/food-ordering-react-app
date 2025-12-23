import React, { Fragment, useContext, useState } from "react";
import img1 from "./Images/Briya.jpeg";
import img2 from "./Images/sheek.jpeg";
import img3 from "./Images/VegBri.jpeg";
import CarouselProducts from "./JsonFiles/Carousel.json";
import { CartContext } from "./CartContext";
import { Outlet } from "react-router-dom";
import { CgArrowTopRight } from "react-icons/cg";
import { FaAngleLeft, FaArrowCircleRight, FaArrowRight, FaShoppingBasket } from "react-icons/fa";

function Home() {
  const arr = [img1, img2, img3];
  const { cartItems, addToCart, removeFromCart } = useContext(CartContext);
  const [state, setState] = useState({
    count: 0,
  });

  const handleLeft = () => {
    if (state.count === 0) {
      setState({ count: arr.length - 1 });
    } else {
      setState({ count: state.count - 1 });
    }
  };

  const handleRight = () => {
    if (state.count >= arr.length - 1) {
      setState({ count: 0 });
    } else {
      setState({ count: state.count + 1 });
    }
  };
  const currentItem = CarouselProducts.products[state.count];
  let isInCart = false;
  for (let i = 0; i < cartItems.length; i++) {
    if (cartItems[i].id === currentItem.id) {
      isInCart = true;
      break;
    }
  }
  const handleChange = () => {
    if (isInCart) {
      removeFromCart(currentItem.id);
    } else {
      addToCart(currentItem);
    }
  };
  return (
    <Fragment>
      <div
        className="carousel"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,1), rgba(0,0,0,0.3)), url(${arr[state.count]})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "90vh",
        }}>

          <div className="ra"><button onClick={handleLeft} className="rightArrow"><i className="fas fa-angle-right" id="leftArrow"></i></button></div>
          <div className="la"><button onClick={handleRight} className="leftArrow"><i className="fas fa-angle-left" id="leftArrow"></i></button></div>
        <div className="frontPageContent">
          <h1>{currentItem.name}</h1>
          <span className="now">Now Just </span> <span className="curPrice">₹{currentItem.price}</span><span className="oldPrice"><strike>{currentItem.oldPrice}</strike></span><br />
          <button className="homeOrder" onClick={handleChange}>
            {isInCart ? "Remove from Cart" : "Place Order"}
          </button>
        </div>
      </div>
      <Outlet />
    </Fragment>
  );
}

export default Home;
