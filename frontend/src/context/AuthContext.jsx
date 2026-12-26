import { createContext, useContext, useEffect, useState } from "react";
import {
  registerRequest,
  loginRequest,
  getMeRequest,
  updateProfileRequest,
  removeAvatarRequest,
  removeAvatarRequest,
  deleteAccountRequest,
} from "../api/auth.api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // on first load, restore the user if a token is saved
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);
      return;
    }

    getMeRequest()
      .then((data) => setUser(data.user))
      .catch(() => localStorage.removeItem("token"))
      .finally(() => setLoading(false));
  }, []);

  async function login(credentials) {
    const data = await loginRequest(credentials);
    localStorage.setItem("token", data.token);
    setUser(data.user);
    return data.user;
  }

  // formData holds name, email, password, role and the avatar file
  async function register(formData) {
    const data = await registerRequest(formData);
    localStorage.setItem("token", data.token);
    setUser(data.user);
    return data.user;
  }

  async function updateProfile(formData) {
    const data = await updateProfileRequest(formData);
    setUser(data.user);
    return data.user;
  }

  async function removeAvatar() {
    const data = await removeAvatarRequest();
    setUser(data.user);
    return data.user;
  }

    async function deleteAccount(password) {
    await deleteAccountRequest(password);
    localStorage.removeItem("token");
    setUser(null);
  }

  function logout() {
    localStorage.removeItem("token");
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        updateProfile,
        removeAvatar,
        deleteAccount,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}