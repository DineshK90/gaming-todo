import { createSlice } from '@reduxjs/toolkit'
import { v4 as uuidv4 } from 'uuid'

const GAME_COLORS = [
  'primary',
  'info',
  'success',
  'warning',
  'danger',
  'secondary',
]

const initialState = {
  games: [],
  activeGameId: null,
}

const gamesSlice = createSlice({
  name: 'games',
  initialState,
  reducers: {
    // Load games for logged-in user
    loadGames(state, action) {
      state.games = action.payload || []
      state.activeGameId = null
    },

    //  Add game with automatic color
    addGame(state, action) {
      const color =
        GAME_COLORS[state.games.length % GAME_COLORS.length]

      const game = {
        id: uuidv4(),
        name: action.payload,
        color, 
        todos: [],
      }

      state.games.push(game)
      state.activeGameId = game.id
    },

    deleteGame(state, action) {
      state.games = state.games.filter(g => g.id !== action.payload)
      if (state.activeGameId === action.payload) {
        state.activeGameId = null
      }
    },

    clearGames(state) {
  state.games = []
  state.activeGameId = null
},

    setActiveGame(state, action) {
      state.activeGameId = action.payload
    },

    //  Todos
    addTodo(state, action) {
      const game = state.games.find(g => g.id === state.activeGameId)
      if (!game) return

      game.todos.push({
        id: uuidv4(),
        text: action.payload.text,
        due: action.payload.due || null,
        recurring: action.payload.recurring ? 'daily' : null,
        done: false,
      })
    },

    editTodo(state, action) {
      const game = state.games.find(g => g.id === state.activeGameId)
      const todo = game?.todos.find(t => t.id === action.payload.id)
      if (todo) {
        todo.text = action.payload.text
        todo.due = action.payload.due
      }
    },

    toggleTodo(state, action) {
      const game = state.games.find(g => g.id === state.activeGameId)
      const todo = game?.todos.find(t => t.id === action.payload)
      if (todo) todo.done = !todo.done
    },

    deleteTodo(state, action) {
      const game = state.games.find(g => g.id === state.activeGameId)
      if (game) {
        game.todos = game.todos.filter(t => t.id !== action.payload)
      }
    },
  },
})

export const {
  loadGames,
  addGame,
  deleteGame,
  setActiveGame,
  addTodo,
  editTodo,
  toggleTodo,
  deleteTodo,
  clearGames,
} = gamesSlice.actions

export default gamesSlice.reducer
