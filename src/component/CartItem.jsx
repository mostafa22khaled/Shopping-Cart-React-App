import React from "react";
import star from "../assets/Icons/star.png";
const CartItem = ({ cartItems }) => {
  return (
    <div>
      <li>
        <img
          src={cartItems.img}
          alt={cartItems.title}
          width="100px"
          height="100px"
        />
        <p>{cartItems.title}</p>

        <p> {Number(cartItems.Price).toLocaleString()}جنيه</p>
        <p>
          <span style={{ textDecoration: "line-through" }}>
            {cartItems.oldPrice}جنيه
          </span>
        </p>
      </li>
    </div>
  );
};

export default CartItem;
