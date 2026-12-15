import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { API_URL } from '../../api/client'

export type ServiceStatus = 'ok' | 'error'

export interface HealthResult {
  backend: ServiceStatus
  database: ServiceStatus
}

export interface HealthState {
  status: 'idle' | 'loading' | 'done'
  backend: ServiceStatus | null
  database: ServiceStatus | null
}

const initialState: HealthState = {
  status: 'idle',
  backend: null,
  database: null,
}

/**
 * Checks the backend and the database. Never rejects: a network failure
 * means the backend is down (and the database can't be reached through it),
 * while a 503 from /health means the backend is up but the database is down.
 */
export const fetchHealth = createAsyncThunk<HealthResult>(
  'health/fetch',
  async () => {
    let response: Response
    try {
      response = await fetch(`${API_URL}/health`)
    } catch {
      return { backend: 'error', database: 'error' }
    }

    let body: { database?: string } | null = null
    try {
      body = (await response.json()) as { database?: string }
    } catch {
      // Not our API (e.g. a proxy error page): treat the backend as down.
      return { backend: 'error', database: 'error' }
    }

    if (response.ok && body?.database === 'up') {
      return { backend: 'ok', database: 'ok' }
    }
    if (body?.database === 'down') {
      return { backend: 'ok', database: 'error' }
    }
    return { backend: 'error', database: 'error' }
  },
)

const healthSlice = createSlice({
  name: 'health',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchHealth.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchHealth.fulfilled, (state, action) => {
        state.status = 'done'
        state.backend = action.payload.backend
        state.database = action.payload.database
      })
  },
})

export default healthSlice.reducer
