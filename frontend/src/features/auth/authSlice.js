import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  registeruser: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
    },

    getUseremail: (state, action) => {
      state.registeruser = action.payload;
    },

    logout: (state) => {
      state.user = null;
    },
  },
});

export const { setUser, logout, getUseremail } = authSlice.actions;
export default authSlice.reducer;
