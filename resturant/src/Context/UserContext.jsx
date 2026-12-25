import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { UserContext } from "./contexts.js";
import { hashPassword, verifyPassword } from "../utils/password.js";
import { readJson, writeJson } from "../utils/storage.js";

const SESSION_KEY = "currentUser";
const OLD_SESSION_KEY = "currentrUsers";

// The session keeps only what the UI needs, never the password or its hash
const toSession = ({ id, name, email, role }) => ({ id, name, email, role });

const loadSession = () => {
  const old = readJson(OLD_SESSION_KEY, null);

  if (old) {
    // Older versions saved the whole user here, password included
    localStorage.removeItem(OLD_SESSION_KEY);
    writeJson(SESSION_KEY, toSession(old));
  }

  return readJson(SESSION_KEY, null);
};

// Replaces passwords that older versions saved as plain text
const upgradeOldUsers = async () => {
  const users = readJson("users", []);

  if (!users.some((user) => "password" in user)) return;

  const upgraded = await Promise.all(
    users.map(async ({ password, ...user }) =>
      password ? { ...user, ...(await hashPassword(password)) } : user,
    ),
  );

  writeJson("users", upgraded);
};

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(loadSession);
  const navigate = useNavigate();

  useEffect(() => {
    upgradeOldUsers();
  }, []);

  const startSession = (account) => {
    const session = toSession(account);

    writeJson(SESSION_KEY, session);
    setUser(session);
    toast.success(`Welcome, ${session.name}`);
    navigate(session.role === "admin" ? "/admin/dashboard" : "/");
  };

  // Returns true when the account was created
  const register = async ({ name, email, password }) => {
    if (!name.trim() || !email.trim() || !password) {
      toast.error("Please fill all fields");
      return false;
    }

    if (password.length < 8) {
      toast.error("Password must be at least 8 characters");
      return false;
    }

    const normalizedEmail = email.trim().toLowerCase();
    const users = readJson("users", []);

    if (users.some((item) => item.email.toLowerCase() === normalizedEmail)) {
      toast.error("Email already exists, please login");
      return false;
    }

    writeJson("users", [
      ...users,
      {
        id: crypto.randomUUID(),
        name: name.trim(),
        email: normalizedEmail,
        role: "user",
        ...(await hashPassword(password)),
      },
    ]);

    toast.success("Account created. You can log in now");
    navigate("/login");
    return true;
  };

  const login = async (email, password) => {
    await upgradeOldUsers();

    const account = readJson("users", []).find(
      (item) => item.email.toLowerCase() === email.trim().toLowerCase(),
    );

    if (!account?.passwordHash || !(await verifyPassword(password, account))) {
      toast.error("Incorrect email or password");
      return;
    }

    startSession(account);
  };

  // There is no server, so the admin panel only changes data in this browser.
  // The demo account lets visitors try it.
  const loginAsDemoAdmin = () =>
    startSession({
      id: "demo-admin",
      name: "Demo Admin",
      email: "admin@demo.local",
      role: "admin",
    });

  const logout = () => {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
    navigate("/login");
  };

  return (
    <UserContext.Provider
      value={{ user, register, login, loginAsDemoAdmin, logout }}
    >
      {children}
    </UserContext.Provider>
  );
};
