import { useContext, useEffect, useState } from "react";
import { CartContext, MenuContext } from "./contexts.js";
import { readJson, writeJson } from "../utils/storage.js";

export const CartProvider = ({ children }) => {
  const { menu } = useContext(MenuContext);
  // Only ids and quantities are saved: { [id]: quantity }
  const [quantities, setQuantities] = useState(() => readJson("cart", {}));

  useEffect(() => {
    writeJson("cart", quantities);
  }, [quantities]);

  // Names and prices always come from the menu, so the cart shows current prices
  const cart = menu
    .filter((item) => quantities[item.id] > 0)
    .map((item) => ({ ...item, quantity: quantities[item.id] }));

  const change = (id, step) =>
    setQuantities((prev) => {
      const { [id]: current = 0, ...rest } = prev;
      const next = current + step;

      return next > 0 ? { ...prev, [id]: next } : rest;
    });

  const removeFromCart = (id) => change(id, -Infinity);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        totalItems,
        totalPrice,
        addToCart: (id, quantity = 1) => change(id, quantity),
        decreaseQuantity: (id) => change(id, -1),
        removeFromCart,
        clearCart: () => setQuantities({}),
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
