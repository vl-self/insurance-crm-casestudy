import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  roles: [],
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuthUser: (state, action) => {
      const user = action.payload;
      const namespace = "http://localhost:5173"; // Match your Auth0 Action namespace

      state.user = user;
      state.roles = user?.[`${namespace}/roles`] || [];
      state.isAuthenticated = true;
    },
    clearAuthUser: (state) => {
      state.user = null;
      state.roles = [];
      state.isAuthenticated = false;
    },
  },
});

export const { setAuthUser, clearAuthUser } = authSlice.actions;
export default authSlice.reducer;
