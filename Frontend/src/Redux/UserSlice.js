import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  userInfo: null,
  token: null,
  isAuthenticated: false,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.userInfo = action.payload.user;
      state.token = action.payload.access_token || null;
      state.isAuthenticated = true;
      if (action.payload.access_token) {
        localStorage.setItem('access_token', action.payload.access_token);
      }
    },

    updateUser: (state, action) => {
      if (state.userInfo) {
        state.userInfo = { ...state.userInfo, ...action.payload };
      } else {
        state.userInfo = action.payload;
      }
    },

    logout: (state) => {
      state.userInfo = null;
      state.token = null;
      state.isAuthenticated = false;
      localStorage.removeItem('access_token');
    },
  },
});

export const { loginSuccess, updateUser, logout } = userSlice.actions;
export default userSlice.reducer;
