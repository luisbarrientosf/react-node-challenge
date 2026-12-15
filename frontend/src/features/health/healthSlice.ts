import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { apiFetch } from '../../api/client'

export interface HealthResponse {
  status: string
  database: string
}

export interface HealthState {
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  data: HealthResponse | null
  error: string | null
}

const initialState: HealthState = {
  status: 'idle',
  data: null,
  error: null,
}

export const fetchHealth = createAsyncThunk('health/fetch', () =>
  apiFetch<HealthResponse>('/health'),
)

const healthSlice = createSlice({
  name: 'health',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchHealth.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchHealth.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.data = action.payload
      })
      .addCase(fetchHealth.rejected, (state, action) => {
        state.status = 'failed'
        state.data = null
        state.error = action.error.message ?? 'Unknown error'
      })
  },
})

export default healthSlice.reducer
