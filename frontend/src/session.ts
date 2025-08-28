import type { User } from "./types";
const KEY = "user";

export const saveUser = (u: User) => localStorage.setItem(KEY, JSON.stringify(u));

export const getUser = (): User | null => {
  const s = localStorage.getItem(KEY);
  if (!s) return null;
  try { return JSON.parse(s) as User; }
  catch { localStorage.removeItem(KEY); return null; }
};

export const clearUser = () => localStorage.removeItem(KEY);
