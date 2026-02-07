import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { workoutAPI } from '../../services/api'

export const fetchWorkouts = createAsyncThunk(
  'workouts/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const workouts = await workoutAPI.getAll()
      return workouts
    } catch (error) {
      return rejectWithValue(error.message || 'Ошибка загрузки тренировок')
    }
  }
)

const initialState = {
  workouts: [],
  loading: false,
  error: null,
}

const workoutsSlice = createSlice({
  name: 'workouts',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWorkouts.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchWorkouts.fulfilled, (state, action) => {
        state.loading = false
        state.workouts = action.payload
        state.error = null
      })
      .addCase(fetchWorkouts.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { clearError: clearWorkoutsError } = workoutsSlice.actions
export default workoutsSlice.reducer

