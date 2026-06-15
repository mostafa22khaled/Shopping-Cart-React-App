import { useEffect, useState, useContext } from "react";
import "./App.css";
import Products from "./Products";
import CartItems from "./CartItems";
import { ShoppingCartContext } from "../contaxt/ShoppingCartContext";
const dummyData = [
  {
    id: 1,
    title:
      "الإعلان المدعوم - محول جهد كهربائي 1000 واط 220 فولت/110 فولت | قائمة منتجات احترافية وموسعة لامازون - الميزات التقنية والاستخدامات والمواصفات متضمنة",
    img: "https://m.media-amazon.com/images/I/31isLi6vkEL._AC_UL320_.jpg",
    rate: 3,
    Price: 6000,
    oldPrice: 7500,
  },
  {
    id: 2,
    title:
      "الإعلان المدعوم - محول جهد كهربائي 1000 واط 220 فولت/110 فولت | قائمة منتجات احترافية وموسعة لامازون - الميزات التقنية والاستخدامات والمواصفات متضمنة",
    img: "https://m.media-amazon.com/images/I/51A81R5PX1L._AC_UL320_.jpg",
    rate: 4,
    Price: 7000,
    oldPrice: 7500,
  },
  {
    id: 3,
    title:
      " الإعلان المدعوم - هاما كابل HDMI فائق السرعة ذكر الى ذكر 8K 6.6 قدم 205242، وحدة تحكم الألعاب، حاسوب محمول، مشغل DVD، حاسوب شخصي، تلفزيون",
    img: "https://m.media-amazon.com/images/I/51A81R5PX1L._AC_UL320_.jpg",
    rate: 5,
    Price: 6500,
    oldPrice: 8500,
  },
];

function App() {
  const [products, setprodect] = useState([]);
  const [isLoading, SetLoading] = useState(false);
  const { cartItems, setCartItems } = useContext(ShoppingCartContext);
  useEffect(() => {
    const getData = async () => {
      SetLoading(true);
      await new Promise((resolve) =>
        setTimeout(resolve, Math.random() * 6000 + 500),
      );
      setprodect(dummyData);
      SetLoading(false);
    };
    getData();
  }, []);
  return (
    <>
      <h1>Hello React</h1>

      {isLoading && <p>Loading.......</p>}
      {!isLoading && products && (
        <Products products={products} setCartItems={setCartItems} />
      )}
      <CartItems cartItems={cartItems} />
    </>
  );
}

export default App;
