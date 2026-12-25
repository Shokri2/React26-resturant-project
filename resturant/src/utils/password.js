// Passwords are never stored as text: only a random salt and a PBKDF2 hash.
const ITERATIONS = 600000;

const toHex = (bytes) =>
  Array.from(new Uint8Array(bytes), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");

const fromHex = (hex) =>
  Uint8Array.from(hex.match(/../g), (pair) => parseInt(pair, 16));

const derive = async (password, salt) => {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );

  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt, iterations: ITERATIONS },
    key,
    256,
  );

  return toHex(bits);
};

export const hashPassword = async (password) => {
  const salt = crypto.getRandomValues(new Uint8Array(16));

  return { salt: toHex(salt), passwordHash: await derive(password, salt) };
};

export const verifyPassword = async (password, { salt, passwordHash }) =>
  (await derive(password, fromHex(salt))) === passwordHash;
