import React, { useContext } from "react";
import star from "../assets/Icons/star.png";
import toast from "react-hot-toast";
import { ShoppingCartContext } from "../contaxt/ShoppingCartContext";
const Product = ({ product }) => {
  const { cartItems, setCartItems } = useContext(ShoppingCartContext);
  const handelClick = (product) => {
    toast("تم الاضافه في العربه");
    setCartItems((prev) => {
      return [...prev, product];
    });
  };
  return (
    <div>
      <li>
        <img
          src={product.img}
          alt={product.title}
          width="100px"
          height="100px"
        />
        <p>{product.title}</p>
        <p>
          {Array(product.rate)
            .fill(0)
            .map((_, index) => (
              <img key={index} src={star} width="20px" />
            ))}
        </p>
        <p> {Number(product.Price).toLocaleString()}جنيه</p>
        <p>
          {" "}
          <span style={{ textDecoration: "line-through" }}>
            {product.oldPrice}جنيه
          </span>
        </p>
      </li>
      <button onClick={() => handelClick(product)}>اضف الي العربه</button>
    </div>
  );
};

export default Product;
