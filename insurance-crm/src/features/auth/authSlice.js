import { createSlice } from "@reduxjs/toolkit";
import { getUserRole, isAdmin } from "../utils/userUtility";

const initialState = {
  user: null,
  roles: "",
  isAuthenticated: false,
  isAdmin: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuthUser: (state, action) => {
      const { user, isAuthenticated } = action.payload;

      const role = getUserRole(user);
      state.user = user;
      state.role = state.isAuthenticated = isAuthenticated;
      state.isAdmin = isAdmin(role);
    },
    clearAuthUser: (state) => {
      state.user = null;
      state.role = "";
      state.isAuthenticated = false;
      state.isAdmin = false;
    },
  },
});

export const { setAuthUser, clearAuthUser } = authSlice.actions;
export default authSlice.reducer;
