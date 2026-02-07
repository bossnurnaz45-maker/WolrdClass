import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { bookingAPI } from '../../services/api'

export const fetchBookings = createAsyncThunk(
  'bookings/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const bookings = await bookingAPI.getAll()
      return bookings
    } catch (error) {
      return rejectWithValue(error.message || 'Ошибка загрузки бронирований')
    }
  }
)

export const createBooking = createAsyncThunk(
  'bookings/create',
  async ({ workoutId, date }, { rejectWithValue }) => {
    try {
      await bookingAPI.create(workoutId, date)
      const bookings = await bookingAPI.getAll()
      return bookings
    } catch (error) {
      return rejectWithValue(error.message || 'Ошибка бронирования')
    }
  }
)

export const cancelBooking = createAsyncThunk(
  'bookings/cancel',
  async (bookingId, { rejectWithValue }) => {
    try {
      await bookingAPI.cancel(bookingId)
      const bookings = await bookingAPI.getAll()
      return bookings
    } catch (error) {
      return rejectWithValue(error.message || 'Ошибка отмены бронирования')
    }
  }
)

const initialState = {
  bookings: [],
  loading: false,
  error: null,
}

const bookingsSlice = createSlice({
  name: 'bookings',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch bookings
      .addCase(fetchBookings.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchBookings.fulfilled, (state, action) => {
        state.loading = false
        state.bookings = action.payload
        state.error = null
      })
      .addCase(fetchBookings.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Create booking
      .addCase(createBooking.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(createBooking.fulfilled, (state, action) => {
        state.loading = false
        state.bookings = action.payload
        state.error = null
      })
      .addCase(createBooking.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Cancel booking
      .addCase(cancelBooking.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(cancelBooking.fulfilled, (state, action) => {
        state.loading = false
        state.bookings = action.payload
        state.error = null
      })
      .addCase(cancelBooking.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { clearError: clearBookingsError } = bookingsSlice.actions
export default bookingsSlice.reducer

