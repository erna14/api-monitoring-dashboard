import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { User } from '@/services/api';

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

const storedToken = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
const storedUserRaw = typeof window !== 'undefined' ? localStorage.getItem('user') : null;

const parsedUser: User | null = storedUserRaw ? JSON.parse(storedUserRaw) : null;

const initialState: AuthState = {
  user: parsedUser,
  token: storedToken,
  isAuthenticated: !!storedToken && !!parsedUser,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login(state, action: PayloadAction<{ token: string; user: User }>) {
      state.token = action.payload.token;
      state.user = action.payload.user;
      state.isAuthenticated = true;

      if (typeof window !== 'undefined') {
        localStorage.setItem('token', action.payload.token);
        localStorage.setItem('user', JSON.stringify(action.payload.user));
      }
    },
    logout(state) {
      state.token = null;
      state.user = null;
      state.isAuthenticated = false;

      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;

