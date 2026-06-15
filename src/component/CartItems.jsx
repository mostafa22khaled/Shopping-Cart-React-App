import React, { useContext } from "react";
import CartItem from "./CartItem";
import { ShoppingCartContext } from "../contaxt/ShoppingCartContext";

const CartItems = () => {
  const { cartItems } = useContext(ShoppingCartContext);
  return (
    <div>
      <h1>cart {cartItems.length}</h1>
      <ul style={{ display: "flex", gap: "16px" }}>
        {cartItems.map((item) => (
          <CartItem key={item.id} cartItems={item} />
        ))}
      </ul>
    </div>
  );
};

export default CartItems;
