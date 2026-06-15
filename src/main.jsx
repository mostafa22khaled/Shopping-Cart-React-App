import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import toast, { Toaster } from "react-hot-toast";
import App from "./component/App.jsx";
import ShoppingCartContextProvider, {
  ShoppingCartContext,
} from "./contaxt/ShoppingCartContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Toaster />
    <ShoppingCartContextProvider>
      <App />
    </ShoppingCartContextProvider>
  </StrictMode>,
);
