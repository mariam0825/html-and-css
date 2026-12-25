import { createSlice } from "@reduxjs/toolkit";

const loadJSON = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
};

const initialState = {
  users: loadJSON("shopco_users", []),
  user: loadJSON("shopco_current_user", null),
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    signup: (state, action) => {
      const { name, email, password } = action.payload;
      const exists = state.users.find(
        (u) => u.email.toLowerCase() === email.toLowerCase()
      );

      if (exists) {
        state.error = "An account with this email already exists.";
        return;
      }

      const newUser = { name, email, password };
      state.users.push(newUser);
      state.user = { name, email };
      state.error = null;

      localStorage.setItem("shopco_users", JSON.stringify(state.users));
      localStorage.setItem("shopco_current_user", JSON.stringify(state.user));
    },

    login: (state, action) => {
      const { email, password } = action.payload;
      const found = state.users.find(
        (u) =>
          u.email.toLowerCase() === email.toLowerCase() &&
          u.password === password
      );

      if (!found) {
        state.error = "Invalid email or password.";
        return;
      }

      state.user = { name: found.name, email: found.email };
      state.error = null;
      localStorage.setItem("shopco_current_user", JSON.stringify(state.user));
    },

    logout: (state) => {
      state.user = null;
      state.error = null;
      localStorage.removeItem("shopco_current_user");
    },

    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { signup, login, logout, clearError } = authSlice.actions;
export default authSlice.reducer;