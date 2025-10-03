import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const register = (username, password) => {
    const accounts = JSON.parse(localStorage.getItem("accounts")) || [];
    if (accounts.find((acc) => acc.username === username)) {
      throw new Error("Username already exists");
    }
    accounts.push({ username, password, favorites: [] }); 
    localStorage.setItem("accounts", JSON.stringify(accounts));
  };

  const login = (username, password) => {
    const accounts = JSON.parse(localStorage.getItem("accounts")) || [];
    const account = accounts.find(
      (acc) => acc.username === username && acc.password === password
    );
    if (!account) throw new Error("Invalid credentials");

    setUser({ username });
    localStorage.setItem("user", JSON.stringify({ username }));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  const addFavorite = (fruit) => {
    if (!user) return;
    const accounts = JSON.parse(localStorage.getItem("accounts")) || [];
    const updatedAccounts = accounts.map((acc) =>
      acc.username === user.username
        ? {
            ...acc,
            favorites: acc.favorites.some((f) => f.id === fruit.id)
              ? acc.favorites 
              : [...acc.favorites, fruit],
          }
        : acc
    );
    localStorage.setItem("accounts", JSON.stringify(updatedAccounts));
  };

  const getFavorites = () => {
    if (!user) return [];
    const accounts = JSON.parse(localStorage.getItem("accounts")) || [];
    const account = accounts.find((acc) => acc.username === user.username);
    return account?.favorites || [];
  };

  const removeFavorite = (fruitId) => {
    if (!user) return;
    const accounts = JSON.parse(localStorage.getItem("accounts")) || [];
    const updatedAccounts = accounts.map((acc) =>
      acc.username === user.username
        ? {
            ...acc,
            favorites: acc.favorites.filter((f) => f.id !== fruitId),
          }
        : acc
    );
    localStorage.setItem("accounts", JSON.stringify(updatedAccounts));
  };

  return (
    <AuthContext.Provider
      value={{ user, register, login, logout, addFavorite, getFavorites, removeFavorite }}
    >
      {children}
    </AuthContext.Provider>
  );
}
