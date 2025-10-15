import { createSlice } from '@reduxjs/toolkit';

const token = localStorage.getItem('token') || '';

const authSlice = createSlice({
  name: 'auth',
  initialState: { token, status: token ? 'idle' : 'logged_out' },
  reducers: {
    setToken(state, action) { state.token = action.payload; localStorage.setItem('token', action.payload); state.status='idle'; },
    clearToken(state) { state.token=''; localStorage.removeItem('token'); state.status='logged_out'; }
  }
});

export const { setToken, clearToken } = authSlice.actions;
export default authSlice.reducer;
