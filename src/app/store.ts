import { configureStore } from '@reduxjs/toolkit'

import { setupListeners } from '@reduxjs/toolkit/query'
import { todoData } from './todoSlice'
export const store = configureStore({
  reducer: {

    [todoData.reducerPath]: todoData.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(todoData.middleware),
})


setupListeners(store.dispatch)