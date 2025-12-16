import { configureStore } from '@reduxjs/toolkit'
import authReducer from './authSlice'
import usersReducer from './usersSlice'
import gamesReducer from './gamesSlice'

const loadState = () => {
  try {
    const s = localStorage.getItem('gamingtodo_state')
    return s ? JSON.parse(s) : undefined
  } catch {
    return undefined
  }
}

const saveState = state => {
  try {
    localStorage.setItem('gamingtodo_state', JSON.stringify(state))
  } catch {}
}

const store = configureStore({
  reducer: {
    auth: authReducer,
    users: usersReducer,
    games: gamesReducer,
  },
  preloadedState: loadState(),
})

store.subscribe(() => {
  saveState(store.getState())
})

export default store
