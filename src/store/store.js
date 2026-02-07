import { configureStore } from '@reduxjs/toolkit'
import authSlice from './slices/authSlice'
import bookingsSlice from './slices/bookingsSlice'
import workoutsSlice from './slices/workoutsSlice'

export const store = configureStore({
  reducer: {
    auth: authSlice,
    bookings: bookingsSlice,
    workouts: workoutsSlice,
  },
})

// TypeScript типы (опционально, для будущей миграции на TS)
// export type RootState = ReturnType<typeof store.getState>
// export type AppDispatch = typeof store.dispatch

