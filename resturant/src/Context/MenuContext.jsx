import { useEffect, useState } from "react";
import { MenuContext } from "./contexts.js";
import { defaultMenu } from "../data/menu.js";
import { readJson, writeJson } from "../utils/storage.js";

export const MenuProvider = ({ children }) => {
  const [menu, setMenu] = useState(() => readJson("menu", defaultMenu));

  useEffect(() => {
    writeJson("menu", menu);
  }, [menu]);

  const addItem = (item) =>
    setMenu((prev) => [...prev, { ...item, id: crypto.randomUUID() }]);

  const updateItem = (id, changes) =>
    setMenu((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...changes, id } : item)),
    );

  const deleteItem = (id) =>
    setMenu((prev) => prev.filter((item) => item.id !== id));

  const resetMenu = () => setMenu(defaultMenu);

  return (
    <MenuContext.Provider
      value={{ menu, addItem, updateItem, deleteItem, resetMenu }}
    >
      {children}
    </MenuContext.Provider>
  );
};
