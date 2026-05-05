import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface AuthUser {
  readonly id: string;
  role: string;
}

const getStoredUser = () => {
  const user = localStorage.getItem("user");
  try {
    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
};
const initialState: AuthState = {
  token: localStorage.getItem("token") || null, // Check storage immediately
  user: getStoredUser(),
};

interface AuthState {
  token: string | null;
  user: AuthUser | null;
}

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{ accessToken: string; user: AuthUser }>,
    ) => {
      state.token = action.payload.accessToken;
      state.user = action.payload.user;
    },
    // Add this to your authSlice reducers
    updateToken: (state, action: PayloadAction<{ accessToken: string }>) => {
      state.token = action.payload.accessToken;
      localStorage.setItem("token", action.payload.accessToken);
    },
    logout: (state) => {
      state.token = null;
      state.user = null;
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    },
  },
});

export const { setCredentials, updateToken, logout } = authSlice.actions;
export default authSlice.reducer;
