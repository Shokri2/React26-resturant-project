import { StrictMode } from "react";
import { CartProvider } from "./Context/CartContext.jsx";
import { MenuProvider } from "./Context/MenuContext.jsx";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { UserProvider } from "./Context/UserContext.jsx";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <UserProvider>
        <MenuProvider>
          <CartProvider>
            <App />
          </CartProvider>
        </MenuProvider>
      </UserProvider>
    </BrowserRouter>
  </StrictMode>,
);
