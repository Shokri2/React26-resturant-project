export const readJson = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};

export const writeJson = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

// Adds a record with a unique id to a stored list
export const addRecord = (key, record) => {
  const newRecord = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    ...record,
  };

  writeJson(key, [...readJson(key, []), newRecord]);

  return newRecord;
};
