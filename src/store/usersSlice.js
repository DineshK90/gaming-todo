import { createSlice } from '@reduxjs/toolkit'

const usersSlice = createSlice({
  name: 'users',
  initialState: {},
  reducers: {
    registerUser(state, action) {
      const { username, password } = action.payload
      state[username] = {
        password,
        games: [],
      }
    },
    saveUserGames(state, action) {
      const { username, games } = action.payload
      if (state[username]) {
        state[username].games = games
      }
    },
  },
})

export const { registerUser, saveUserGames } = usersSlice.actions
export default usersSlice.reducer
