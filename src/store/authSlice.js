import { createSlice } from '@reduxjs/toolkit'
import { readToken, writeToken, clearToken } from '../utils/storage'

const initial = (() => {
  const { role, token } = readToken()
  return {
    isAuthenticated: Boolean(token),
    token: token || null,
    role: role || null,
  }
})()

const authSlice = createSlice({
  name: 'auth',
  initialState: initial,
  reducers: {
    loginSuccess: (state, action) => {
      const { role, token } = action.payload
      state.role = role
      state.token = token
      state.isAuthenticated = true
      writeToken(role, token)
    },
    logout: (state) => {
      clearToken(state.role)
      state.role = null
      state.token = null
      state.isAuthenticated = false
    },
  },
})

export const { loginSuccess, logout } = authSlice.actions
export default authSlice.reducer
