// @vitest-environment jsdom
import { act, cleanup, render } from "@testing-library/react";
import { useContext } from "react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, expect, test } from "vitest";
import { CartContext, MenuContext, UserContext } from "../src/Context/contexts.js";
import { CartProvider } from "../src/Context/CartContext.jsx";
import { MenuProvider } from "../src/Context/MenuContext.jsx";
import { UserProvider } from "../src/Context/UserContext.jsx";
import { hashPassword, verifyPassword } from "../src/utils/password.js";
import { readJson } from "../src/utils/storage.js";

beforeEach(() => localStorage.clear());
afterEach(cleanup);

// Renders the providers and gives the test their current values
const renderApp = () => {
  const app = {};

  function Probe() {
    Object.assign(app, useContext(UserContext), useContext(MenuContext), useContext(CartContext));
    return null;
  }

  render(
    <MemoryRouter>
      <UserProvider>
        <MenuProvider>
          <CartProvider>
            <Probe />
          </CartProvider>
        </MenuProvider>
      </UserProvider>
    </MemoryRouter>,
  );

  return app;
};

const account = { name: "Sara", email: "Sara@Test.com", password: "my-secret-pass" };

test("the same password gets a different hash each time, and both verify", async () => {
  const first = await hashPassword("my-secret-pass");
  const second = await hashPassword("my-secret-pass");

  expect(first.passwordHash).not.toBe(second.passwordHash);
  expect(await verifyPassword("my-secret-pass", first)).toBe(true);
  expect(await verifyPassword("wrong", first)).toBe(false);
});

test("register and login never store the password as text", async () => {
  const app = renderApp();

  await act(() => app.register(account));
  await act(() => app.login("sara@test.com", "wrong-password"));
  expect(app.user).toBe(null);

  await act(() => app.login("sara@test.com", account.password));
  expect(app.user.name).toBe("Sara");
  expect(JSON.stringify({ ...localStorage })).not.toContain(account.password);
  expect(readJson("currentUser")).not.toHaveProperty("passwordHash");
});

test("register always creates a normal user", async () => {
  const app = renderApp();

  await act(() => app.register({ ...account, role: "admin" }));
  expect(readJson("users")[0].role).toBe("user");
});

test("accounts saved by older versions are upgraded and still work", async () => {
  const old = { id: 1, name: "Old", email: "old@test.com", password: "old-password", role: "user" };
  localStorage.setItem("users", JSON.stringify([old]));
  localStorage.setItem("currentrUsers", JSON.stringify(old));

  const app = renderApp();
  expect(app.user.name).toBe("Old");

  await act(() => app.login("old@test.com", "old-password"));
  expect(app.user.name).toBe("Old");
  expect(JSON.stringify({ ...localStorage })).not.toContain("old-password");
});

test("the cart counts quantities and is still there after a reload", () => {
  const app = renderApp();
  const [first, second] = app.menu;

  act(() => app.addToCart(first.id, 3));
  act(() => app.addToCart(second.id));
  act(() => app.decreaseQuantity(second.id));

  expect(app.totalItems).toBe(3);
  expect(app.totalPrice).toBeCloseTo(first.price * 3);

  cleanup();
  expect(renderApp().totalItems).toBe(3);
});

test("the cart follows price changes and deleted menu items", () => {
  const app = renderApp();
  const [item] = app.menu;

  act(() => app.addToCart(item.id, 2));
  act(() => app.updateItem(item.id, { price: 50 }));
  expect(app.totalPrice).toBe(100);

  act(() => app.deleteItem(item.id));
  expect(app.cart).toEqual([]);
});
